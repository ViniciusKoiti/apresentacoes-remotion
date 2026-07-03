/**
 * @reusable — código com FOCO DIRIGIDO por passos (o padrão Fireship).
 *
 * O bloco entra linha a linha; depois, a cada `step`, um grupo de linhas
 * acende (barra de acento + tint) enquanto o resto esmaece — o olho segue o
 * highlight enquanto o beat explica aquele trecho. É o `FocusGroup` aplicado
 * a código, com transição suave entre passos.
 *
 *   <CodeWalkthrough
 *     code={`def busca(lista, alvo):\n  lo, hi = 0, len(lista) - 1\n  while lo <= hi:\n    mid = (lo + hi) // 2`}
 *     steps={[
 *       { at: 30, lines: [2, 2], note: 'dois ponteiros' },
 *       { at: 70, lines: [3, 4], note: 'corta a metade', color: '#a78bfa' },
 *     ]}
 *   />
 */
import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { MONO, palette } from '../theme/palette';

interface HighlightToken {
  token: string;
  color: string;
}

export interface WalkStep {
  /** Frame (relativo à cena) em que este passo assume o foco. */
  at: number;
  /** Faixa de linhas em foco, 1-indexada e inclusiva: [de, até]. */
  lines: [number, number];
  /** Anotação curta exibida sob o bloco enquanto o passo dura. */
  note?: string;
  /** Cor do acento deste passo. Default: o `accent` do componente. */
  color?: string;
}

export interface CodeWalkthroughProps {
  /** Código a exibir (multilinha com `\n`). */
  code: string;
  /** Passos de foco, em ordem crescente de `at`. Antes do 1º, tudo aceso. */
  steps: WalkStep[];
  /** Frame de entrada do bloco (revela linha a linha). Default: 0. */
  delay?: number;
  /** Trechos a colorir sempre (operadores/identificadores), como no CodeBlock. */
  highlight?: HighlightToken[];
  /** Opacidade das linhas FORA de foco. Default: 0.28. */
  dimOpacity?: number;
  /** Cor de acento default dos passos. Default: ciano do tema. */
  accent?: string;
  /** Números de linha na margem. Default: true. */
  lineNumbers?: boolean;
  fontSize?: number;
  bg?: string;
  style?: CSSProperties;
}

const STEP_RAMP = 10;

/** Quebra a linha nos tokens destacados (mesma lógica do CodeBlock). */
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

const inRange = (lineNo: number, step: WalkStep | undefined): boolean =>
  step !== undefined && lineNo >= step.lines[0] && lineNo <= step.lines[1];

export const CodeWalkthrough: React.FC<CodeWalkthroughProps> = ({
  code,
  steps,
  delay = 0,
  highlight = [],
  dimOpacity = 0.28,
  accent = palette.cyan,
  lineNumbers = true,
  fontSize = 22,
  bg = '#10141d',
  style,
}) => {
  const frame = useCurrentFrame();
  const lines = code.split('\n');

  // Passo atual e anterior + progresso da transição entre eles.
  const currentIndex = steps.reduce(
    (acc, s, i) => (frame >= s.at ? i : acc),
    -1,
  );
  const current = currentIndex >= 0 ? steps[currentIndex] : undefined;
  const previous = currentIndex > 0 ? steps[currentIndex - 1] : undefined;
  const ramp = current
    ? interpolate(frame, [current.at, current.at + STEP_RAMP], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const stepColor = current?.color ?? accent;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        alignItems: 'center',
        ...style,
      }}
    >
      <pre
        style={{
          margin: 0,
          padding: '20px 24px',
          borderRadius: 12,
          backgroundColor: bg,
          border: `1px solid ${palette.cardBorder}`,
          fontFamily: MONO,
          fontSize,
          lineHeight: 1.6,
          color: palette.textPrimary,
          whiteSpace: 'pre',
        }}
      >
        {lines.map((line, i) => {
          const lineNo = i + 1;
          const lineDelay = delay + i * 3;
          const enter = interpolate(
            frame,
            [lineDelay, lineDelay + 10],
            [0, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            },
          );

          // Estado de foco: interpola entre o passo anterior e o atual.
          const wasFocused = previous ? inRange(lineNo, previous) : true;
          const isFocused = current ? inRange(lineNo, current) : true;
          const prevVal = wasFocused ? 1 : dimOpacity;
          const curVal = isFocused ? 1 : dimOpacity;
          const focusOpacity =
            current === undefined ? 1 : prevVal + (curVal - prevVal) * ramp;
          const tint = isFocused && current ? ramp : 0;

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                opacity: enter * focusOpacity,
                transform: `translateY(${(1 - enter) * 6}px)`,
                backgroundColor:
                  tint > 0
                    ? `${stepColor}${tint > 0.5 ? '17' : '0c'}`
                    : undefined,
                borderLeft:
                  tint > 0 ? `3px solid ${stepColor}` : '3px solid transparent',
                paddingLeft: 12,
                marginLeft: -15,
                borderRadius: 4,
              }}
            >
              {lineNumbers && (
                <span
                  style={{
                    width: fontSize * 1.6,
                    marginRight: 18,
                    textAlign: 'right',
                    color: palette.textSecondary,
                    opacity: 0.45,
                    userSelect: 'none',
                  }}
                >
                  {lineNo}
                </span>
              )}
              <span>{renderLine(line, highlight) || ' '}</span>
            </div>
          );
        })}
      </pre>

      {/* Anotação do passo atual — troca junto com o foco */}
      {current?.note && (
        <div
          style={{
            fontFamily: MONO,
            fontSize: Math.round(fontSize * 0.95),
            fontWeight: 700,
            color: stepColor,
            opacity: ramp,
            transform: `translateY(${(1 - ramp) * 8}px)`,
          }}
        >
          {current.note}
        </div>
      )}
    </div>
  );
};
