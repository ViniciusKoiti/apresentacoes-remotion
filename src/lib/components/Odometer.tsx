/**
 * @reusable — contador com dígitos que ROLAM (hodômetro/slot machine).
 *
 * Upgrade visual do `useCountUp`+número seco: cada coluna é uma fita 0–9 que
 * gira em vertical — as unidades giram rápido, as dezenas mais devagar, e o
 * conjunto assenta no valor final. É o detalhe que dá cara de produção cara
 * a QUALQUER payoff numérico. Determinístico por frame.
 *
 *   <Odometer to={1_000_000} delay={20} duration={70} color="#34d399" />
 *
 * Agrupamento de milhar via `groupSeparator` ('.' pt/es · ',' en — passe o
 * separador do locale; colunas de zeros à esquerda somem sozinhas).
 */
import type { CSSProperties } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { MONO, palette } from '../theme/palette';
import { neonText, neonIntensity } from '../fx/neon';

export interface OdometerProps {
  /** Valor final. */
  to: number;
  /** Valor inicial. Default: 0. */
  from?: number;
  /** Frame (relativo à cena) em que a rolagem começa. Default: 0. */
  delay?: number;
  /** Duração da rolagem em frames. Default: 60. */
  duration?: number;
  /** Tamanho da fonte em px. Default: 88 (número-herói). */
  fontSize?: number;
  /** Cor dos dígitos. Default: âmbar do tema. */
  color?: string;
  /** Glow neon: boolean ou intensidade 0–1. Default: true. */
  neon?: boolean | number;
  /** Separador de milhar ('.' pt/es · ',' en · '' desliga). Default: '.'. */
  groupSeparator?: string;
  /** Curva da rolagem. Default: ease-out cúbico (assenta no final). */
  easing?: (t: number) => number;
  style?: CSSProperties;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]; // 0 repetido p/ wrap

export const Odometer: React.FC<OdometerProps> = ({
  to,
  from = 0,
  delay = 0,
  duration = 60,
  fontSize = 88,
  color = palette.amber,
  neon = true,
  groupSeparator = '.',
  easing = Easing.out(Easing.cubic),
  style,
}) => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [delay, delay + duration], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

  const nDigits = Math.max(String(Math.floor(Math.max(from, to))).length, 1);
  const digitH = Math.round(fontSize * 1.12);
  const glow = neonIntensity(neon);
  const currentDigits = String(Math.max(1, Math.floor(value))).length;

  // Colunas da esquerda pra direita; separador de milhar a cada 3 (da direita).
  const columns = Array.from({ length: nDigits }, (_, i) => {
    const power = nDigits - 1 - i; // expoente da coluna (0 = unidades)
    const roll = (value / 10 ** power) % 10; // posição contínua na fita
    const leadingZero = power >= currentDigits;
    const needsSeparator = power % 3 === 2 && i > 0;
    return { power, roll, leadingZero, needsSeparator };
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: MONO,
        fontSize,
        fontWeight: 800,
        color,
        ...(glow > 0 ? neonText(color, glow * 0.7) : {}),
        ...style,
      }}
    >
      {columns.map((col, i) => {
        // Zeros à esquerda (e seus separadores) somem com fade rápido.
        const show = col.leadingZero ? 0 : 1;
        return (
          <span key={i} style={{ display: 'inline-flex' }}>
            {groupSeparator && col.needsSeparator && (
              <span style={{ opacity: show * 0.9 }}>{groupSeparator}</span>
            )}
            <span
              style={{
                display: 'inline-block',
                height: digitH,
                overflow: 'hidden',
                opacity: show,
                width: show === 0 ? 0 : undefined,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  flexDirection: 'column',
                  transform: `translateY(${-col.roll * digitH}px)`,
                }}
              >
                {DIGITS.map((d, j) => (
                  <span
                    key={j}
                    style={{
                      height: digitH,
                      lineHeight: `${digitH}px`,
                      textAlign: 'center',
                    }}
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
};
