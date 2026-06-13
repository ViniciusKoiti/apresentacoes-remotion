/**
 * Cópia exata do DistributedNodes original (pré-kit de grafos),
 * mantida apenas para comparação lado a lado. Remover após avaliação.
 */
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../../cap-database-choice/theme';

interface NodeConfig {
  x: number;
  y: number;
  label: string;
  data?: string;
  dataColor?: string;
}

interface Props {
  showData?: boolean;
  dataLabel?: string;
  dataDelay?: number;
}

const W = 860;
const H = 460;
const R = 44;

const nodes: NodeConfig[] = [
  { x: W / 2, y: 60, label: 'Nó A' },
  { x: 80, y: H - 60, label: 'Nó B' },
  { x: W - 80, y: H - 60, label: 'Nó C' },
];

const edges = [
  [0, 1],
  [0, 2],
  [1, 2],
];

export const DistributedNodesLegacy: React.FC<Props> = ({
  showData = false,
  dataLabel = 'pedido.status = "PAGO"',
  dataDelay = 30,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodeProgress = spring({
    fps,
    frame,
    config: { damping: 20, stiffness: 100 },
    durationInFrames: 30,
  });

  const lineProgress = interpolate(frame, [10, 40], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const dataOpacity = showData
    ? interpolate(Math.max(0, frame - dataDelay), [0, 20], [0, 1], {
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ overflow: 'visible' }}
    >
      {/* Connection lines */}
      {edges.map(([a, b]) => {
        const na = nodes[a];
        const nb = nodes[b];
        const dx = nb.x - na.x;
        const dy = nb.y - na.y;
        const ex = na.x + dx * lineProgress;
        const ey = na.y + dy * lineProgress;
        return (
          <g key={`${a}-${b}`}>
            <line
              x1={na.x}
              y1={na.y}
              x2={ex}
              y2={ey}
              stroke={showData ? theme.colors.lineActive : theme.colors.line}
              strokeWidth={showData ? 2.5 : 2}
              strokeLinecap="round"
              opacity={lineProgress}
            />
            {showData && lineProgress > 0.5 && (
              <circle
                cx={na.x + dx * 0.5}
                cy={na.y + dy * 0.5}
                r={5}
                fill={theme.colors.success}
                opacity={dataOpacity * 0.8}
              />
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i} transform={`translate(${n.x}, ${n.y})`}>
          <circle
            r={R * nodeProgress}
            fill={theme.colors.nodeBg}
            stroke={showData ? theme.colors.success : theme.colors.nodeBorder}
            strokeWidth={showData ? 2 : 1.5}
            opacity={nodeProgress}
          />
          <text
            y={4}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={20}
            fontWeight={700}
            fill={theme.colors.textPrimary}
            fontFamily={theme.font}
            opacity={nodeProgress}
          >
            {n.label}
          </text>

          {/* Data chip */}
          {showData && (
            <g opacity={dataOpacity} transform={`translate(0, ${R + 24})`}>
              <rect
                x={-120}
                y={-18}
                width={240}
                height={36}
                rx={8}
                fill={theme.colors.nodeBg}
                stroke={theme.colors.lineActive}
                strokeWidth={1.5}
              />
              <text
                y={1}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={18}
                fontWeight={600}
                fill={theme.colors.success}
                fontFamily={theme.font}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {dataLabel}
              </text>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
};
