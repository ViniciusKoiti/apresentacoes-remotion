/**
 * Tratamento neon comum a mídia de fundo (vídeo OU imagem): scrim de
 * legibilidade + tint da paleta + grade neon + primeiro plano elevado.
 * Interno ao kit fx — usado por <FootageBackground> e <ImageBackground> pra
 * não duplicar a camada de atmosfera. Não é exportado da lib.
 */
import { AbsoluteFill } from 'remotion';
import { HUES } from '../theme/palette';

export interface MediaOverlaysProps {
  /** Alpha do scrim escuro (0..1) — contraste pro primeiro plano. Default 0.55. */
  scrim?: number;
  /** Cor de tint sobre a mídia (puxa pra paleta da peça). Sem tint por default. */
  tint?: string;
  /** Intensidade do tint (0..1). Default 0.25. */
  tintIntensity?: number;
  /** Sobrepõe a grade neon sutil. Default true. */
  grid?: boolean;
  children?: React.ReactNode;
}

export const MediaOverlays: React.FC<MediaOverlaysProps> = ({
  scrim = 0.55,
  tint,
  tintIntensity = 0.25,
  grid = true,
  children,
}) => {
  const gridColor = tint ?? HUES.cyan;
  return (
    <>
      {/* Scrim escuro — garante contraste pro primeiro plano */}
      {scrim > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${scrim})` }} />
      )}

      {/* Tint da paleta (opcional) */}
      {tint && (
        <AbsoluteFill
          style={{
            backgroundColor: tint,
            opacity: tintIntensity,
            mixBlendMode: 'color',
          }}
        />
      )}

      {/* Grade neon sutil — amarra a mídia à identidade do canal */}
      {grid && (
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(${gridColor}22 1px, transparent 1px), linear-gradient(90deg, ${gridColor}22 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
            opacity: 0.5,
          }}
        />
      )}

      {/* Primeiro plano — elevado pra não ser coberto pelos AbsoluteFill acima */}
      <AbsoluteFill style={{ zIndex: 1 }}>{children}</AbsoluteFill>
    </>
  );
};
