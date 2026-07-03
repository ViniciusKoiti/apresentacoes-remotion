import { useCurrentFrame, interpolate } from 'remotion';
import { useSpringIn, MONO } from '../../../lib';
import { theme } from '../theme';

const C = theme.colors;

/**
 * O ATOR do Reel D9: a chave buscada `id = 42`. Um chip mono luminoso que
 * atravessa as cenas (sua busca). Âmbar por padrão; acende VERDE (found) quando
 * `foundAt` é atingido — o momento "achou" na folha (cena 4). Mantém o mesmo
 * objeto coerente do hook ao CTA (regra 2 — um ator).
 */
export const KeyToken: React.FC<{
  /** Frame de entrada (spring). Default: 0. */
  delay?: number;
  /** Frame em que troca âmbar → verde ("achou"). undefined = fica âmbar. */
  foundAt?: number;
  /** Tamanho da fonte do valor. Default: 40. */
  size?: number;
  /** Rótulo "sua busca" acima do chip. */
  label?: string;
}> = ({ delay = 0, foundAt, size = 40, label }) => {
  const frame = useCurrentFrame();
  const enter = useSpringIn(delay);

  const found =
    foundAt !== undefined &&
    interpolate(frame, [foundAt, foundAt + 8], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) > 0.5;
  const color = found ? C.found : C.hero;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        opacity: enter,
        transform: `scale(${0.9 + enter * 0.1})`,
      }}
    >
      {label ? (
        <span
          style={{
            fontFamily: theme.font,
            fontSize: 20,
            fontWeight: 700,
            color: C.textSecondary,
            letterSpacing: '0.04em',
          }}
        >
          {label}
        </span>
      ) : null}
      <span
        style={{
          fontFamily: MONO,
          fontSize: size,
          fontWeight: 800,
          color,
          padding: '12px 28px',
          borderRadius: 16,
          border: `2.5px solid ${color}`,
          background: `${color}14`,
          boxShadow: `0 0 16px ${color}aa, inset 0 0 20px ${color}22`,
          letterSpacing: 1.5,
          transition: 'none',
        }}
      >
        id = 42
      </span>
    </div>
  );
};
