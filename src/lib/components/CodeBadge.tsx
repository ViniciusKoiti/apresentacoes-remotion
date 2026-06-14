/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Para adaptar a outro tema, passe `color` e `bg` como props.
 * Os defaults seguem o tema dark deste projeto.
 */
import { useAnimateIn } from '../hooks/useAnimateIn';

interface Props {
  /** Valor textual a exibir. Ex: `status = "PAGO"`, `200 OK`, `timeout`. */
  value: string;
  /** Cor da borda e do texto. Default: verde (#34d399). */
  color?: string;
  /** Cor de fundo do chip. Default: azul-escuro (#1e2535). */
  bg?: string;
  /** Delay de entrada em frames. Default: 0. */
  delay?: number;
  /** Tamanho da fonte em px. Default: 18. */
  fontSize?: number;
}

/**
 * Chip estilo código para exibir valores de dados inline.
 *
 * Útil em diagramas de nós distribuídos, exemplos de API responses,
 * queries, estados de sistema, e qualquer valor que deva parecer "técnico".
 *
 * @example
 * <CodeBadge value='pedido.status = "PAGO"' color="#34d399" delay={30} />
 * <CodeBadge value="500 Internal Server Error" color="#f87171" />
 * <CodeBadge value="quorum = 3/5" color="#a78bfa" bg="#1a1525" />
 */
export const CodeBadge: React.FC<Props> = ({
  value,
  color = '#34d399',
  bg = '#1e2535',
  delay = 0,
  fontSize = 18,
}) => {
  const anim = useAnimateIn(delay, 16);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '8px 16px',
        borderRadius: 8,
        backgroundColor: bg,
        border: `1.5px solid ${color}55`,
        fontFamily:
          '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace',
        fontSize,
        fontWeight: 600,
        color,
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
        ...anim.style,
      }}
    >
      {value}
    </div>
  );
};
