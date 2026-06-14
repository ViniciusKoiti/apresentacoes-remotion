/**
 * @reusable — camada de acabamento por cima de tudo.
 *
 * Grão de filme animado (feTurbulence) + vinheta. O grão mata o banding nos
 * gradientes e dá textura de "vídeo" em vez de "slide". Coloque como ÚLTIMA
 * camada do <AbsoluteFill> da composição (acima das cenas), com pointerEvents
 * desligado. Determinístico: a semente do ruído é função do frame.
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export interface FilmGrainProps {
  /** Opacidade do grão (0..1). Default: 0.08. */
  opacity?: number;
  /** Quão fino é o grão (maior = mais fino). Default: 0.9. */
  frequency?: number;
  /** Vinheta nas bordas. Default: true. */
  vignette?: boolean;
  /** Velocidade de cintilação do grão (frames por troca de semente). Default: 2. */
  flickerEvery?: number;
  width?: number;
  height?: number;
}

export const FilmGrain: React.FC<FilmGrainProps> = ({
  opacity = 0.08,
  frequency = 0.9,
  vignette = true,
  flickerEvery = 2,
  width = 1080,
  height = 1350,
}) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / flickerEvery) % 100;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width={width} height={height} style={{ position: 'absolute' }}>
        <filter id="film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={frequency}
            numOctaves={2}
            seed={seed}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width={width}
          height={height}
          filter="url(#film-grain)"
          opacity={opacity}
          style={{ mixBlendMode: 'overlay' }}
        />
      </svg>
      {vignette && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
