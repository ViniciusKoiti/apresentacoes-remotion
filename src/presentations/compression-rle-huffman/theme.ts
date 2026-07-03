import { palette, FONT, MONO } from '../../lib';

/**
 * Tema do Reel "compressão: RLE × Huffman".
 *
 * Aliases semânticos sobre a paleta base da lib — o vídeo mantém o vocabulário
 * do conceito (mensagem cheia, corrida, árvore, ganho) sem duplicar hex.
 * O ator é a MESMA mensagem `AAAAA BBB CC`: nasce vermelha/"gorda" (`full`,
 * cada char = 1 byte), encolhe pela corrida ciano (`run`, RLE) e pela árvore
 * roxa (`tree`, Huffman), e é medida em verde (`win`) no payoff.
 */
export const theme = {
  colors: {
    ...palette,
    full: palette.red, // vermelho — a barra "gorda" / a dor (cada char = 1 byte)
    run: palette.cyan, // ciano — RLE / corridas que colapsam
    tree: palette.purple, // roxo — Huffman / a árvore de frequência
    win: palette.green, // verde — o payoff (mensagem encolhida)
    accent: palette.amber, // âmbar — símbolo / contagem em destaque
  },
  font: FONT,
  mono: MONO,
};
