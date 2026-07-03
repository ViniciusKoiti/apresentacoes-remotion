/**
 * @reusable — aresta de grafo com draw-on, curvatura, pacotes e quebra.
 *
 * Recebe pontos resolvidos (`from`/`to` em coordenadas SVG); o
 * `<AnimatedGraph>` cuida de resolver ids de nós e aparar as pontas
 * pelo raio de cada nó (`trimStart`/`trimEnd`).
 */
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import type { GraphEdgeDef, GraphColors, Point } from './types';
import { graphColors, GRAPH_FONT } from './theme';
import { neonStroke, neonIntensity } from '../fx/neon';

export interface GraphEdgeProps extends Omit<GraphEdgeDef, 'from' | 'to'> {
  from: Point;
  to: Point;
  /** Raio do nó de origem/destino, para a linha não invadir o círculo. */
  trimStart?: number;
  trimEnd?: number;
  colors?: Partial<GraphColors>;
}

/** Ponto sobre a curva quadrática (ou reta, se ctrl for o ponto médio). */
function pointOnQuadratic(p0: Point, ctrl: Point, p1: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * ctrl.x + t * t * p1.x,
    y: u * u * p0.y + 2 * u * t * ctrl.y + t * t * p1.y,
  };
}

export const GraphEdge: React.FC<GraphEdgeProps> = ({
  from,
  to,
  trimStart = 0,
  trimEnd = 0,
  color,
  strokeWidth = 2,
  dashed = false,
  curve = 0,
  delay = 0,
  drawDuration = 28,
  packets = false,
  glow = false,
  label,
  labelColor,
  labelOffset = -20,
  labelFontSize = 20,
  breakAt,
  breakMark = true,
  breakLabel,
  breakColor,
  colors,
}) => {
  const frame = useCurrentFrame();
  const c = { ...graphColors, ...colors };

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const ux = dx / len;
  const uy = dy / len;

  // Pontas aparadas pela borda dos nós (+2px de respiro)
  const p0: Point = {
    x: from.x + ux * (trimStart + 2),
    y: from.y + uy * (trimStart + 2),
  };
  const p1: Point = {
    x: to.x - ux * (trimEnd + 2),
    y: to.y - uy * (trimEnd + 2),
  };
  const mid: Point = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
  const ctrl: Point = { x: mid.x - uy * curve, y: mid.y + ux * curve };
  const apex = pointOnQuadratic(p0, ctrl, p1, 0.5);
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  const path =
    curve !== 0
      ? `M ${p0.x} ${p0.y} Q ${ctrl.x} ${ctrl.y} ${p1.x} ${p1.y}`
      : `M ${p0.x} ${p0.y} L ${p1.x} ${p1.y}`;

  const drawProgress = interpolate(
    frame,
    [delay, delay + drawDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  const breakProgress =
    breakAt !== undefined
      ? interpolate(Math.max(0, frame - breakAt), [0, 25], [0, 1], {
          extrapolateRight: 'clamp',
        })
      : 0;

  const lineOpacity =
    interpolate(breakProgress, [0, 0.4, 1], [1, 1, 0]) *
    (dashed ? drawProgress : 1);

  const markOpacity = interpolate(breakProgress, [0.3, 0.7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lineColor = color ?? c.line;
  const ruptureColor = breakColor ?? c.danger;
  const glowI = neonIntensity(glow);
  const glowFilter =
    glowI > 0 ? neonStroke(color ?? c.success, glowI) : undefined;

  // Pacotes percorrendo a aresta — param e somem quando a quebra começa
  const pk = typeof packets === 'object' ? packets : {};
  const packetCount = pk.count ?? 3;
  const packetDuration = pk.durationInFrames ?? 60;
  const packetR = pk.r ?? 5;
  const packetColor = pk.color ?? c.success;
  const packetStart = pk.delay ?? delay + drawDuration;
  const packetFlowOpacity =
    packets === false
      ? 0
      : interpolate(Math.max(0, frame - packetStart), [0, 15], [0, 1], {
          extrapolateRight: 'clamp',
        }) *
        (1 - breakProgress);

  return (
    <g>
      <path
        d={path}
        fill="none"
        stroke={lineColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={lineOpacity}
        pathLength={dashed ? undefined : 1}
        strokeDasharray={dashed ? '4 4' : `${drawProgress} 1`}
        style={glowFilter ? { filter: glowFilter } : undefined}
      />

      {packetFlowOpacity > 0 &&
        Array.from({ length: packetCount }, (_, i) => {
          const t =
            ((((frame - packetStart) / packetDuration + i / packetCount) % 1) +
              1) %
            1;
          const pos = pointOnQuadratic(p0, ctrl, p1, t);
          // Fade nas pontas para o pacote não "pipocar" sobre os nós
          const edgeFade = Math.min(1, Math.sin(Math.PI * t) * 1.6);
          return (
            <circle
              key={i}
              cx={pos.x}
              cy={pos.y}
              r={packetR}
              fill={packetColor}
              opacity={packetFlowOpacity * edgeFade * 0.9}
              style={{ filter: `drop-shadow(0 0 4px ${packetColor})` }}
            />
          );
        })}

      {label !== undefined &&
        (() => {
          // Chip do peso: entra junto com o fim do draw-on, some na quebra.
          const lc = labelColor ?? color ?? c.textSecondary;
          const labelIn = interpolate(
            frame,
            [delay + drawDuration - 8, delay + drawDuration + 8],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
          );
          const opacity = labelIn * (1 - breakProgress);
          if (opacity <= 0) return null;
          const lx = apex.x - uy * labelOffset;
          const ly = apex.y + ux * labelOffset;
          const w = label.length * labelFontSize * 0.64 + 18;
          const h = labelFontSize + 14;
          return (
            <g opacity={opacity}>
              <rect
                x={lx - w / 2}
                y={ly - h / 2}
                width={w}
                height={h}
                rx={h / 2}
                fill="#111318"
                stroke={lc}
                strokeWidth={1.5}
                opacity={0.92}
              />
              <text
                x={lx}
                y={ly + labelFontSize * 0.36}
                textAnchor="middle"
                fontSize={labelFontSize}
                fontWeight={700}
                fill={lc}
                fontFamily={GRAPH_FONT}
              >
                {label}
              </text>
            </g>
          );
        })()}

      {breakAt !== undefined && breakMark && breakProgress > 0.05 && (
        <g opacity={markOpacity}>
          <g transform={`translate(${apex.x}, ${apex.y}) rotate(${angleDeg})`}>
            <line
              x1={-36}
              y1={-20}
              x2={-8}
              y2={20}
              stroke={ruptureColor}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <line
              x1={8}
              y1={-20}
              x2={36}
              y2={20}
              stroke={ruptureColor}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </g>
          {breakLabel && (
            <text
              x={apex.x}
              y={apex.y + 52}
              textAnchor="middle"
              fontSize={20}
              fontWeight={700}
              fill={ruptureColor}
              fontFamily={GRAPH_FONT}
            >
              {breakLabel}
            </text>
          )}
        </g>
      )}
    </g>
  );
};
