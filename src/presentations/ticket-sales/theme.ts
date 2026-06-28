import { palette, FONT, MONO } from '../../lib';

/**
 * Tema do vídeo "venda de ingressos da Copa" — engenharia de alta demanda.
 * Aliases semânticos sobre a paleta base. O ator-herói (1 pedido) é SEMPRE
 * âmbar; verde só quando ele crava o lock (vira dono).
 */
export const theme = {
  colors: {
    ...palette,
    danger: palette.red, // 503 / servidor caindo / sobrecarga
    queue: palette.cyan, // fila virtual / escudo na borda
    hero: palette.amber, // o token-herói: 1 pedido de ingresso
    lock: palette.green, // sucesso — dono via lock
    bot: palette.purple, // bots / embaralhamento do sorteio
  },
  font: FONT,
  mono: MONO,
};
