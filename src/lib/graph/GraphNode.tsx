/**
 * @reusable — nó circular de grafo com entrada em spring, glow e pulso idle.
 *
 * Renderiza um `<g>` posicionado em (x, y); use dentro de um `<svg>`.
 * Normalmente instanciado pelo `<AnimatedGraph>`, mas funciona sozinho
 * em diagramas custom (árvores, anéis, pipelines).
 */
import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn } from '../hooks/useSpringIn';
import type { GraphNodeDef, GraphColors } from './types';
import { graphColors, GRAPH_FONT, GRAPH_MONO } from './theme';
import { DataChip } from './DataChip';

/**
 * Deslocamento horizontal de "tremor" usado quando uma partição acontece.
 * Amplitude decai a zero conforme a quebra (janela de 25 frames) se completa.
 */
export function shakeOffset(frame: number, shakeAt: number): number {
  const breakProgress = interpolate(
    Math.max(0, frame - shakeAt),
    [0, 25],
    [0, 1],
    {
      extrapolateRight: 'clamp',
    },
  );
  if (breakProgress <= 0.5) return 0;
  return (
    interpolate(frame % 8, [0, 2, 4, 6, 8], [-3, 3, -2, 2, 0]) *
    (1 - breakProgress)
  );
}

export interface GraphNodeProps extends Omit<GraphNodeDef, 'id'> {
  colors?: Partial<GraphColors>;
}

export const GraphNode: React.FC<GraphNodeProps> = ({
  x,
  y,
  r = 44,
  label,
  sublabel,
  labelColor,
  sublabelColor,
  labelFont = 'sans',
  accent,
  fill,
  glow,
  pulse = true,
  delay = 0,
  shakeAt,
  chip,
  chipOffset = 24,
  colors,
}) => {
  const frame = useCurrentFrame();
  const c = { ...graphColors, ...colors };

  const entrance = useSpringIn(delay, { damping: 20, stiffness: 100 });

  // Respiração sutil (~4s de período a 30fps) para o nó não parecer estático
  const pulseFactor = pulse
    ? 1 + 0.018 * Math.sin((frame - delay) / 18) * entrance
    : 1;

  const dx = shakeAt !== undefined ? shakeOffset(frame, shakeAt) : 0;

  const stroke = accent ?? c.nodeBorder;
  const hasAccent = accent !== undefined && accent !== c.nodeBorder;
  const hasGlow = glow ?? hasAccent;

  const labelFamily = labelFont === 'mono' ? GRAPH_MONO : GRAPH_FONT;

  return (
    <g transform={`translate(${x + dx}, ${y})`} opacity={entrance}>
      <circle
        r={r * entrance * pulseFactor}
        fill={fill ?? c.nodeBg}
        stroke={stroke}
        strokeWidth={hasAccent ? 2 : 1.5}
        style={
          hasGlow
            ? { filter: `drop-shadow(0 0 ${8 * pulseFactor}px ${stroke})` }
            : undefined
        }
      />

      {label && sublabel ? (
        <>
          <text
            y={-7}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={14}
            fontWeight={800}
            fill={labelColor ?? c.textPrimary}
            fontFamily={labelFamily}
          >
            {label}
          </text>
          <text
            y={11}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={13}
            fontWeight={600}
            fill={sublabelColor ?? c.textPrimary}
            fontFamily={GRAPH_FONT}
          >
            {sublabel}
          </text>
        </>
      ) : label ? (
        <text
          y={4}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={20}
          fontWeight={700}
          fill={labelColor ?? c.textPrimary}
          fontFamily={labelFamily}
        >
          {label}
        </text>
      ) : null}

      {chip && (
        <g transform={`translate(0, ${r + chipOffset})`}>
          <DataChip {...chip} colors={colors} />
        </g>
      )}
    </g>
  );
};
