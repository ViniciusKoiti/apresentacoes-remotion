import { interpolate, useCurrentFrame } from 'remotion';
import { theme } from '../theme';

const W = 560;
const H = 420;

interface Vertex {
  x: number;
  y: number;
  label: string;
  sublabel: string;
  color: string;
  delay: number;
}

const vertices: Vertex[] = [
  {
    x: W / 2,
    y: 20,
    label: 'C',
    sublabel: 'Consistência',
    color: theme.colors.consistency,
    delay: 0,
  },
  {
    x: 20,
    y: H - 20,
    label: 'A',
    sublabel: 'Disponibilidade',
    color: theme.colors.availability,
    delay: 12,
  },
  {
    x: W - 20,
    y: H - 20,
    label: 'P',
    sublabel: 'Partição',
    color: theme.colors.partition,
    delay: 24,
  },
];

export const CapTriangle: React.FC = () => {
  const frame = useCurrentFrame();

  const triangleOpacity = interpolate(frame, [0, 24], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const trianglePath = `M ${vertices[0].x} ${vertices[0].y} L ${vertices[1].x} ${vertices[1].y} L ${vertices[2].x} ${vertices[2].y} Z`;

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ overflow: 'visible' }}
    >
      {/* Triangle fill */}
      <path
        d={trianglePath}
        fill="rgba(255,255,255,0.03)"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth={1.5}
        opacity={triangleOpacity}
      />

      {/* Vertex nodes */}
      {vertices.map((v) => {
        const vOpacity = interpolate(
          Math.max(0, frame - v.delay),
          [0, 18],
          [0, 1],
          { extrapolateRight: 'clamp' },
        );

        return (
          <g key={v.label} opacity={vOpacity}>
            {/* Glow */}
            <circle cx={v.x} cy={v.y} r={36} fill={`${v.color}18`} />
            {/* Circle */}
            <circle
              cx={v.x}
              cy={v.y}
              r={26}
              fill={theme.colors.nodeBg}
              stroke={v.color}
              strokeWidth={2}
            />
            {/* Letter */}
            <text
              x={v.x}
              y={v.y + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={22}
              fontWeight={800}
              fill={v.color}
              fontFamily={theme.font}
            >
              {v.label}
            </text>
            {/* Sublabel */}
            <text
              x={v.x}
              y={v.y + (v.y < H / 2 ? -44 : 48)}
              textAnchor="middle"
              fontSize={18}
              fontWeight={600}
              fill={v.color}
              fontFamily={theme.font}
            >
              {v.sublabel}
            </text>
          </g>
        );
      })}

      {/* Center note */}
      <text
        x={W / 2}
        y={H / 2 + 20}
        textAnchor="middle"
        fontSize={19}
        fontWeight={500}
        fill={theme.colors.textSecondary}
        fontFamily={theme.font}
        opacity={interpolate(frame, [30, 50], [0, 1], {
          extrapolateRight: 'clamp',
        })}
      >
        Escolha 2 em momentos de falha
      </text>
    </svg>
  );
};
