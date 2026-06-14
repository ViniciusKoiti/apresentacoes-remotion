/**
 * A diferença arquitetural em um olhar: à esquerda, pgvector é UMA caixa —
 * extensão dentro do Postgres que o app já usa; à direita, Milvus é um
 * cluster com papéis separados (proxy, query, data, index). Pacotes
 * mostram o tráfego fluindo nos dois lados.
 */
import { AnimatedGraph, DataChip, GRAPH_MONO, useSpringIn } from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { theme } from '../theme';

const W = 920;
const H = 600;
const LEFT_X = 230;
const RIGHT_X = 690;

const nodes: GraphNodeDef[] = [
  // ── pgvector: app → um único Postgres ─────────────────────────────
  {
    id: 'app-pg',
    x: LEFT_X,
    y: 130,
    r: 32,
    label: 'app',
    glow: false,
    delay: 0,
  },
  {
    id: 'pg',
    x: LEFT_X,
    y: 360,
    r: 66,
    label: 'PG',
    sublabel: 'PostgreSQL',
    labelFont: 'mono',
    labelColor: theme.colors.pg,
    accent: theme.colors.pg,
    delay: 8,
    chip: {
      text: 'tabelas + vetores juntos',
      color: theme.colors.pg,
      delay: 45,
      fontSize: 14,
      mono: true,
    },
  },

  // ── Milvus: cluster com papéis separados ──────────────────────────
  {
    id: 'app-mv',
    x: RIGHT_X,
    y: 90,
    r: 28,
    label: 'app',
    glow: false,
    delay: 0,
  },
  {
    id: 'proxy',
    x: RIGHT_X,
    y: 230,
    r: 40,
    label: 'proxy',
    accent: theme.colors.milvus,
    delay: 12,
  },
  {
    id: 'query1',
    x: RIGHT_X - 130,
    y: 370,
    r: 38,
    label: 'query',
    accent: theme.colors.milvus,
    glow: false,
    delay: 20,
  },
  {
    id: 'query2',
    x: RIGHT_X + 130,
    y: 370,
    r: 38,
    label: 'query',
    accent: theme.colors.milvus,
    glow: false,
    delay: 26,
  },
  {
    id: 'data',
    x: RIGHT_X - 130,
    y: 510,
    r: 38,
    label: 'data',
    accent: theme.colors.milvus,
    glow: false,
    delay: 32,
  },
  {
    id: 'index',
    x: RIGHT_X + 130,
    y: 510,
    r: 38,
    label: 'index',
    accent: theme.colors.milvus,
    glow: false,
    delay: 38,
  },
];

const edges: GraphEdgeDef[] = [
  {
    from: 'app-pg',
    to: 'pg',
    color: 'rgba(56,189,248,0.45)',
    strokeWidth: 2.5,
    delay: 15,
    drawDuration: 18,
    packets: {
      color: theme.colors.pg,
      count: 2,
      durationInFrames: 50,
      delay: 40,
    },
  },
  {
    from: 'app-mv',
    to: 'proxy',
    color: 'rgba(167,139,250,0.45)',
    strokeWidth: 2.5,
    delay: 15,
    drawDuration: 18,
    packets: {
      color: theme.colors.milvus,
      count: 2,
      durationInFrames: 45,
      delay: 40,
    },
  },
  { from: 'proxy', to: 'query1', delay: 30, drawDuration: 14 },
  { from: 'proxy', to: 'query2', delay: 36, drawDuration: 14 },
  { from: 'query1', to: 'data', delay: 42, drawDuration: 14 },
  { from: 'query2', to: 'index', delay: 48, drawDuration: 14 },
  { from: 'data', to: 'index', dashed: true, strokeWidth: 1.5, delay: 54 },
];

const HeaderBadge: React.FC<{ x: number; color: string; label: string }> = ({
  x,
  color,
  label,
}) => (
  <>
    <rect
      x={x - 70}
      y={4}
      width={140}
      height={30}
      rx={6}
      fill={`${color}18`}
      stroke={`${color}55`}
      strokeWidth={1.5}
    />
    <text
      x={x}
      y={19}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={17}
      fontWeight={800}
      fill={color}
      fontFamily={GRAPH_MONO}
    >
      {label}
    </text>
  </>
);

export const ArchitectureGraph: React.FC = () => {
  const entrance = useSpringIn(0, { damping: 20, stiffness: 100 });

  return (
    <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges}>
      <g opacity={entrance}>
        <HeaderBadge x={LEFT_X} color={theme.colors.pg} label="pgvector" />
        <HeaderBadge x={RIGHT_X} color={theme.colors.milvus} label="Milvus" />
      </g>
      <g transform={`translate(${RIGHT_X}, ${H - 16})`}>
        <DataChip
          text="cluster distribuído"
          color={theme.colors.milvus}
          delay={70}
          fontSize={14}
          mono
        />
      </g>
    </AnimatedGraph>
  );
};
