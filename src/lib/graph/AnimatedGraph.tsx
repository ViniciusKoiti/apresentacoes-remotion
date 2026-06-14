/**
 * @reusable — orquestrador declarativo de grafos.
 *
 * Recebe nós e arestas como dados, resolve posições/raios, aplica stagger
 * de entrada e renderiza tudo num único `<svg>`. Conteúdo extra (badges,
 * legendas) pode ser passado como `children` — renderizado por cima.
 *
 * @example
 * <AnimatedGraph width={860} height={460}
 *   nodes={[
 *     { id: 'a', x: 430, y: 60,  label: 'Nó A', accent: '#34d399',
 *       chip: { text: 'status = "PAGO"', delay: 30 } },
 *     { id: 'b', x: 80,  y: 400, label: 'Nó B' },
 *   ]}
 *   edges={[
 *     { from: 'a', to: 'b', curve: 14, packets: true },
 *   ]}
 * />
 */
import type { GraphNodeDef, GraphEdgeDef, GraphColors } from './types';
import { GraphNode } from './GraphNode';
import { GraphEdge } from './GraphEdge';

export interface AnimatedGraphProps {
  width: number;
  height: number;
  nodes: GraphNodeDef[];
  edges?: GraphEdgeDef[];
  /** Frame base de entrada do grafo inteiro. Default: 0. */
  delay?: number;
  /** Frames entre a entrada de cada nó. Default: 6. */
  nodeStagger?: number;
  /** Frame em que as arestas começam o draw-on. Default: `delay + 10`. */
  edgeDelay?: number;
  colors?: Partial<GraphColors>;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const AnimatedGraph: React.FC<AnimatedGraphProps> = ({
  width,
  height,
  nodes,
  edges = [],
  delay = 0,
  nodeStagger = 6,
  edgeDelay,
  colors,
  style,
  children,
}) => {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const baseEdgeDelay = edgeDelay ?? delay + 10;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: 'visible', ...style }}
    >
      {edges.map((edge, i) => {
        const from = byId.get(edge.from);
        const to = byId.get(edge.to);
        if (!from || !to) {
          throw new Error(
            `AnimatedGraph: aresta ${edge.from}→${edge.to} referencia nó inexistente`,
          );
        }
        return (
          <GraphEdge
            key={`${edge.from}-${edge.to}-${i}`}
            {...edge}
            from={{ x: from.x, y: from.y }}
            to={{ x: to.x, y: to.y }}
            trimStart={from.r ?? 44}
            trimEnd={to.r ?? 44}
            delay={edge.delay ?? baseEdgeDelay}
            colors={colors}
          />
        );
      })}

      {nodes.map((node, i) => (
        <GraphNode
          key={node.id}
          {...node}
          delay={node.delay ?? delay + i * nodeStagger}
          colors={colors}
        />
      ))}

      {children}
    </svg>
  );
};
