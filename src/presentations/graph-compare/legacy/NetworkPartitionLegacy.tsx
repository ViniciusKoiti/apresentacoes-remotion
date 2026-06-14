/**
 * Cópia exata do NetworkPartition original (pré-kit de grafos),
 * mantida apenas para comparação lado a lado. Remover após avaliação.
 */
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../../cap-database-choice/theme';

const W = 860;
const H = 340;
const R = 44;

interface Props {
  breakDelay?: number;
}

export const NetworkPartitionLegacy: React.FC<Props> = ({
  breakDelay = 20,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodeProgress = spring({
    fps,
    frame,
    config: { damping: 20, stiffness: 100 },
    durationInFrames: 25,
  });

  const breakProgress = interpolate(
    Math.max(0, frame - breakDelay),
    [0, 25],
    [0, 1],
    { extrapolateRight: 'clamp' },
  );

  const shakeX =
    breakProgress > 0.5
      ? interpolate(frame % 8, [0, 2, 4, 6, 8], [-3, 3, -2, 2, 0]) *
        (1 - breakProgress)
      : 0;

  const leftX = 150;
  const rightX = W - 150;
  const centerY = H / 2;
  const midX = W / 2;

  const lineOpacity = interpolate(breakProgress, [0, 0.4, 1], [1, 1, 0], {
    extrapolateRight: 'clamp',
  });
  const redLineOpacity = interpolate(breakProgress, [0.3, 0.7], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const dataOpacity = interpolate(
    Math.max(0, frame - breakDelay - 10),
    [0, 20],
    [0, 1],
    { extrapolateRight: 'clamp' },
  );

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ overflow: 'visible' }}
    >
      {/* Intact left-to-mid line */}
      <line
        x1={leftX}
        y1={centerY}
        x2={midX - 40}
        y2={centerY}
        stroke={theme.colors.line}
        strokeWidth={2}
        opacity={lineOpacity}
      />

      {/* Intact right-to-mid line */}
      <line
        x1={midX + 40}
        y1={centerY}
        x2={rightX}
        y2={centerY}
        stroke={theme.colors.line}
        strokeWidth={2}
        opacity={lineOpacity}
      />

      {/* Broken line indicator */}
      {breakProgress > 0.3 && (
        <g opacity={redLineOpacity}>
          <line
            x1={midX - 36}
            y1={centerY - 20}
            x2={midX - 8}
            y2={centerY + 20}
            stroke={theme.colors.danger}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <line
            x1={midX + 8}
            y1={centerY - 20}
            x2={midX + 36}
            y2={centerY + 20}
            stroke={theme.colors.danger}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <text
            x={midX}
            y={centerY + 52}
            textAnchor="middle"
            fontSize={20}
            fontWeight={700}
            fill={theme.colors.danger}
            fontFamily={theme.font}
          >
            Partição
          </text>
        </g>
      )}

      {/* Left node */}
      <g
        transform={`translate(${leftX + shakeX}, ${centerY})`}
        opacity={nodeProgress}
      >
        <circle
          r={R}
          fill={theme.colors.nodeBg}
          stroke={theme.colors.success}
          strokeWidth={2}
        />
        <text
          y={4}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={19}
          fontWeight={700}
          fill={theme.colors.textPrimary}
          fontFamily={theme.font}
        >
          Nó A
        </text>

        {/* Data chip - PAGO */}
        <g opacity={dataOpacity} transform={`translate(0, ${R + 26})`}>
          <rect
            x={-90}
            y={-18}
            width={180}
            height={36}
            rx={8}
            fill={theme.colors.nodeBg}
            stroke={theme.colors.success}
            strokeWidth={1.5}
          />
          <text
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={17}
            fontWeight={700}
            fill={theme.colors.success}
            fontFamily={theme.font}
          >
            status = "PAGO"
          </text>
        </g>
      </g>

      {/* Right node */}
      <g
        transform={`translate(${rightX - shakeX * 0.5}, ${centerY})`}
        opacity={nodeProgress}
      >
        <circle
          r={R}
          fill={theme.colors.nodeBg}
          stroke={
            breakProgress > 0.5 ? theme.colors.danger : theme.colors.nodeBorder
          }
          strokeWidth={breakProgress > 0.5 ? 2 : 1.5}
        />
        <text
          y={4}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={19}
          fontWeight={700}
          fill={theme.colors.textPrimary}
          fontFamily={theme.font}
        >
          Nó B
        </text>

        {/* Data chip - CANCELADO */}
        <g opacity={dataOpacity} transform={`translate(0, ${R + 26})`}>
          <rect
            x={-112}
            y={-18}
            width={224}
            height={36}
            rx={8}
            fill={theme.colors.nodeBg}
            stroke={
              breakProgress > 0.5
                ? theme.colors.danger
                : theme.colors.nodeBorder
            }
            strokeWidth={1.5}
          />
          <text
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={17}
            fontWeight={700}
            fill={
              breakProgress > 0.5
                ? theme.colors.danger
                : theme.colors.textSecondary
            }
            fontFamily={theme.font}
          >
            status = "CANCELADO"
          </text>
        </g>
      </g>
    </svg>
  );
};
