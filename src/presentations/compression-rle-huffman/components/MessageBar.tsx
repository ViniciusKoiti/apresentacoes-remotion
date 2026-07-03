import { useAnimateIn, MONO } from '../../../lib';

/**
 * O ator único do Reel: a mensagem `AAAAA BBB CC` desenhada como uma fila de
 * "bytes" — uma célula por caractere. Nasce vermelha/"gorda" (cada char = 1
 * byte) no hook e reaparece encolhida/colorida nas cenas seguintes.
 *
 * Apresentacional puro: recebe as células já coloridas. A entrada usa
 * `useAnimateIn` da lib (fade + slide-up) com stagger — sem reimplementar mola.
 */
export interface ByteCellDef {
  /** Glifo exibido (espaço vira `·`). */
  char: string;
  color: string;
  /** Célula esmaecida (ex.: o espaço entre as corridas). */
  dim?: boolean;
}

const ByteCell: React.FC<{
  def: ByteCellDef;
  delay: number;
  width: number;
  height: number;
  fontSize: number;
}> = ({ def, delay, width, height, fontSize }) => {
  const { style } = useAnimateIn(delay, 14, 18);
  const { color, dim } = def;
  return (
    <div
      style={{
        ...style,
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        background: `${color}${dim ? '11' : '22'}`,
        border: `2px solid ${color}${dim ? '44' : 'ff'}`,
        color: dim ? `${color}88` : color,
        fontFamily: MONO,
        fontWeight: 800,
        fontSize,
      }}
    >
      {def.char === ' ' ? '·' : def.char}
    </div>
  );
};

interface MessageBarProps {
  cells: ByteCellDef[];
  delay?: number;
  stagger?: number;
  cellWidth?: number;
  cellHeight?: number;
  fontSize?: number;
  gap?: number;
}

export const MessageBar: React.FC<MessageBarProps> = ({
  cells,
  delay = 0,
  stagger = 4,
  cellWidth = 58,
  cellHeight = 76,
  fontSize = 32,
  gap = 8,
}) => {
  return (
    <div style={{ display: 'flex', gap, justifyContent: 'center' }}>
      {cells.map((def, i) => (
        <ByteCell
          key={i}
          def={def}
          delay={delay + i * stagger}
          width={cellWidth}
          height={cellHeight}
          fontSize={fontSize}
        />
      ))}
    </div>
  );
};
