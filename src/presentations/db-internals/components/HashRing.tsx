import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn, useStagger, CodeBadge } from '../../../lib';

interface Props {
  delay?: number;
  /** Renderiza maior para uso em cena solo. Default: false. */
  large?: boolean;
}

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const NODE_COLORS = ['#38bdf8', '#34d399', '#a78bfa', '#fbbf24', '#f87171'];
const NODE_LABELS = ['A', 'B', 'C', 'D', 'E'];

export const HashRing: React.FC<Props> = ({ delay = 0, large = false }) => {
  const frame = useCurrentFrame();
  const CX = large ? 170 : 120;
  const CY = large ? 170 : 120;
  const R = large ? 130 : 90;
  const svgSize = large ? 340 : 240;
  const nodeR = large ? 22 : 16;
  const nodeFontSize = large ? 16 : 13;

  const ringProgress = useSpringIn(delay, { damping: 18, stiffness: 80 });
  const nodeDelays = useStagger(5, 8, delay + 16);
  const keyArrowDelay = delay + 40;

  const nodeProgresses = nodeDelays.map((d) => {
    const f = Math.max(0, frame - d);
    return interpolate(f, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  });

  const keyProgress = interpolate(
    frame,
    [keyArrowDelay, keyArrowDelay + 20],
    [0, 1],
    { extrapolateRight: 'clamp' },
  );

  const labelOpacity = interpolate(frame, [delay + 60, delay + 75], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const tunable = interpolate(frame, [delay + 44, delay + 56], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 5 nodes evenly distributed on the ring
  const nodes = NODE_LABELS.map((label, i) => {
    const angle = (i / 5) * 2 * Math.PI - Math.PI / 2;
    return {
      x: CX + R * Math.cos(angle),
      y: CY + R * Math.sin(angle),
      label,
      color: NODE_COLORS[i],
    };
  });

  // Key arrow points to node C (index 2)
  const targetNode = nodes[2];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: 20,
        alignItems: 'flex-start',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <svg width={svgSize} height={svgSize} style={{ overflow: 'visible' }}>
          {/* Ring */}
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth={2}
            opacity={ringProgress}
            strokeDasharray={`${2 * Math.PI * R * ringProgress} ${2 * Math.PI * R}`}
          />

          {/* Nodes */}
          {nodes.map((node, i) => (
            <g key={node.label} opacity={nodeProgresses[i]}>
              <circle
                cx={node.x}
                cy={node.y}
                r={nodeR}
                fill="#1e2535"
                stroke={node.color}
                strokeWidth={2}
              />
              <text
                x={node.x}
                y={node.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={node.color}
                fontSize={nodeFontSize}
                fontWeight={700}
                fontFamily={FONT}
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Key arrow from center to target node */}
          <line
            x1={CX}
            y1={CY}
            x2={CX + (targetNode.x - CX) * keyProgress}
            y2={CY + (targetNode.y - CY) * keyProgress}
            stroke="#a78bfa"
            strokeWidth={2}
            opacity={keyProgress}
          />
          <circle
            cx={CX}
            cy={CY}
            r={5}
            fill="#a78bfa"
            opacity={keyProgress * 0.9}
          />
        </svg>

        <span
          style={{
            fontSize: 14,
            color: '#aab2c0',
            fontFamily: FONT,
            textAlign: 'center',
            maxWidth: 220,
            opacity: labelOpacity,
          }}
        >
          hashing consistente — sem resharding total
        </span>
      </div>

      {/* Tunable consistency badges */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          paddingTop: 20,
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: '#aab2c0',
            fontFamily: FONT,
            opacity: tunable,
          }}
        >
          tunable consistency
        </span>
        <CodeBadge value="W=1" color="#fbbf24" delay={delay + 48} />
        <CodeBadge value="R=1" color="#fbbf24" delay={delay + 56} />
        <CodeBadge value="QUORUM" color="#a78bfa" delay={delay + 64} />
      </div>
    </div>
  );
};
