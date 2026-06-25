import { palette, FONT, MONO } from '../../lib';

/**
 * Tema da apresentação "página de 8 KB" (carrossel Dia 1 + Reel D2).
 *
 * Aliases semânticos sobre a paleta base da lib — o vídeo/carrossel mantém o
 * vocabulário do conceito (página, ponteiro, tupla, acerto) sem duplicar hex.
 * Ver a tabela de cores em docs/carrosseis/dia-01-pagina-8kb.md.
 */
export const theme = {
  colors: {
    ...palette,
    page: palette.cyan, // ciano — a página de 8 KB e o page header
    pointer: palette.amber, // âmbar — os item pointers (array no topo)
    tuple: palette.purple, // roxo — as tuplas (dados crescendo de baixo)
    hit: palette.green, // verde — o acerto (tupla encontrada / payoff)
    miss: palette.red, // vermelho — a quebra de modelo mental (linha riscada)
  },
  font: FONT,
  mono: MONO,
};
