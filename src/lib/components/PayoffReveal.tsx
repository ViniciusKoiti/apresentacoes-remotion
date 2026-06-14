/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Para adaptar a outro tema, passe as cores como props.
 * Os defaults seguem o tema dark deste projeto.
 */
import { interpolate, useCurrentFrame } from 'remotion';
import { CodeBadge } from './CodeBadge';

interface Props {
  /** Valor sendo negado/superado. Ex.: "1.000.000", "8×10³⁸". */
  oldValue: string;
  /** A virada — o número que importa. Ex.: "20", "1.000.000.000". */
  newValue: string;
  /** Frame em que o risco/seta/valor novo começam a aparecer. Default: 0. */
  delay?: number;
  /** Cor do valor antigo (riscado). Default: vermelho suave (#f87171). */
  oldColor?: string;
  /** Cor do valor novo e da seta. Default: verde (#34d399). */
  newColor?: string;
  /** Cor do traço do risco. Default: igual a `oldColor`. */
  strikeColor?: string;
  /** Símbolo entre os dois valores. Default: "→". */
  arrow?: string;
  /** Tamanho da fonte dos chips em px. Default: 24. */
  fontSize?: number;
  /** Tamanho da seta em px. Default: `fontSize * 1.25`. */
  arrowSize?: number;
  /** Espaço entre os elementos em px. Default: 20. */
  gap?: number;
}

/**
 * Beat de payoff concentrado: o valor antigo congela, é riscado e some um
 * pouco, enquanto o valor novo entra em destaque — o contraste-chave do
 * vídeo numa tela só (diretriz 3 do CLAUDE.md). Construído sobre <CodeBadge>.
 *
 * Para um valor novo que conta em vez de surgir pronto, anime-o com
 * `useCountUp` e passe o resultado formatado em `newValue`.
 *
 * @example — payoff 1.000.000 → 20
 * <PayoffReveal oldValue="1.000.000" newValue="20" delay={PATH_START} />
 *
 * @example — contador subindo no valor novo
 * const n = useCountUp(30, 40, 0, 20);
 * <PayoffReveal oldValue="1.000.000" newValue={String(n)} delay={30} />
 */
export const PayoffReveal: React.FC<Props> = ({
  oldValue,
  newValue,
  delay = 0,
  oldColor = '#f87171',
  newColor = '#34d399',
  strikeColor,
  arrow = '→',
  fontSize = 24,
  arrowSize,
  gap = 20,
}) => {
  const frame = useCurrentFrame();

  // O valor antigo fica meio-apagado e ganha o risco no beat do payoff.
  const reveal = interpolate(frame, [delay, delay + 12], [0.35, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap }}>
      <div
        style={{
          textDecoration: 'line-through',
          textDecorationColor: strikeColor ?? oldColor,
          textDecorationThickness: 3,
          opacity: reveal * 0.75,
        }}
      >
        <CodeBadge
          value={oldValue}
          color={oldColor}
          delay={0}
          fontSize={fontSize}
        />
      </div>
      <span
        style={{
          color: newColor,
          fontSize: arrowSize ?? fontSize * 1.25,
          fontWeight: 800,
          opacity: reveal,
        }}
      >
        {arrow}
      </span>
      <CodeBadge
        value={newValue}
        color={newColor}
        delay={delay}
        fontSize={fontSize}
      />
    </div>
  );
};
