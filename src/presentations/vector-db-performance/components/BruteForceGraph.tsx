/**
 * Busca exata (k-NN força bruta): a query no centro compara com TODOS
 * os vetores da base. Pulsos vermelhos em todas as arestas comunicam
 * o custo O(N) — cada aresta é uma comparação.
 */
import { AnimatedGraph, ringLayout } from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const W = 920;
const H = 560;
const CX = W / 2;
const CY = H / 2;
const VECTOR_COUNT = 10;

const ring = ringLayout(VECTOR_COUNT, { cx: CX, cy: CY, r: 225 });

const edges: GraphEdgeDef[] = ring.map(
  (_, i): GraphEdgeDef => ({
    from: 'q',
    to: `v${i}`,
    color: 'rgba(248,113,113,0.4)',
    delay: 30 + i * 3,
    drawDuration: 14,
    packets: {
      color: theme.colors.slow,
      count: 1,
      durationInFrames: 36,
      r: 4,
      delay: 48 + i * 3,
    },
  }),
);

export const BruteForceGraph: React.FC = () => {
  const t = useStrings();
  const nodes: GraphNodeDef[] = [
    {
      id: 'q',
      x: CX,
      y: CY,
      r: 52,
      label: 'query',
      accent: theme.colors.query,
      // Continuidade com a cena 2: a query É o termo-protagonista (ciano)
      chip: {
        text: t.terms.query,
        color: theme.colors.query,
        delay: 10,
        fontSize: 14,
        mono: true,
      },
      chipOffset: 20,
    },
    ...ring.map(
      (p, i): GraphNodeDef => ({
        id: `v${i}`,
        ...p,
        r: 28,
        accent: theme.colors.vector,
        glow: false,
        delay: 8 + i * 3,
      }),
    ),
  ];
  return <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges} />;
};
