/**
 * @reusable — o layout de COMPARAÇÃO A × B do canal, componentizado.
 *
 * Duas colunas com título colorido, divisor central e (opcional) o beat do
 * VENCEDOR: no `winnerAt`, o lado vencedor acende (glow sobe) e o perdedor
 * esmaece. É o layout mais reescrito do canal (RLE×Huffman, pgvector×Milvus,
 * input×output, CP×AP) virando uma tag só.
 *
 *   <VersusSplit
 *     left={{ title: 'RLE', color: HUES.cyan, content: <ColunaRle /> }}
 *     right={{ title: 'Huffman', color: HUES.purple, content: <ColunaHuffman /> }}
 *     winner="right" winnerAt={150}
 *   />
 */
import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn } from '../hooks/useSpringIn';
import { FONT, palette } from '../theme/palette';
import { neonBox, neonText } from '../fx/neon';

export interface VersusSide {
  title: string;
  /** Cor do título/borda do painel. */
  color: string;
  content: React.ReactNode;
}

export interface VersusSplitProps {
  left: VersusSide;
  right: VersusSide;
  /** Frame de entrada (painéis entram staggered: esquerda, direita +8). Default: 0. */
  delay?: number;
  /** Rótulo do divisor central. Default: '×'. */
  vsLabel?: string;
  /** Lado vencedor (acende no `winnerAt`; o outro esmaece). */
  winner?: 'left' | 'right';
  /** Frame do beat do vencedor. */
  winnerAt?: number;
  /** Opacidade do lado perdedor após o beat. Default: 0.4. */
  loserOpacity?: number;
  /** Largura total em px. Default: 940. */
  width?: number;
  /** Altura dos painéis em px. Default: 620. */
  height?: number;
  titleSize?: number;
  style?: CSSProperties;
}

export const VersusSplit: React.FC<VersusSplitProps> = ({
  left,
  right,
  delay = 0,
  vsLabel = '×',
  winner,
  winnerAt,
  loserOpacity = 0.4,
  width = 940,
  height = 620,
  titleSize = 44,
  style,
}) => {
  const frame = useCurrentFrame();
  const enterL = useSpringIn(delay);
  const enterR = useSpringIn(delay + 8);

  const verdict =
    winner !== undefined && winnerAt !== undefined
      ? interpolate(frame, [winnerAt, winnerAt + 12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const panel = (
    side: VersusSide,
    enter: number,
    isWinner: boolean,
    fromX: number,
  ) => {
    const dim = verdict > 0 && !isWinner ? 1 - verdict * (1 - loserOpacity) : 1;
    const glowI = isWinner ? 0.35 + verdict * 0.65 : 0.35;
    return (
      <div
        style={{
          flex: 1,
          height,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          padding: '26px 22px',
          borderRadius: 18,
          backgroundColor: palette.card,
          border: `2px solid ${side.color}`,
          ...neonBox(side.color, glowI),
          opacity: enter * dim,
          transform: `translateX(${(1 - enter) * fromX}px) scale(${
            isWinner ? 1 + verdict * 0.03 : 1
          })`,
        }}
      >
        <span
          style={{
            fontFamily: FONT,
            fontSize: titleSize,
            fontWeight: 800,
            color: side.color,
            ...neonText(side.color, 0.5),
          }}
        >
          {side.title}
        </span>
        <div
          style={{
            flex: 1,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          {side.content}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        width,
        position: 'relative',
        ...style,
      }}
    >
      {panel(left, enterL, winner === 'left', -50)}
      <span
        style={{
          fontFamily: FONT,
          fontSize: titleSize * 0.9,
          fontWeight: 800,
          color: palette.textSecondary,
          opacity: Math.min(enterL, enterR),
        }}
      >
        {vsLabel}
      </span>
      {panel(right, enterR, winner === 'right', 50)}
    </div>
  );
};
