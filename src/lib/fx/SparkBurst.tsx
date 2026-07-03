/**
 * @reusable — explosão curta de fagulhas neon no beat de CONQUISTA.
 *
 * O lock que crava, o ✓ verde, o payoff que assenta: 10–16 fagulhas radiais +
 * um anel de choque, tudo em ~16 frames e some. Celebração na identidade do
 * canal (glow, sem confete cafona). Determinístico — a variação vem de senos
 * sobre o índice, não de RNG.
 *
 * Posicione o centro com um wrapper `position:absolute/relative`; o burst
 * irradia do centro do próprio elemento (width/height 0).
 *
 *   <div style={{ position: 'relative' }}>
 *     <HeroToken … />
 *     <SparkBurst at={92} color="#34d399" />
 *   </div>
 */
import type { CSSProperties } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { HUES } from '../theme/palette';

export interface SparkBurstProps {
  /** Frame (relativo à cena) do estouro. */
  at: number;
  /** Quantidade de fagulhas. Default: 12. */
  count?: number;
  /** Cor única OU rampa de cores distribuída entre as fagulhas. Default: verde. */
  color?: string | string[];
  /** Raio final do voo das fagulhas em px. Default: 130. */
  radius?: number;
  /** Tamanho da fagulha em px. Default: 6. */
  size?: number;
  /** Duração total em frames. Default: 16. */
  duration?: number;
  /** Anel de choque expandindo junto. Default: true. */
  ring?: boolean;
  /** Varia o padrão entre bursts irmãos. Default: 0. */
  seed?: number;
  style?: CSSProperties;
}

export const SparkBurst: React.FC<SparkBurstProps> = ({
  at,
  count = 12,
  color = HUES.green,
  radius = 130,
  size = 6,
  duration = 16,
  ring = true,
  seed = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [at, at + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  if (frame < at || t >= 1) return null;

  const colors = Array.isArray(color) ? color : [color];
  const fade = 1 - t;

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: 0,
        height: 0,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {ring && (
        <div
          style={{
            position: 'absolute',
            left: -radius * t * 0.8,
            top: -radius * t * 0.8,
            width: radius * t * 1.6,
            height: radius * t * 1.6,
            borderRadius: '50%',
            border: `2px solid ${colors[0]}`,
            opacity: fade * 0.7,
          }}
        />
      )}
      {Array.from({ length: count }, (_, i) => {
        const angle =
          (i / count) * Math.PI * 2 + Math.sin(i * 2.3 + seed) * 0.22;
        // variação determinística de alcance/tamanho por fagulha
        const reach =
          radius * (0.75 + 0.25 * Math.abs(Math.sin(i * 1.7 + seed)));
        const r = size * (0.7 + 0.5 * Math.abs(Math.cos(i * 2.9 + seed)));
        const x = Math.cos(angle) * reach * t;
        const y = Math.sin(angle) * reach * t;
        const c = colors[i % colors.length];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - r / 2,
              top: y - r / 2,
              width: r,
              height: r,
              borderRadius: '50%',
              backgroundColor: c,
              boxShadow: `0 0 ${r * 1.6}px ${c}`,
              opacity: fade,
            }}
          />
        );
      })}
    </div>
  );
};
