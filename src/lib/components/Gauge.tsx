/**
 * @reusable — medidor radial com AGULHA entrando na zona vermelha.
 *
 * A dor de hook analógica: p99 subindo, custo estourando, pressão no limite —
 * a agulha varrendo até o vermelho é mais visceral que um número trocando.
 * Zonas coloridas (verde→âmbar→vermelho por default) desenham com draw-on
 * (`evolvePath` do @remotion/paths); a agulha varre de `from` a `to` com
 * ease-out e o valor central acompanha (count-up embutido).
 *
 *   <Gauge max={1000} to={870} unit="ms" label="p99" delay={20} />
 */
import type { CSSProperties } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { evolvePath } from '@remotion/paths';
import { HUES, MONO, palette } from '../theme/palette';
import { neonText } from '../fx/neon';

export interface GaugeZone {
  /** Fim da zona (valor absoluto, até `max`). */
  upTo: number;
  color: string;
}

export interface GaugeProps {
  /** Valor máximo da escala. */
  max: number;
  /** Valor final da agulha. */
  to: number;
  /** Valor inicial. Default: 0. */
  from?: number;
  /** Frame (relativo à cena) em que a varredura começa. Default: 0. */
  delay?: number;
  /** Duração da varredura em frames. Default: 50. */
  duration?: number;
  /** Zonas coloridas. Default: verde até 50% · âmbar até 80% · vermelho até 100%. */
  zones?: GaugeZone[];
  /** Rótulo sob o valor (ex.: 'p99', 'custo'). */
  label?: string;
  /** Unidade ao lado do valor (ex.: 'ms', '%'). */
  unit?: string;
  /** Diâmetro em px. Default: 340. */
  size?: number;
  /** Curva da varredura. Default: ease-out cúbico. */
  easing?: (t: number) => number;
  style?: CSSProperties;
}

// Arco de -210° a +30° (varredura de 240°, o gauge clássico).
const START_DEG = -210;
const SWEEP_DEG = 240;

const polar = (cx: number, cy: number, r: number, deg: number) => ({
  x: cx + r * Math.cos((deg * Math.PI) / 180),
  y: cy + r * Math.sin((deg * Math.PI) / 180),
});

const arcPath = (
  cx: number,
  cy: number,
  r: number,
  fromDeg: number,
  toDeg: number,
): string => {
  const a = polar(cx, cy, r, fromDeg);
  const b = polar(cx, cy, r, toDeg);
  const large = toDeg - fromDeg > 180 ? 1 : 0;
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`;
};

export const Gauge: React.FC<GaugeProps> = ({
  max,
  to,
  from = 0,
  delay = 0,
  duration = 50,
  zones,
  label,
  unit,
  size = 340,
  easing = Easing.out(Easing.cubic),
  style,
}) => {
  const frame = useCurrentFrame();
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 18;

  const resolvedZones: GaugeZone[] = zones ?? [
    { upTo: max * 0.5, color: HUES.green },
    { upTo: max * 0.8, color: HUES.amber },
    { upTo: max, color: HUES.red },
  ];

  const value = interpolate(frame, [delay, delay + duration], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
  const valueDeg = START_DEG + (value / max) * SWEEP_DEG;

  // Zona atual (cor do valor central e da agulha).
  const zone =
    resolvedZones.find((z) => value <= z.upTo) ??
    resolvedZones[resolvedZones.length - 1];

  // Draw-on dos arcos na entrada.
  const arcsIn = interpolate(frame, [delay - 10, delay + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const needleTip = polar(cx, cy, r - 26, valueDeg);
  const needleBack = polar(cx, cy, 16, valueDeg + 180);

  // Na zona final (vermelha), o valor pulsa — a dor respira.
  const inDanger = zone === resolvedZones[resolvedZones.length - 1];
  const pulse = inDanger ? 0.8 + 0.2 * Math.sin(frame / 3.5) : 1;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size * 0.82,
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        {/* Zonas — cada arco desenha na entrada */}
        {resolvedZones.map((z, i) => {
          const prevUpTo = i === 0 ? 0 : resolvedZones[i - 1].upTo;
          const a = START_DEG + (prevUpTo / max) * SWEEP_DEG;
          const b = START_DEG + (z.upTo / max) * SWEEP_DEG;
          const path = arcPath(cx, cy, r, a, b);
          const evolution = evolvePath(Math.min(1, arcsIn * 1.2), path);
          return (
            <path
              key={i}
              d={path}
              fill="none"
              stroke={z.color}
              strokeWidth={10}
              strokeLinecap="round"
              strokeDasharray={evolution.strokeDasharray}
              strokeDashoffset={evolution.strokeDashoffset}
              opacity={0.85}
              style={{ filter: `drop-shadow(0 0 6px ${z.color}66)` }}
            />
          );
        })}

        {/* Agulha */}
        <line
          x1={needleBack.x}
          y1={needleBack.y}
          x2={needleTip.x}
          y2={needleTip.y}
          stroke={zone.color}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={arcsIn}
          style={{ filter: `drop-shadow(0 0 8px ${zone.color})` }}
        />
        <circle
          cx={cx}
          cy={cy}
          r={11}
          fill={palette.card}
          stroke={zone.color}
          strokeWidth={3}
          opacity={arcsIn}
        />
      </svg>

      {/* Valor central + rótulo */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: size * 0.6,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
          opacity: arcsIn,
        }}
      >
        <span
          style={{
            fontFamily: MONO,
            fontSize: size * 0.16,
            fontWeight: 800,
            fontVariantNumeric: 'tabular-nums',
            color: zone.color,
            ...neonText(zone.color, 0.5 * pulse),
          }}
        >
          {Math.round(value)}
          {unit && (
            <span style={{ fontSize: size * 0.08, marginLeft: 4 }}>{unit}</span>
          )}
        </span>
        {label && (
          <span
            style={{
              fontFamily: MONO,
              fontSize: size * 0.07,
              color: palette.textSecondary,
              letterSpacing: '0.08em',
            }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
};
