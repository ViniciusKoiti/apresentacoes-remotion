import { palette, FONT, MONO } from '../../lib';

/**
 * Tema do Reel D9 — "B-Tree / O(log n)" (série "banco por dentro", Semana 2,
 * "como o dado é achado").
 *
 * Aliases semânticos sobre a paleta base. O ator (`id = 42`, a chave buscada)
 * é âmbar (`hero`) e acende verde (`found`) quando chega na folha (o "achou").
 * O full scan da dor é vermelho (`scan`/O(n)); a árvore/índice ordenado é ciano
 * (`tree`) e o caminho escolhido na descida é roxo (`path`).
 */
export const theme = {
  colors: {
    ...palette,
    hero: palette.amber, // âmbar — id = 42, a chave buscada (o token-ator)
    found: palette.green, // verde — chegou na folha (achou ✓ / O(log n))
    scan: palette.red, // vermelho — full scan O(n), a dor do hook
    tree: palette.cyan, // ciano — o índice ordenado / a raiz do B-Tree
    path: palette.purple, // roxo — o galho escolhido na descida (packets)
    row: palette.indigo, // índigo — a linha apontada pelo ctid (heap)
  },
  font: FONT,
  mono: MONO,
};
