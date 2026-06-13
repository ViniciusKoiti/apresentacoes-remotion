import { AnimatedGraph } from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { theme } from '../theme';

interface Props {
  showData?: boolean;
  dataLabel?: string;
  dataDelay?: number;
}

const W = 860;
const H = 460;

export const DistributedNodes: React.FC<Props> = ({
  showData = false,
  dataLabel = 'pedido.status = "PAGO"',
  dataDelay = 30,
}) => {
  const accent = showData ? theme.colors.success : undefined;
  const chip = showData
    ? { text: dataLabel, color: theme.colors.success, delay: dataDelay }
    : undefined;

  const nodes: GraphNodeDef[] = [
    { id: 'a', x: W / 2, y: 60, label: 'Nó A', accent, chip },
    { id: 'b', x: 80, y: H - 60, label: 'Nó B', accent, chip },
    { id: 'c', x: W - 80, y: H - 60, label: 'Nó C', accent, chip },
  ];

  const edgeBase = {
    color: showData ? theme.colors.lineActive : undefined,
    strokeWidth: showData ? 2.5 : 2,
    packets: showData
      ? { delay: dataDelay, color: theme.colors.success }
      : (false as const),
  };

  // Curvatura com sinal por aresta para todas as bordas arquearem para fora
  const edges: GraphEdgeDef[] = [
    { from: 'a', to: 'b', curve: 14, ...edgeBase },
    { from: 'a', to: 'c', curve: -14, ...edgeBase },
    { from: 'b', to: 'c', curve: 14, ...edgeBase },
  ];

  return <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges} />;
};
