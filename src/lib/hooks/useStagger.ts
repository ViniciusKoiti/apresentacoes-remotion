/**
 * @reusable — função pura, sem dependências de Remotion, React ou tema.
 * Pode ser copiada para qualquer projeto JavaScript/TypeScript.
 *
 * Calcula delays escalonados para animar uma lista de N elementos em sequência.
 * Não é um hook React no sentido estrito (não chama hooks internamente),
 * mas segue a convenção `use*` por ser usada sempre dentro de componentes.
 */

/**
 * Retorna um array de frames de delay para animar N itens com espaçamento uniforme.
 *
 * @param count       Número de itens a animar.
 * @param gap         Frames entre o início de cada animação. Default: 10.
 * @param startDelay  Delay antes do primeiro item. Default: 0.
 *
 * @example
 * const delays = useStagger(5, 10, 8);
 * // → [8, 18, 28, 38, 48]
 *
 * databases.map((db, i) => (
 *   <DatabaseCard key={db.id} delay={delays[i]} />
 * ))
 *
 * @example — gap menor para lista longa
 * const delays = useStagger(items.length, 6);
 */
export function useStagger(
  count: number,
  gap = 10,
  startDelay = 0
): number[] {
  return Array.from({ length: count }, (_, i) => startDelay + i * gap);
}
