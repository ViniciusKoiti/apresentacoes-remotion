/**
 * Índice HNSW: os vetores formam um grafo de vizinhança e a busca
 * NAVEGA pelo grafo — entrada → saltos gulosos → vizinho mais próximo.
 * As arestas do caminho se desenham em sequência (salto a salto) e os
 * pacotes verdes mostram a query viajando, em contraste com o
 * "compara com todos" da força bruta.
 */
import { AnimatedGraph } from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const W = 920;
const H = 560;

// Vetores espalhados no espaço (posições fixas, aspecto orgânico)
const POSITIONS: Record<string, { x: number; y: number }> = {
  e: { x: 95, y: 95 }, // entrada do índice
  a: { x: 315, y: 65 },
  b: { x: 545, y: 110 },
  c: { x: 800, y: 75 },
  d: { x: 170, y: 280 },
  f: { x: 430, y: 245 },
  g: { x: 665, y: 265 },
  h: { x: 855, y: 320 },
  i: { x: 95, y: 470 },
  j: { x: 335, y: 495 },
  k: { x: 590, y: 455 },
  t: { x: 810, y: 500 }, // vizinho mais próximo (alvo)
};

// Grafo de vizinhança de fundo
const NEIGHBOR_EDGES: Array<[string, string]> = [
  ['e', 'a'],
  ['a', 'b'],
  ['b', 'c'],
  ['e', 'd'],
  ['a', 'f'],
  ['b', 'f'],
  ['c', 'g'],
  ['d', 'f'],
  ['f', 'g'],
  ['g', 'h'],
  ['d', 'i'],
  ['f', 'j'],
  ['g', 'k'],
  ['h', 't'],
  ['i', 'j'],
  ['j', 'k'],
  ['k', 't'],
  ['b', 'g'],
];

// Caminho da busca: entrada → saltos gulosos → alvo
const PATH: Array<[string, string]> = [
  ['e', 'd'],
  ['d', 'f'],
  ['f', 'g'],
  ['g', 'k'],
  ['k', 't'],
];

// Exportados para a cena sincronizar HUD e SFX com os saltos
export const PATH_START = 45;
export const HOP_GAP = 14;
export const HOP_DRAW = 12;
export const HOP_COUNT = 5;

// O texto do chip do alvo (vizinho ✓) é o único conteúdo traduzível — vem do
// dicionário no render; geometria e arestas são fixas.
const buildNodes = (targetChip: string): GraphNodeDef[] =>
  Object.entries(POSITIONS).map(([id, p], idx): GraphNodeDef => {
    if (id === 'e') {
      return {
        id,
        ...p,
        r: 36,
        label: 'Q',
        accent: theme.colors.query,
        delay: 0,
      };
    }
    if (id === 't') {
      return {
        id,
        ...p,
        r: 30,
        accent: theme.colors.recall,
        delay: 4 + idx * 2,
        // Payoff narrativo: o HNSW encontra exatamente o item que o
        // LIKE da cena 1 não achou.
        chip: {
          text: targetChip,
          color: theme.colors.fast,
          delay: PATH_START + PATH.length * HOP_GAP + 14,
          fontSize: 14,
          mono: true,
        },
        chipOffset: 20,
      };
    }
    return {
      id,
      ...p,
      r: 26,
      accent: theme.colors.vector,
      glow: false,
      delay: 4 + idx * 2,
    };
  });

const edges: GraphEdgeDef[] = [
  // Vizinhança de fundo — discreta
  ...NEIGHBOR_EDGES.map(
    ([from, to]): GraphEdgeDef => ({
      from,
      to,
      strokeWidth: 1.5,
      delay: 18,
      drawDuration: 20,
    }),
  ),
  // Caminho da busca — desenha salto a salto, com pacotes
  ...PATH.map(
    ([from, to], i): GraphEdgeDef => ({
      from,
      to,
      color: theme.colors.fast,
      strokeWidth: 3.5,
      delay: PATH_START + i * HOP_GAP,
      drawDuration: HOP_DRAW,
      packets: {
        color: theme.colors.fast,
        count: 1,
        durationInFrames: 28,
        delay: PATH_START + PATH.length * HOP_GAP + 6,
      },
    }),
  ),
];

export const HnswGraph: React.FC = () => {
  const t = useStrings();
  const nodes = buildNodes(`${t.terms.neighbor} ✓`);
  return <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges} />;
};
