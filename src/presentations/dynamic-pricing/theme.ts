import { palette, FONT, MONO } from '../../lib';

/**
 * Tema do vídeo "preço dinâmico na venda de ingressos da Copa" — peça irmã do
 * ticket-sales (mesmo domínio). Aliases semânticos sobre a paleta base. O
 * ator-herói (o preço de 1 ingresso) é SEMPRE âmbar; vira verde só quando trava
 * no único ponto de receita máxima (payoff).
 */
export const theme = {
  colors: {
    ...palette,
    demand: palette.red, // demanda / compradores caindo / tensão
    supply: palette.cyan, // oferta / estoque limitado
    hero: palette.amber, // o token-herói: o preço de 1 ingresso
    peak: palette.green, // ótimo / pico de receita
    scalper: palette.purple, // cambista / perda / sobra que vira lucro
  },
  font: FONT,
  mono: MONO,
};
