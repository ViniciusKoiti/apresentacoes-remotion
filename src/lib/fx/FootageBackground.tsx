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
import { palette, HUES } from '../theme/palette';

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
  const gridColor = tint ?? HUES.cyan;
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: 'hidden' }}>
      {/* 1) O footage (mudo — a trilha do canal é o AudioTrack) */}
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

      {/* 2) Scrim escuro — garante contraste pro primeiro plano */}
      {scrim > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${scrim})` }} />
      )}

      {/* 3) Tint da paleta (opcional) */}
      {tint && (
        <AbsoluteFill
          style={{
            backgroundColor: tint,
            opacity: tintIntensity,
            mixBlendMode: 'color',
          }}
        />
      )}

      {/* 4) Grade neon sutil — amarra o footage à identidade do canal */}
      {grid && (
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(${gridColor}22 1px, transparent 1px), linear-gradient(90deg, ${gridColor}22 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
            opacity: 0.5,
          }}
        />
      )}

      {/* 5) Primeiro plano — elevado pra não ser coberto pelos AbsoluteFill acima */}
      <AbsoluteFill style={{ zIndex: 1 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
