/**
 * Dados do vídeo — populações por geração e curva de convergência.
 *
 * Genes são descritos por um padrão de letras (1 char por gene) e convertidos
 * em cores + fitness automático. `G` = gene correto (verde); o resto são
 * alelos errados. Fitness = fração de genes verdes.
 */
import { theme } from './theme';
import type { GeneInput, Individual } from '../../lib';

const GENE_COLORS: Record<string, string> = {
  G: theme.colors.correct, // correto
  R: theme.colors.geneRed,
  A: theme.colors.geneAmber,
  B: theme.colors.geneBlue,
  P: theme.colors.genePurple,
};

/** Converte um padrão tipo `'G R A B G R'` em genes coloridos. */
export function genes(pattern: string): GeneInput[] {
  return pattern
    .split(/\s+/)
    .filter(Boolean)
    .map((ch) => ({ color: GENE_COLORS[ch] ?? theme.colors.neutral }));
}

/** Fitness automático: fração de genes verdes (`G`) no padrão. */
export function fitnessOf(pattern: string): number {
  const cells = pattern.split(/\s+/).filter(Boolean);
  const greens = cells.filter((c) => c === 'G').length;
  return greens / cells.length;
}

function individual(label: string, pattern: string): Individual {
  return { label, genes: genes(pattern), fitness: fitnessOf(pattern) };
}

/** Combinação-alvo (todos verdes) — o "protagonista" do vídeo. */
export const TARGET = genes('G G G G G G');

/** Geração 1 — palpites aleatórios, fitness baixo e variado. */
export const GENERATION_1: Individual[] = [
  individual('#1', 'G R A B R B'), // 17%
  individual('#2', 'B G R G G R'), // 50%  ← elite
  individual('#3', 'G R G B A R'), // 33%
  individual('#4', 'A B G R B A'), // 17%
  individual('#5', 'G B G G A B'), // 50%  ← elite
];

/** Os dois pais selecionados (a elite da geração 1). */
export const PARENT_A = genes('B G R G G R'); // #2
export const PARENT_B = genes('G B G G A B'); // #5

/**
 * Filho = primeira metade do pai A + segunda metade do pai B,
 * com um gene mutado para verde (índice 5).
 */
export const CHILD: GeneInput[] = [
  ...genes('B G R').slice(0, 3),       // metade de A
  ...genes('G A').slice(0, 2),         // parte de B
  { color: theme.colors.correct, label: '↺' }, // gene mutado → verde
];
/** Índices herdados de cada pai, para colorir o "corte" do crossover. */
export const CROSSOVER_CUT = 3;

/** Curva de convergência — fitness médio (%) por geração. */
export const CONVERGENCE = [
  { label: 'G1', value: 30, color: theme.colors.geneRed },
  { label: 'G5', value: 54, color: theme.colors.geneAmber },
  { label: 'G10', value: 81, color: theme.colors.geneBlue },
  { label: 'G20', value: 98, color: theme.colors.correct },
];
