/**
 * @reusable — depende só da paleta da lib.
 * Os defaults seguem o tema dark deste projeto; sobrescreva por props.
 */
import { interpolate, useCurrentFrame } from 'remotion';
import { MONO, palette } from '../theme/palette';

interface HighlightToken {
  /** Trecho literal a colorir (ex.: "<=>", "client.search"). */
  token: string;
  /** Cor do trecho. */
  color: string;
}

interface Props {
  /** Código a exibir (multilinha com `\n`). */
  code: string;
  /** Frame de entrada do bloco. Default: 0. */
  delay?: number;
  /** Tamanho da fonte em px. Default: 20. */
  fontSize?: number;
  /** Revela linha a linha (draw-on) em vez de tudo de uma vez. Default: false. */
  revealByLine?: boolean;
  /** Frames entre cada linha quando `revealByLine`. Default: 4. */
  lineStagger?: number;
  /** Trechos a destacar com cor própria. */
  highlight?: HighlightToken[];
  /** Cor de fundo do bloco. Default: #10141d. */
  bg?: string;
  /** Cor do texto base. Default: textPrimary. */
  color?: string;
  /** Cor da borda. Default: cardBorder. */
  borderColor?: string;
}

/** Quebra uma linha nos tokens destacados, colorindo cada match. */
function renderLine(line: string, highlight: HighlightToken[]) {
  if (highlight.length === 0) return line;
  const escaped = highlight.map((h) =>
    h.token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  const re = new RegExp(`(${escaped.join('|')})`, 'g');
  const colorOf = new Map(highlight.map((h) => [h.token, h.color]));
  return line.split(re).map((part, i) =>
    colorOf.has(part) ? (
      <span key={i} style={{ color: colorOf.get(part), fontWeight: 700 }}>
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * Bloco de código com visual técnico (mono, fundo escuro, borda sutil).
 * Conteúdo de banco é code-heavy: SQL, chamadas de API, configs. Opcionais:
 * revelar linha a linha (`revealByLine`) e destacar operadores/identificadores
 * (`highlight`) — ex.: o `<=>` do pgvector ou o `client.search` do Milvus.
 *
 * @example — SQL com o operador de distância destacado
 * <CodeBlock
 *   code={`SELECT *\nFROM produtos\nORDER BY embedding <=> $1\nLIMIT 10;`}
 *   highlight={[{ token: '<=>', color: theme.colors.pg }]}
 *   revealByLine
 *   delay={8}
 * />
 */
export const CodeBlock: React.FC<Props> = ({
  code,
  delay = 0,
  fontSize = 20,
  revealByLine = false,
  lineStagger = 4,
  highlight = [],
  bg = '#10141d',
  color = palette.textPrimary,
  borderColor = palette.cardBorder,
}) => {
  const frame = useCurrentFrame();
  const lines = code.split('\n');

  // Entrada do bloco inteiro (quando não revela linha a linha).
  const blockOpacity = revealByLine
    ? 1
    : interpolate(frame, [delay, delay + 12], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  return (
    <pre
      style={{
        margin: 0,
        padding: '20px 22px',
        borderRadius: 12,
        backgroundColor: bg,
        border: `1px solid ${borderColor}`,
        fontFamily: MONO,
        fontSize,
        lineHeight: 1.55,
        color,
        whiteSpace: 'pre',
        opacity: blockOpacity,
      }}
    >
      {revealByLine
        ? lines.map((line, i) => {
            const lineDelay = delay + i * lineStagger;
            const opacity = interpolate(
              frame,
              [lineDelay, lineDelay + 10],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
            );
            const ty = interpolate(frame, [lineDelay, lineDelay + 10], [6, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{ opacity, transform: `translateY(${ty}px)` }}
              >
                {renderLine(line, highlight) || ' '}
              </div>
            );
          })
        : lines.map((line, i) => (
            <div key={i}>{renderLine(line, highlight) || ' '}</div>
          ))}
    </pre>
  );
};
