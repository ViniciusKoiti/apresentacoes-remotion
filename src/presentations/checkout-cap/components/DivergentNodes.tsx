import { interpolate, useCurrentFrame } from 'remotion';
import {
  AnimatedGraph,
  columnsLayout,
  databases,
  useSpringIn,
  GRAPH_FONT,
  GRAPH_MONO,
} from '../../../lib';
import type { GraphChipDef, GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { theme } from '../theme';

const W = 920;
const H = 460;
const BREAK_DELAY = 10;

const TOP_Y = 150;
const BOTTOM_Y = 330;
const MID_X = W / 2;
const MID_Y = (TOP_Y + BOTTOM_Y) / 2;

const CP_COLOR = '#38bdf8';
const AP_COLOR = '#fbbf24';

const CP_DBS = databases.filter((d) => ['postgresql', 'mysql'].includes(d.id));
const AP_DBS = databases.filter((d) => ['cassandra', 'mongodb'].includes(d.id));

const { left, right } = columnsLayout({
  leftCount: 2,
  rightCount: 2,
  leftX: 160,
  rightX: W - 160,
  topY: TOP_Y,
  bottomY: BOTTOM_Y,
});

const cpChip: GraphChipDef = {
  text: 'aguardando sync...',
  color: theme.colors.availability,
  delay: 20,
  width: 170,
  fontSize: 13,
  mono: true,
};

const apChip: GraphChipDef = {
  text: 'AUTORIZADO ✓',
  color: theme.colors.success,
  delay: 28,
  width: 170,
  fontSize: 13,
  mono: true,
};

const nodes: GraphNodeDef[] = [
  ...CP_DBS.map(
    (db, i): GraphNodeDef => ({
      id: `cp${i}`,
      ...left[i],
      r: 46,
      label: db.abbr,
      sublabel: db.label,
      labelColor: db.color,
      labelFont: 'mono',
      accent: CP_COLOR,
      shakeAt: BREAK_DELAY,
      chip: cpChip,
    }),
  ),
  ...AP_DBS.map(
    (db, i): GraphNodeDef => ({
      id: `ap${i}`,
      ...right[i],
      r: 46,
      label: db.abbr,
      sublabel: db.label,
      labelColor: db.color,
      labelFont: 'mono',
      accent: AP_COLOR,
      chip: apChip,
    }),
  ),
];

const edges: GraphEdgeDef[] = [
  { from: 'cp0', to: 'ap0', breakAt: BREAK_DELAY },
  { from: 'cp1', to: 'ap1', breakAt: BREAK_DELAY },
  {
    from: 'cp0',
    to: 'cp1',
    dashed: true,
    strokeWidth: 1.5,
    breakAt: BREAK_DELAY,
    breakMark: false,
  },
  {
    from: 'ap0',
    to: 'ap1',
    dashed: true,
    strokeWidth: 1.5,
    breakAt: BREAK_DELAY,
    breakMark: false,
  },
];

function HeaderBadge({
  x,
  color,
  label,
}: {
  x: number;
  color: string;
  label: string;
}) {
  return (
    <>
      <rect
        x={x - 26}
        y={18}
        width={52}
        height={24}
        rx={5}
        fill={`${color}18`}
        stroke={`${color}55`}
        strokeWidth={1.5}
      />
      <text
        x={x}
        y={30}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={15}
        fontWeight={800}
        fill={color}
        fontFamily={GRAPH_MONO}
      >
        {label}
      </text>
    </>
  );
}

export const DivergentNodes: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = useSpringIn(0, { damping: 20, stiffness: 100 });

  const breakProgress = interpolate(
    Math.max(0, frame - BREAK_DELAY),
    [0, 25],
    [0, 1],
    { extrapolateRight: 'clamp' },
  );
  const partitionLabelOpacity = interpolate(breakProgress, [0.3, 0.7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AnimatedGraph
      width={W}
      height={H}
      nodes={nodes}
      edges={edges}
      edgeDelay={0}
    >
      <g opacity={entrance}>
        <HeaderBadge x={left[0].x} color={CP_COLOR} label="CP" />
        <HeaderBadge x={right[0].x} color={AP_COLOR} label="AP" />
      </g>

      <text
        x={MID_X}
        y={MID_Y}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={18}
        fontWeight={700}
        fill={theme.colors.danger}
        fontFamily={GRAPH_FONT}
        opacity={partitionLabelOpacity}
      >
        Partição
      </text>
    </AnimatedGraph>
  );
};
