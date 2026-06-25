import { palette, FONT, MONO } from '../../lib';

/**
 * Tema do vídeo "output vs input". Aliases semânticos sobre a paleta base:
 * input/pergunta = ciano (barato), output/resposta = vermelho (caro), âmbar
 * como acento de ênfase/selo. Marcas em suas cores oficiais.
 */
export const theme = {
  colors: {
    ...palette,
    input: palette.cyan, // pergunta — 1 passe paralelo, barato
    output: palette.red, // resposta — N passes sequenciais, caro
    accent: palette.amber, // ênfase / selo "tabela oficial"
    openai: '#10A37F', // OpenAI / ChatGPT
    claude: '#D97757', // Claude
  },
  font: FONT,
  mono: MONO,
};
