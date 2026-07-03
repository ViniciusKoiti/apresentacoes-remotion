/**
 * @reusable — imagem (foto royalty-free) como TEXTURA de fundo, na identidade neon.
 *
 * É o caminho PREFERIDO de mídia de fundo do canal (mais leve que vídeo no
 * render, compõe melhor com o vetor): imagem estática ganha um Ken Burns sutil
 * (zoom/pan lento) pra "andar no mesmo tempo" das animações da cena, por baixo
 * do mesmo tratamento neon do <FootageBackground> (scrim + tint + grade). Só
 * caia pro <FootageBackground> (vídeo) quando o movimento real do b-roll for
 * essencial. Ordem de preferência: vetor puro → imagem → vídeo.
 *
 * O conteúdo (children) é elevado a zIndex 1 (resolve o gotcha de empilhamento).
 *
 * @example
 *   <ImageBackground src={staticFile('images/copa/maracana.jpg')} tint="#38bdf8">
 *     <CaptionText text={t.hook} size="headline" neon />
 *   </ImageBackground>
 */
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { palette } from '../theme/palette';
import { MediaOverlays } from './mediaOverlays';

export interface ImageBackgroundProps {
  /** Caminho da imagem — use staticFile('images/<slug>/arquivo.jpg'). */
  src: string;
  /** Encaixe da imagem no frame. Default 'cover'. */
  fit?: 'cover' | 'contain';
  /** Opacidade da imagem (sob o scrim). Default 1. */
  opacity?: number;
  /** Alpha do scrim escuro (0..1) — legibilidade. Default 0.55. */
  scrim?: number;
  /** Cor de tint sobre a imagem (puxa pra paleta da peça). Sem tint por default. */
  tint?: string;
  /** Intensidade do tint (0..1). Default 0.25. */
  tintIntensity?: number;
  /** Sobrepõe a grade neon sutil. Default true. */
  grid?: boolean;
  /** Ken Burns — zoom/pan lento pra imagem andar no tempo da cena. Default true. */
  kenBurns?: boolean;
  /** Escala inicial→final do Ken Burns. Default [1.04, 1.12]. */
  zoom?: [number, number];
  /** Direção do leve pan. Default 'up'. */
  pan?: 'up' | 'down' | 'left' | 'right' | 'none';
  /** Cor de fundo base (aparece se a imagem não cobrir). Default palette.bg. */
  bg?: string;
  children?: React.ReactNode;
}

export const ImageBackground: React.FC<ImageBackgroundProps> = ({
  src,
  fit = 'cover',
  opacity = 1,
  scrim = 0.55,
  tint,
  tintIntensity = 0.25,
  grid = true,
  kenBurns = true,
  zoom = [1.04, 1.12],
  pan = 'up',
  bg = palette.bg,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = durationInFrames > 1 ? frame / (durationInFrames - 1) : 0;

  const scale = kenBurns ? interpolate(p, [0, 1], zoom) : 1;
  // pan sutil; o zoom (>1) cobre as bordas durante o deslocamento (overscan).
  const d = kenBurns && pan !== 'none' ? interpolate(p, [0, 1], [0, 28]) : 0;
  const translate =
    pan === 'up'
      ? `translateY(${-d}px)`
      : pan === 'down'
        ? `translateY(${d}px)`
        : pan === 'left'
          ? `translateX(${-d}px)`
          : pan === 'right'
            ? `translateX(${d}px)`
            : '';

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      {/* A imagem com Ken Burns (Img garante carregamento antes do frame) */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale}) ${translate}`,
          transformOrigin: 'center',
        }}
      >
        <Img
          src={src}
          style={{ width: '100%', height: '100%', objectFit: fit, opacity }}
        />
      </AbsoluteFill>

      {/* Tratamento neon comum (scrim + tint + grade) + primeiro plano elevado */}
      <MediaOverlays
        scrim={scrim}
        tint={tint}
        tintIntensity={tintIntensity}
        grid={grid}
      >
        {children}
      </MediaOverlays>
    </AbsoluteFill>
  );
};
