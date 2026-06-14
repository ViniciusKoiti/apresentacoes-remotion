import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn, useStagger } from '../../../lib';

interface Props {
  delay?: number;
  highlight: 'read' | 'write';
  /** Renderiza maior para uso em cena solo. Default: false. */
  large?: boolean;
}

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';
const NODE_BG = '#1e2535';
const NODE_BORDER = 'rgba(255,255,255,0.15)';
const TEXT = '#f5f7fa';

interface NodeProps {
  x: number;
  y: number;
  width: number;
  height: number;
  keys: string;
  color: string;
  progress: number;
}

function TreeNode({ x, y, width, height, keys, color, progress }: NodeProps) {
  return (
    <g transform={`translate(${x}, ${y})`} style={{ opacity: progress }}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={8}
        fill={NODE_BG}
        stroke={color}
        strokeWidth={1.5}
      />
      <text
        x={0}
        y={0}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={TEXT}
        fontSize={16}
        fontFamily={MONO}
        fontWeight={600}
      >
        {keys}
      </text>
    </g>
  );
}

export const BTreeDiagram: React.FC<Props> = ({
  delay = 0,
  highlight,
  large = false,
}) => {
  const frame = useCurrentFrame();

  // Stagger delays for levels: root=delay, level2=delay+12, leaves=delay+24
  const rootProgress = useSpringIn(delay);
  const level2Delays = useStagger(3, 8, delay + 12);
  const leafDelays = useStagger(4, 8, delay + 24);

  const level2Progresses = level2Delays.map((d) => {
    const f = Math.max(0, frame - d);
    return interpolate(f, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  });
  const leafProgresses = leafDelays.map((d) => {
    const f = Math.max(0, frame - d);
    return interpolate(f, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  });

  // Search/insert line animation
  const lineStartFrame = delay + 40;
  const lineProgress = interpolate(
    frame,
    [lineStartFrame, lineStartFrame + 30],
    [0, 1],
    { extrapolateRight: 'clamp' },
  );

  // Node split animation for "write" mode
  const splitFrame = delay + 36;
  const splitProgress = interpolate(
    frame,
    [splitFrame, splitFrame + 20],
    [0, 1],
    { extrapolateRight: 'clamp' },
  );

  // Fixed coordinate system; SVG element scales via viewBox
  const VW = 420;
  const VH = 320;
  const renderW = large ? 650 : VW;
  const renderH = large ? 495 : VH;

  // Tree layout
  const rootY = 40;
  const level2Y = 130;
  const leafY = 230;

  const highlightColor = highlight === 'read' ? '#38bdf8' : '#fbbf24';
  const nodeColor = '#38bdf8';

  // Search path: root → right child of level2 → leaf
  const pathX1 = VW / 2;
  const pathY1 = rootY;
  const pathX2 = VW / 2 + 110;
  const pathY2 = level2Y;
  const pathX3 = VW / 2 + 150;
  const pathY3 = leafY;

  const lineY = interpolate(
    lineProgress,
    [0, 0.5, 1],
    [pathY1, pathY2, pathY3],
  );
  const lineX = interpolate(
    lineProgress,
    [0, 0.5, 1],
    [pathX1, pathX2, pathX3],
  );

  const labelText =
    highlight === 'read'
      ? 'O(log n) — leitura consistente'
      : 'insert in-place — rebalanceia';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <svg
        width={renderW}
        height={renderH}
        viewBox={`0 0 ${VW} ${VH}`}
        style={{ overflow: 'visible' }}
      >
        {/* Connector lines - level 1 to 2 */}
        <line
          x1={VW / 2}
          y1={rootY + 18}
          x2={VW / 2 - 110}
          y2={level2Y - 18}
          stroke={NODE_BORDER}
          strokeWidth={1.5}
          opacity={level2Progresses[0]}
        />
        <line
          x1={VW / 2}
          y1={rootY + 18}
          x2={VW / 2}
          y2={level2Y - 18}
          stroke={NODE_BORDER}
          strokeWidth={1.5}
          opacity={level2Progresses[1]}
        />
        <line
          x1={VW / 2}
          y1={rootY + 18}
          x2={VW / 2 + 110}
          y2={level2Y - 18}
          stroke={NODE_BORDER}
          strokeWidth={1.5}
          opacity={level2Progresses[2]}
        />

        {/* Connector lines - level 2 to leaves */}
        <line
          x1={VW / 2 - 110}
          y1={level2Y + 18}
          x2={VW / 2 - 150}
          y2={leafY - 18}
          stroke={NODE_BORDER}
          strokeWidth={1.5}
          opacity={leafProgresses[0]}
        />
        <line
          x1={VW / 2 - 110}
          y1={level2Y + 18}
          x2={VW / 2 - 50}
          y2={leafY - 18}
          stroke={NODE_BORDER}
          strokeWidth={1.5}
          opacity={leafProgresses[1]}
        />
        <line
          x1={VW / 2 + 110}
          y1={level2Y + 18}
          x2={VW / 2 + 50}
          y2={leafY - 18}
          stroke={NODE_BORDER}
          strokeWidth={1.5}
          opacity={leafProgresses[2]}
        />
        <line
          x1={VW / 2 + 110}
          y1={level2Y + 18}
          x2={VW / 2 + 150}
          y2={leafY - 18}
          stroke={NODE_BORDER}
          strokeWidth={1.5}
          opacity={leafProgresses[3]}
        />

        {/* Root */}
        <TreeNode
          x={VW / 2}
          y={rootY}
          width={100}
          height={36}
          keys="30 | 60"
          color={nodeColor}
          progress={rootProgress}
        />

        {/* Level 2 */}
        <TreeNode
          x={VW / 2 - 110}
          y={level2Y}
          width={88}
          height={34}
          keys="10,20"
          color={nodeColor}
          progress={level2Progresses[0]}
        />
        <TreeNode
          x={VW / 2}
          y={level2Y}
          width={88}
          height={34}
          keys="40,50"
          color={nodeColor}
          progress={level2Progresses[1]}
        />
        <TreeNode
          x={VW / 2 + 110}
          y={level2Y}
          width={88}
          height={34}
          keys="70,80"
          color={nodeColor}
          progress={level2Progresses[2]}
        />

        {/* Leaves */}
        <TreeNode
          x={VW / 2 - 150}
          y={leafY}
          width={80}
          height={32}
          keys="id=1"
          color={nodeColor}
          progress={leafProgresses[0]}
        />
        <TreeNode
          x={VW / 2 - 50}
          y={leafY}
          width={80}
          height={32}
          keys="id=3"
          color={nodeColor}
          progress={leafProgresses[1]}
        />

        {/* Write mode: split animation */}
        {highlight === 'write' ? (
          <>
            <TreeNode
              x={VW / 2 + 50 - interpolate(splitProgress, [0, 1], [0, 20])}
              y={leafY}
              width={80}
              height={32}
              keys="id=7"
              color="#fbbf24"
              progress={leafProgresses[2]}
            />
            <TreeNode
              x={VW / 2 + 150 + interpolate(splitProgress, [0, 1], [0, 20])}
              y={leafY}
              width={80}
              height={32}
              keys="id=9"
              color="#fbbf24"
              progress={leafProgresses[3] * splitProgress}
            />
          </>
        ) : (
          <>
            <TreeNode
              x={VW / 2 + 50}
              y={leafY}
              width={80}
              height={32}
              keys="id=7"
              color={nodeColor}
              progress={leafProgresses[2]}
            />
            <TreeNode
              x={VW / 2 + 150}
              y={leafY}
              width={80}
              height={32}
              keys="id=9"
              color={nodeColor}
              progress={leafProgresses[3]}
            />
          </>
        )}

        {/* Animated search/insert line */}
        <circle
          cx={lineX}
          cy={lineY}
          r={6}
          fill={highlightColor}
          opacity={lineProgress > 0 ? 0.9 : 0}
        />
        <line
          x1={pathX1}
          y1={pathY1}
          x2={lineX}
          y2={lineY}
          stroke={highlightColor}
          strokeWidth={2}
          strokeDasharray="4 3"
          opacity={lineProgress > 0 ? 0.7 : 0}
        />
      </svg>

      <span
        style={{
          fontSize: 18,
          color: '#aab2c0',
          fontFamily: FONT,
          opacity: interpolate(frame, [delay + 50, delay + 65], [0, 1], {
            extrapolateRight: 'clamp',
          }),
        }}
      >
        {labelText}
      </span>
    </div>
  );
};
