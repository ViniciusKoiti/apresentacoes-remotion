import { useCurrentFrame } from 'remotion';
import { AnimatedGraph } from '../../../lib';
import type { GraphNodeDef } from '../../../lib';
import { theme } from '../theme';

const W = 860;
const H = 340;

interface Props {
  breakDelay?: number;
}

export const NetworkPartition: React.FC<Props> = ({ breakDelay = 20 }) => {
  const frame = useCurrentFrame();
  // O nó isolado só "percebe" a falha na metade da janela de quebra (25f)
  const broken = frame >= breakDelay + 13;

  const nodes: GraphNodeDef[] = [
    {
      id: 'a',
      x: 150,
      y: H / 2,
      label: 'Nó A',
      accent: theme.colors.success,
      shakeAt: breakDelay,
      chip: {
        text: 'status = "PAGO"',
        color: theme.colors.success,
        delay: breakDelay + 10,
      },
      chipOffset: 26,
    },
    {
      id: 'b',
      x: W - 150,
      y: H / 2,
      label: 'Nó B',
      accent: broken ? theme.colors.danger : undefined,
      shakeAt: breakDelay,
      chip: {
        text: 'status = "CANCELADO"',
        color: broken ? theme.colors.danger : theme.colors.nodeBorder,
        textColor: broken ? theme.colors.danger : theme.colors.textSecondary,
        delay: breakDelay + 10,
      },
      chipOffset: 26,
    },
  ];

  return (
    <AnimatedGraph
      width={W}
      height={H}
      nodes={nodes}
      edges={[
        {
          from: 'a',
          to: 'b',
          delay: 0,
          drawDuration: 15,
          breakAt: breakDelay,
          breakLabel: 'Partição',
        },
      ]}
    />
  );
};
