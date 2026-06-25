import { FONT, MONO, palette } from '../../lib';

/**
 * Tema do B-roll Big O — vocabulário semântico sobre a paleta compartilhada.
 * `n` é o ator (entrada); cada complexidade tem sua cor fixa, reusada nas
 * curvas, nos passos O(1)/O(n) e no payoff.
 */
export const theme = {
  colors: {
    ...palette,
    bg: '#0b0e14', // fundo um tom mais profundo que o default — destaca o glow
    n: palette.cyan, // ciano — a entrada (ator)
    fast: palette.green, // O(1) / acesso direto
    scan: palette.red, // O(n) / varredura
    log: palette.purple, // O(log n)
    accent: palette.amber, // selo / ênfase
  },
  font: FONT,
  mono: MONO,
};
