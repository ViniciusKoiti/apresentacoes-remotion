/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Contador animado para HUDs sincronizados com a cena: comparações de
 * uma busca, requisições por segundo, registros processados, etc.
 */
import { Easing, interpolate, useCurrentFrame } from 'remotion';

/**
 * Retorna um número inteiro animando de `from` até `to`.
 *
 * @param delay     Frame em que a contagem começa.
 * @param duration  Duração da contagem em frames.
 * @param from      Valor inicial. Default: 0.
 * @param to        Valor final.
 * @param easing    Curva custom. Default: ease-out cúbico (desacelera no fim —
 *                  o olho lê o número final assentando). `Easing.linear` p/
 *                  contadores que devem "correr" constantes até o corte.
 *
 * @example — contador de comparações O(N)
 * const n = useCountUp(40, 100, 0, 1_000_000);
 * <CodeBadge value={`comparações: ${n.toLocaleString('pt-BR')}`} />
 */
export function useCountUp(
  delay: number,
  duration: number,
  from: number,
  to: number,
  easing: (t: number) => number = Easing.out(Easing.cubic),
): number {
  const frame = useCurrentFrame();
  return Math.round(
    interpolate(frame, [delay, delay + duration], [from, to], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing,
    }),
  );
}
