/**
 * @reusable — pilha de chamadas animada (recursão visível).
 *
 * Frames de função EMPILHAM (spring de cima) e DESEMPILHAM (sobem e somem),
 * com o caso-base acendendo verde e o valor de retorno aparecendo no pop.
 * Recursão é invisível em código e óbvia em pilha — este é o herói dos
 * capítulos de recursão/quicksort/DP (série "Entendendo Algoritmos").
 *
 * A ordem do array É a ordem de push (LIFO): frames[0] fica na BASE da pilha.
 *
 *   <CallStack frames={[
 *     { label: 'fib(4)', pushAt: 0 },
 *     { label: 'fib(3)', pushAt: 20 },
 *     { label: 'fib(2)', pushAt: 40 },
 *     { label: 'fib(1)', pushAt: 60, base: true, popAt: 90, returns: '1' },
 *   ]} />
 */
import type { CSSProperties } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { MONO, palette } from '../theme/palette';
import { neonBox } from '../fx/neon';

export interface StackFrameDef {
  /** Rótulo da chamada. Ex.: 'fib(4)', 'quicksort(0, 9)'. */
  label: string;
  /** Frame (relativo à cena) em que a chamada EMPILHA. */
  pushAt: number;
  /** Frame em que a chamada DESEMPILHA (sobe e some). Omitido = fica. */
  popAt?: number;
  /** Caso-base: acende verde ao empilhar (o "aha" da recursão). */
  base?: boolean;
  /** Valor de retorno exibido num chip quando a chamada desempilha. */
  returns?: string;
  /** Cor de acento do frame. Default: ciano (verde se `base`). */
  color?: string;
}

export interface CallStackProps {
  frames: StackFrameDef[];
  /** Largura da pilha em px. Default: 460. */
  width?: number;
  /** Altura de cada frame em px. Default: 78. */
  frameHeight?: number;
  /** Espaço entre frames em px. Default: 10. */
  gap?: number;
  /** Rótulo fixo sob a base (ex.: 'call stack'). Default: nenhum. */
  caption?: string;
  /** Cor do caso-base. Default: verde do tema. */
  baseColor?: string;
  /** Cor de acento default dos frames. Default: ciano do tema. */
  accent?: string;
  fontSize?: number;
  style?: CSSProperties;
}

const PUSH_FRAMES = 12;
const POP_FRAMES = 12;

export const CallStack: React.FC<CallStackProps> = ({
  frames,
  width = 460,
  frameHeight = 78,
  gap = 10,
  caption,
  baseColor = palette.green,
  accent = palette.cyan,
  fontSize = 30,
  style,
}) => {
  const frame = useCurrentFrame();
  const slots = frameHeight + gap;
  const stackHeight = frames.length * slots;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        ...style,
      }}
    >
      <div style={{ position: 'relative', width, height: stackHeight }}>
        {frames.map((f, i) => {
          if (frame < f.pushAt) return null;

          const pushP = interpolate(
            frame,
            [f.pushAt, f.pushAt + PUSH_FRAMES],
            [0, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.back(1.6)),
            },
          );
          const popP =
            f.popAt !== undefined
              ? interpolate(frame, [f.popAt, f.popAt + POP_FRAMES], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.in(Easing.cubic),
                })
              : 0;
          if (popP >= 1) return null;

          const color = f.color ?? (f.base ? baseColor : accent);
          // frames[0] na base → nível i cresce de baixo pra cima
          const y = stackHeight - (i + 1) * slots + gap;
          const enterOffset = (1 - pushP) * -46;
          const exitOffset = popP * -46;
          const opacity = pushP * (1 - popP);

          // Chip do valor de retorno: pisca um pouco ANTES do pop e sobe junto
          const returnsIn =
            f.popAt !== undefined && f.returns !== undefined
              ? interpolate(frame, [f.popAt - 14, f.popAt - 4], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : 0;

          return (
            <div
              key={`${f.label}-${i}`}
              style={{
                position: 'absolute',
                left: 0,
                top: y,
                width,
                height: frameHeight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 26px',
                borderRadius: 12,
                backgroundColor: palette.card,
                border: `2px solid ${color}`,
                ...neonBox(color, f.base ? 0.9 : 0.4),
                fontFamily: MONO,
                fontSize,
                fontWeight: 700,
                color: f.base ? color : palette.textPrimary,
                opacity,
                transform: `translateY(${enterOffset + exitOffset}px) scale(${
                  0.92 + 0.08 * pushP
                })`,
              }}
            >
              <span>{f.label}</span>
              {returnsIn > 0 && (
                <span
                  style={{
                    fontSize: fontSize * 0.72,
                    color: baseColor,
                    opacity: returnsIn,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  → {f.returns}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {caption && (
        <span
          style={{
            fontFamily: MONO,
            fontSize: 22,
            color: palette.textSecondary,
            letterSpacing: '0.08em',
          }}
        >
          {caption}
        </span>
      )}
    </div>
  );
};
