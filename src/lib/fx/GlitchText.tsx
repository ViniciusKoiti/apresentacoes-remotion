/**
 * @reusable — texto com efeito de glitch (RGB-split + fatias deslocadas).
 *
 * Em bursts periódicos, duas cópias coloridas (ciano/vermelho) se separam do
 * texto base e fatias horizontais saltam — o look "sinal corrompido". Fora dos
 * bursts, o texto fica limpo. Determinístico por frame (sem Math.random).
 */
import { useCurrentFrame } from 'remotion';
import { HUES, FONT } from '../theme/palette';

/** Hash determinístico [0,1) por frame. */
const noise = (n: number) => {
  const x = Math.sin(n * 91.7 + 47.3) * 23421.631;
  return x - Math.floor(x);
};

export interface GlitchTextProps {
  text: string;
  fontSize?: number;
  fontWeight?: number;
  /** Cor do texto base. Default: branco. */
  color?: string;
  /** Cor da cópia deslocada A. Default: ciano. */
  colorA?: string;
  /** Cor da cópia deslocada B. Default: vermelho. */
  colorB?: string;
  /** Deslocamento máximo do RGB-split em px. Default: 6. */
  intensity?: number;
  /** Período entre bursts em frames. Default: 60. */
  burstEvery?: number;
  /** Duração de cada burst em frames. Default: 10. */
  burstFrames?: number;
  font?: string;
  style?: React.CSSProperties;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  fontSize = 64,
  fontWeight = 800,
  color = '#f5f7fa',
  colorA = HUES.cyan,
  colorB = HUES.red,
  intensity = 6,
  burstEvery = 60,
  burstFrames = 10,
  font = FONT,
  style,
}) => {
  const frame = useCurrentFrame();

  // Quão "dentro" de um burst estamos (0 = limpo, 1 = pico).
  const phase = frame % burstEvery;
  const burst = phase < burstFrames ? 1 - phase / burstFrames : 0;

  const jitter = (k: number) =>
    (noise(frame * 3.1 + k) - 0.5) * 2 * intensity * burst;

  const base: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    margin: 0,
    fontFamily: font,
    fontSize,
    fontWeight,
    whiteSpace: 'pre',
    lineHeight: 1.1,
  };

  // Fatia horizontal que salta durante o burst.
  const sliceTop = 20 + noise(Math.floor(frame / 2)) * 50;
  const sliceClip =
    burst > 0.3 ? `inset(${sliceTop}% 0 ${100 - sliceTop - 12}% 0)` : 'none';

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        ...style,
      }}
    >
      {/* dimensiona o container */}
      <span style={{ ...base, position: 'relative', color, opacity: 0 }}>
        {text}
      </span>

      {/* cópia A (ciano) */}
      <span
        aria-hidden
        style={{
          ...base,
          color: colorA,
          transform: `translate(${jitter(1)}px, ${jitter(2) * 0.4}px)`,
          mixBlendMode: 'screen',
          opacity: 0.9 * burst + 0.0,
        }}
      >
        {text}
      </span>
      {/* cópia B (vermelho) */}
      <span
        aria-hidden
        style={{
          ...base,
          color: colorB,
          transform: `translate(${-jitter(3)}px, ${jitter(4) * 0.4}px)`,
          mixBlendMode: 'screen',
          opacity: 0.9 * burst,
        }}
      >
        {text}
      </span>
      {/* texto base */}
      <span style={{ ...base, color }}>{text}</span>
      {/* fatia deslocada no burst */}
      {burst > 0.3 && (
        <span
          aria-hidden
          style={{
            ...base,
            color,
            clipPath: sliceClip,
            transform: `translateX(${jitter(5) * 2}px)`,
          }}
        >
          {text}
        </span>
      )}
    </div>
  );
};
