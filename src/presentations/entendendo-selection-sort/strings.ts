/**
 * Strings do Short Cap 2 — Selection Sort ("Entendendo Algoritmos").
 * INGLÊS-only por enquanto (decisão do dono). Centralizadas aqui para migração
 * futura barata pro kit i18n (defineStrings pt/en/es), como o output-vs-input.
 * Termos crus (números, O(n²)) ficam fora / em mono.
 */
export const STRINGS = {
  hook: {
    setup: 'Sort these by plays',
    question: 'Where do you even start?',
  },
  mechanic: {
    step: 'Scan all — take the smallest',
    repeat: '…then do it again',
    comparisons: 'comparisons',
  },
  payoff: {
    caption: 'Every item scans every other',
    small: '5 songs → 10 checks',
    big: '1,000 songs → ~500,000',
    law: 'O(n²)',
  },
  cta: {
    line: 'Simple. But it scales badly.',
    question: 'Know a faster sort?',
  },
} as const;
