/**
 * Cores do Short Cap 2 — Selection Sort ("Entendendo Algoritmos").
 * Tokens do canal (HUES). O ator `root` herda essas cores pelo seu `state`.
 */
export const theme = {
  colors: {
    bg: '#0b0d12',
    textPrimary: '#f5f7fa',
    textSecondary: '#aab2c0',
    array: '#38bdf8', // ciano — o array / espaço
    scan: '#fbbf24', // âmbar — a varredura / elemento atual
    done: '#34d399', // verde — o menor achado / ordenado / achou
    cost: '#f87171', // vermelho — o custo O(n²)
    accent: '#a78bfa', // roxo — acento
  },
  font: 'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
};

/** Dado-herói: a playlist por plays (o menor é 110, no índice 2). */
export const PLAYS = [320, 540, 110, 700, 230];
export const MIN_INDEX = 2;
