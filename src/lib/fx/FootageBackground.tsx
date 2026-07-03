/**
 * @reusable — b-roll/footage como TEXTURA de fundo, dentro da identidade neon.
 *
 * Toca um vídeo (OffthreadVideo — frame-accurate no render) em cover, por baixo
 * de um scrim escuro + grade neon opcional, pra o footage virar atmosfera sem
 * roubar a legibilidade do primeiro plano vetorial (diretriz 6 do CLAUDE.md).
 * O conteúdo (children) é elevado a zIndex 1 — resolve o gotcha de empilhamento
 * (AbsoluteFill cobre bloco não-posicionado).
 *
 * Áudio do footage é mudo por default: a trilha do canal é o AudioTrack de duas
 * faixas. Use só onde o roteiro pedir b-roll real (ex.: estádio na série Copa);
 * o padrão do canal continua sendo os primitivos vetoriais.
 *
 * Posicione como primeira camada de um <AbsoluteFill> (ou como a própria cena).
 *
 * @example
 *   <FootageBackground src={staticFile('footage/copa/estadio.mp4')} tint="#38bdf8">
 *     <CaptionText text={t.hook} size="headline" neon />
 *   </FootageBackground>
 */
import { AbsoluteFill, OffthreadVideo } from 'remotion';
import { palette } from '../theme/palette';
import { MediaOverlays } from './mediaOverlays';

export interface FootageBackgroundProps {
  /** Caminho do vídeo — use staticFile('footage/<slug>/arquivo.mp4'). */
  src: string;
  /** Encaixe do vídeo no frame. Default 'cover'. */
  fit?: 'cover' | 'contain';
  /** Opacidade do footage (sob o scrim). Default 1. */
  opacity?: number;
  /** Alpha do scrim escuro por cima do footage (0..1) — legibilidade. Default 0.55. */
  scrim?: number;
  /** Cor de tint sobre o footage (puxa pra paleta da peça). Sem tint por default. */
  tint?: string;
  /** Intensidade do tint (0..1). Default 0.25. */
  tintIntensity?: number;
  /** Sobrepõe a grade neon sutil. Default true. */
  grid?: boolean;
  /** Velocidade de reprodução. Default 1. */
  playbackRate?: number;
  /** Cor de fundo base (aparece se o footage não cobrir). Default palette.bg. */
  bg?: string;
  children?: React.ReactNode;
}

export const FootageBackground: React.FC<FootageBackgroundProps> = ({
  src,
  fit = 'cover',
  opacity = 1,
  scrim = 0.55,
  tint,
  tintIntensity = 0.25,
  grid = true,
  playbackRate = 1,
  bg = palette.bg,
  children,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      {/* O footage (mudo — a trilha do canal é o AudioTrack) */}
      <OffthreadVideo
        src={src}
        muted
        playbackRate={playbackRate}
        style={{
          width: '100%',
          height: '100%',
          objectFit: fit,
          opacity,
        }}
      />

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
