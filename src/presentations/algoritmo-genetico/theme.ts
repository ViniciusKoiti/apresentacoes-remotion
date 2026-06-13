/**
 * Tema do vídeo "Algoritmo genético".
 *
 * Metáfora visual: gene VERDE = correto. A população começa colorida
 * (errada) e "fica verde" conforme evolui. Fitness = fração de genes verdes.
 */
export const theme = {
  colors: {
    bg: '#111318',
    card: '#1b1f2a',
    cardBorder: 'rgba(255,255,255,0.08)',
    textPrimary: '#f5f7fa',
    textSecondary: '#aab2c0',

    // Gene correto (alvo) e destaque de elite/seleção
    correct: '#34d399', // verde — gene certo
    elite: '#34d399',   // glow nos selecionados (mesmo verde: "os bons")
    danger: '#f87171',  // vermelho — força bruta / dor

    // Alelos "errados" — paleta de genes fora do alvo
    geneRed: '#f87171',
    geneAmber: '#fbbf24',
    geneBlue: '#38bdf8',
    genePurple: '#a78bfa',
    neutral: '#1e2535',
  },
  font: 'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
  mono: '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace',
};
