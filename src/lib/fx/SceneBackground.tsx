/**
 * @reusable — camada de atmosfera atrás de qualquer cena.
 *
 * Troca o fundo chapado por profundidade: dot-grid com parallax, partículas
 * flutuando ou blobs de aurora desfocados. Sempre com vinheta sutil pra puxar
 * o foco ao centro. Sem dependências de projeto; posicione como primeira
 * camada de um <AbsoluteFill> (ou via prop do <SceneLayout>).
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { HUES, palette } from '../theme/palette';

/** Hash determinístico [0,1) — evita Math.random (que tremeria por frame). */
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export interface SceneBackgroundProps {
  /** Estilo da atmosfera. Default: 'aurora'. */
  variant?: 'dots' | 'particles' | 'aurora' | 'grid';
  /** Cor de fundo base. Default: #111318. */
  bg?: string;
  /** Cores de acento usadas pela variante. Default: ciano/roxo/verde. */
  accents?: string[];
  /** Intensidade geral (0..1). Default: 1. */
  intensity?: number;
  /** Vinheta nas bordas. Default: true. */
  vignette?: boolean;
  width?: number;
  height?: number;
}

export const SceneBackground: React.FC<SceneBackgroundProps> = ({
  variant = 'aurora',
  bg = palette.bg,
  accents = [HUES.cyan, HUES.purple, HUES.green],
  intensity = 1,
  vignette = true,
  width = 1080,
  height = 1350,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      {variant === 'aurora' && (
        <svg width={width} height={height} style={{ position: 'absolute' }}>
          <defs>
            <filter id="bg-aurora" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="120" />
            </filter>
          </defs>
          {accents.map((c, i) => {
            const t = frame * 0.004 + i * 2.1;
            const cx = width * (0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t)));
            const cy = height * (0.3 + 0.4 * (0.5 + 0.5 * Math.cos(t * 0.8)));
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={width * 0.42}
                fill={c}
                fillOpacity={0.16 * intensity}
                filter="url(#bg-aurora)"
              />
            );
          })}
        </svg>
      )}

      {variant === 'dots' && (
        <svg width={width} height={height} style={{ position: 'absolute' }}>
          <defs>
            <pattern
              id="bg-dots"
              width={46}
              height={46}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(${Math.sin(frame * 0.02) * 10}, ${
                Math.cos(frame * 0.02) * 10
              })`}
            >
              <circle cx={2} cy={2} r={2} fill="#ffffff" />
            </pattern>
          </defs>
          <rect
            width={width}
            height={height}
            fill="url(#bg-dots)"
            opacity={0.06 * intensity}
          />
        </svg>
      )}

      {variant === 'grid' && (
        <svg width={width} height={height} style={{ position: 'absolute' }}>
          <defs>
            <pattern
              id="bg-grid"
              width={54}
              height={54}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(${(frame * 0.25) % 54}, ${
                (frame * 0.18) % 54
              })`}
            >
              <path
                d="M 54 0 L 0 0 0 54"
                fill="none"
                stroke={accents[0]}
                strokeWidth={1}
              />
            </pattern>
          </defs>
          <rect
            width={width}
            height={height}
            fill="url(#bg-grid)"
            opacity={0.1 * intensity}
          />
          {/* Linha de varredura (scanline) descendo periodicamente. */}
          <rect
            x={0}
            width={width}
            height={2}
            y={((frame * 6) % (height + 200)) - 100}
            fill={accents[0]}
            opacity={0.18 * intensity}
            style={{ filter: `drop-shadow(0 0 8px ${accents[0]})` }}
          />
        </svg>
      )}

      {variant === 'particles' && (
        <svg width={width} height={height} style={{ position: 'absolute' }}>
          {Array.from({ length: 48 }, (_, i) => {
            const seed = i + 1;
            const baseX = rand(seed) * width;
            const baseY = rand(seed * 7.3) * height;
            const amp = 18 + rand(seed * 3.1) * 26;
            const speed = 0.006 + rand(seed * 5.7) * 0.01;
            const x = baseX + Math.sin(frame * speed + seed) * amp;
            const y = baseY + Math.cos(frame * speed * 0.8 + seed) * amp;
            const r = 1.5 + rand(seed * 9.2) * 2.5;
            const c = accents[i % accents.length];
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={r}
                fill={c}
                fillOpacity={(0.12 + rand(seed * 2.2) * 0.28) * intensity}
              />
            );
          })}
        </svg>
      )}

      {vignette && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
