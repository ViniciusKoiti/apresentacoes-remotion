/**
 * Ator único do B-roll: a fila de caixas que representa a entrada `n`.
 * A MESMA fila atravessa as cenas — cresce no hook, é acessada (O(1)) e
 * varrida (O(n)) na cena seguinte. Wrap automático em linhas.
 */
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { neonBox } from '../../../lib';
import { theme } from '../theme';

export interface InputRowProps {
  /** Quantas caixas mostrar. */
  count: number;
  /** Cor base das caixas (borda/glow). Default: ciano (n). */
  color?: string;
  /** Índice destacado (acesso O(1)) — acende em `highlightColor`. */
  highlightIndex?: number;
  /** Cor do destaque de acesso direto. Default: verde. */
  highlightColor?: string;
  /**
   * Quantas caixas já foram "varridas" (O(n)) — pintadas em `scanColor`
   * progressivamente. Use junto com um contador na cena.
   */
  scannedCount?: number;
  /** Cor da varredura. Default: vermelho. */
  scanColor?: string;
  /** Tamanho da caixa (px). Default: 64. */
  boxSize?: number;
  /** Espaçamento entre caixas (px). Default: 14. */
  gap?: number;
  /** Frame em que as caixas começam a entrar (stagger). Default: 0. */
  delay?: number;
  /** Largura máxima da fila antes de quebrar linha (px). Default: 880. */
  maxWidth?: number;
}

export const InputRow: React.FC<InputRowProps> = ({
  count,
  color = theme.colors.n,
  highlightIndex,
  highlightColor = theme.colors.fast,
  scannedCount = 0,
  scanColor = theme.colors.scan,
  boxSize = 64,
  gap = 14,
  delay = 0,
  maxWidth = 880,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap,
        maxWidth,
      }}
    >
      {Array.from({ length: count }, (_, i) => {
        // Stagger curto por caixa (cap pra filas grandes não demorarem demais).
        const boxDelay = delay + Math.min(i, 28) * 1.4;
        const enter = spring({
          fps,
          frame: frame - boxDelay,
          config: { damping: 16, stiffness: 140, mass: 0.6 },
          durationInFrames: 22,
        });

        const isHighlight = highlightIndex === i;
        const isScanned = i < scannedCount;
        // O acesso direto (verde) vence a varredura no mesmo índice.
        const boxColor = isHighlight
          ? highlightColor
          : isScanned
            ? scanColor
            : color;
        const intensity = isHighlight ? 1.4 : isScanned ? 1 : 0.65;

        // Pulso no momento exato em que a caixa é varrida.
        const justScanned = isScanned && i === scannedCount - 1;
        const pulse = justScanned
          ? interpolate(
              frame,
              [boxDelay, boxDelay + 4, boxDelay + 12],
              [1, 1.12, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
            )
          : 1;

        return (
          <div
            key={i}
            style={{
              width: boxSize,
              height: boxSize,
              borderRadius: 12,
              backgroundColor: `${boxColor}1a`,
              opacity: enter,
              transform: `scale(${(0.7 + enter * 0.3) * (isHighlight ? 1.06 : 1) * pulse})`,
              ...neonBox(boxColor, intensity),
            }}
          />
        );
      })}
    </div>
  );
};
