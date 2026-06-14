/**
 * Escala: pgvector cresce verticalmente (um nó maior — CPU/RAM);
 * Milvus cresce horizontalmente (shards surgindo um a um).
 */
import { AnimatedGraph, DataChip, GRAPH_FONT } from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';

const W = 920;
const H = 520;
const LEFT_X = 230;
const RIGHT_X = 690;

const SHARDS: GraphNodeDef[] = [
  { id: 's1', x: RIGHT_X - 100, y: 140 },
  { id: 's2', x: RIGHT_X + 100, y: 140 },
  { id: 's3', x: RIGHT_X - 100, y: 320 },
  { id: 's4', x: RIGHT_X + 100, y: 320 },
].map((p, i) => ({
  ...p,
  r: 40,
  label: `S${i + 1}`,
  labelFont: 'mono' as const,
  accent: theme.colors.milvus,
  glow: false,
  delay: 25 + i * 14,
}));

const nodes: GraphNodeDef[] = [
  {
    id: 'pg',
    x: LEFT_X,
    y: 230,
    r: 84,
    label: 'PG',
    sublabel: 'um nó, mais máquina',
    labelFont: 'mono',
    labelColor: theme.colors.pg,
    accent: theme.colors.pg,
    delay: 0,
  },
  ...SHARDS,
];

const edges: GraphEdgeDef[] = [
  { from: 's1', to: 's2', dashed: true, strokeWidth: 1.5, delay: 60 },
  { from: 's1', to: 's3', dashed: true, strokeWidth: 1.5, delay: 66 },
  { from: 's2', to: 's4', dashed: true, strokeWidth: 1.5, delay: 72 },
  { from: 's3', to: 's4', dashed: true, strokeWidth: 1.5, delay: 78 },
];

export const ScaleGraph: React.FC = () => {
  const frame = useCurrentFrame();
  const arrowOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges}>
      {/* Setas de direção do crescimento */}
      <g opacity={arrowOpacity}>
        <text
          x={LEFT_X}
          y={92}
          textAnchor="middle"
          fontSize={42}
          fontWeight={800}
          fill={theme.colors.pg}
          fontFamily={GRAPH_FONT}
        >
          ↑
        </text>
        <text
          x={RIGHT_X + 218}
          y={238}
          textAnchor="middle"
          fontSize={42}
          fontWeight={800}
          fill={theme.colors.milvus}
          fontFamily={GRAPH_FONT}
        >
          →
        </text>
      </g>

      <g transform={`translate(${LEFT_X}, ${H - 60})`}>
        <DataChip
          text="vertical · milhões de vetores"
          color={theme.colors.pg}
          delay={55}
          fontSize={15}
          mono
        />
      </g>
      <g transform={`translate(${RIGHT_X}, ${H - 60})`}>
        <DataChip
          text="horizontal · bilhões de vetores"
          color={theme.colors.milvus}
          delay={85}
          fontSize={15}
          mono
        />
      </g>
    </AnimatedGraph>
  );
};
