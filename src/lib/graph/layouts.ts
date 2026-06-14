/**
 * @reusable — funções puras de posicionamento. Sem dependências de React.
 *
 * Geram apenas `{x, y}`; combine o resultado com os demais campos de
 * `GraphNodeDef` ao montar o array de nós.
 */
import type { Point } from './types';

/**
 * Distribui `count` pontos uniformemente sobre um círculo.
 * Cobre anéis (hash ring) e polígonos (triângulo de 3 nós, etc.).
 *
 * @param startAngle  Ângulo do primeiro ponto em graus. Default: -90 (topo).
 *
 * @example
 * const [a, b, c] = ringLayout(3, { cx: 430, cy: 250, r: 190 });
 */
export function ringLayout(
  count: number,
  opts: { cx: number; cy: number; r: number; startAngle?: number },
): Point[] {
  const { cx, cy, r, startAngle = -90 } = opts;
  return Array.from({ length: count }, (_, i) => {
    const angle = ((startAngle + (i / count) * 360) * Math.PI) / 180;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });
}

/**
 * Duas colunas verticais de nós (ex.: CP vs AP), cada uma com suas
 * linhas distribuídas uniformemente entre `topY` e `bottomY`.
 *
 * @example
 * const { left, right } = columnsLayout({
 *   leftCount: 2, rightCount: 2,
 *   leftX: 160, rightX: 760, topY: 150, bottomY: 330,
 * });
 */
export function columnsLayout(opts: {
  leftCount: number;
  rightCount: number;
  leftX: number;
  rightX: number;
  topY: number;
  bottomY: number;
}): { left: Point[]; right: Point[] } {
  const { leftCount, rightCount, leftX, rightX, topY, bottomY } = opts;
  const column = (count: number, x: number): Point[] =>
    Array.from({ length: count }, (_, i) => ({
      x,
      y:
        count === 1
          ? (topY + bottomY) / 2
          : topY + (i / (count - 1)) * (bottomY - topY),
    }));
  return { left: column(leftCount, leftX), right: column(rightCount, rightX) };
}
