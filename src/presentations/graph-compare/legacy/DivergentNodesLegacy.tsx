/**
 * Cópia exata do DivergentNodes original (pré-kit de grafos),
 * mantida apenas para comparação lado a lado. Remover após avaliação.
 */
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { databases } from '../../../lib';
import { theme } from '../../checkout-cap/theme';

const W = 920;
const H = 460;
const R = 46;
const BREAK_DELAY = 10;

const LEFT_X = 160;
const RIGHT_X = W - 160;
const TOP_Y = 150;
const BOTTOM_Y = 330;
const MID_X = W / 2;
const MID_Y = (TOP_Y + BOTTOM_Y) / 2;

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';
const CP_COLOR = '#38bdf8';
const AP_COLOR = '#fbbf24';
const BADGE_W = 170;

const CP_DBS = databases.filter((d) => ['postgresql', 'mysql'].includes(d.id));
const AP_DBS = databases.filter((d) => ['cassandra', 'mongodb'].includes(d.id));

export const DivergentNodesLegacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodeProgress = spring({
    fps,
    frame,
    config: { damping: 20, stiffness: 100 },
    durationInFrames: 25,
  });

  const breakProgress = interpolate(
    Math.max(0, frame - BREAK_DELAY),
    [0, 25],
    [0, 1],
    { extrapolateRight: 'clamp' },
  );

  // CP nodes shake when partition is active
  const shakeX =
    breakProgress > 0.5
      ? interpolate(frame % 8, [0, 2, 4, 6, 8], [-3, 3, -2, 2, 0]) *
        (1 - breakProgress)
      : 0;

  const lineOpacity = interpolate(breakProgress, [0, 0.4, 1], [1, 1, 0], {
    extrapolateRight: 'clamp',
  });
  const redLineOpacity = interpolate(breakProgress, [0.3, 0.7], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const cpBadgeOpacity = interpolate(Math.max(0, frame - 20), [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const apBadgeOpacity = interpolate(Math.max(0, frame - 28), [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ overflow: 'visible' }}
    >
      {/* ── Column header badges ──────────────────────────────────────── */}
      <g opacity={nodeProgress}>
        <rect
          x={LEFT_X - 26}
          y={18}
          width={52}
          height={24}
          rx={5}
          fill={`${CP_COLOR}18`}
          stroke={`${CP_COLOR}55`}
          strokeWidth={1.5}
        />
        <text
          x={LEFT_X}
          y={30}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={15}
          fontWeight={800}
          fill={CP_COLOR}
          fontFamily={MONO}
        >
          CP
        </text>

        <rect
          x={RIGHT_X - 26}
          y={18}
          width={52}
          height={24}
          rx={5}
          fill={`${AP_COLOR}18`}
          stroke={`${AP_COLOR}55`}
          strokeWidth={1.5}
        />
        <text
          x={RIGHT_X}
          y={30}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={15}
          fontWeight={800}
          fill={AP_COLOR}
          fontFamily={MONO}
        >
          AP
        </text>
      </g>

      {/* ── Horizontal connection lines ───────────────────────────────── */}
      <line
        x1={LEFT_X + R}
        y1={TOP_Y}
        x2={MID_X - 36}
        y2={TOP_Y}
        stroke={theme.colors.line}
        strokeWidth={2}
        opacity={lineOpacity}
      />
      <line
        x1={MID_X + 36}
        y1={TOP_Y}
        x2={RIGHT_X - R}
        y2={TOP_Y}
        stroke={theme.colors.line}
        strokeWidth={2}
        opacity={lineOpacity}
      />
      <line
        x1={LEFT_X + R}
        y1={BOTTOM_Y}
        x2={MID_X - 36}
        y2={BOTTOM_Y}
        stroke={theme.colors.line}
        strokeWidth={2}
        opacity={lineOpacity}
      />
      <line
        x1={MID_X + 36}
        y1={BOTTOM_Y}
        x2={RIGHT_X - R}
        y2={BOTTOM_Y}
        stroke={theme.colors.line}
        strokeWidth={2}
        opacity={lineOpacity}
      />

      {/* ── Vertical connectors within each column ────────────────────── */}
      <line
        x1={LEFT_X}
        y1={TOP_Y + R}
        x2={LEFT_X}
        y2={BOTTOM_Y - R}
        stroke={theme.colors.line}
        strokeWidth={1.5}
        strokeDasharray="4 4"
        opacity={lineOpacity * nodeProgress}
      />
      <line
        x1={RIGHT_X}
        y1={TOP_Y + R}
        x2={RIGHT_X}
        y2={BOTTOM_Y - R}
        stroke={theme.colors.line}
        strokeWidth={1.5}
        strokeDasharray="4 4"
        opacity={lineOpacity * nodeProgress}
      />

      {/* ── X break indicators ────────────────────────────────────────── */}
      {breakProgress > 0.3 && (
        <g opacity={redLineOpacity}>
          <line
            x1={MID_X - 28}
            y1={TOP_Y - 16}
            x2={MID_X - 6}
            y2={TOP_Y + 16}
            stroke={theme.colors.danger}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <line
            x1={MID_X + 6}
            y1={TOP_Y - 16}
            x2={MID_X + 28}
            y2={TOP_Y + 16}
            stroke={theme.colors.danger}
            strokeWidth={3}
            strokeLinecap="round"
          />

          <line
            x1={MID_X - 28}
            y1={BOTTOM_Y - 16}
            x2={MID_X - 6}
            y2={BOTTOM_Y + 16}
            stroke={theme.colors.danger}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <line
            x1={MID_X + 6}
            y1={BOTTOM_Y - 16}
            x2={MID_X + 28}
            y2={BOTTOM_Y + 16}
            stroke={theme.colors.danger}
            strokeWidth={3}
            strokeLinecap="round"
          />

          <text
            x={MID_X}
            y={MID_Y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={18}
            fontWeight={700}
            fill={theme.colors.danger}
            fontFamily={FONT}
          >
            Partição
          </text>
        </g>
      )}

      {/* ── CP nodes — PostgreSQL (top-left) ──────────────────────────── */}
      <g
        transform={`translate(${LEFT_X + shakeX}, ${TOP_Y})`}
        opacity={nodeProgress}
      >
        <circle
          r={R}
          fill={theme.colors.nodeBg}
          stroke={CP_COLOR}
          strokeWidth={2}
        />
        <text
          y={-7}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={14}
          fontWeight={800}
          fill={CP_DBS[0].color}
          fontFamily={MONO}
        >
          {CP_DBS[0].abbr}
        </text>
        <text
          y={11}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={13}
          fontWeight={600}
          fill={theme.colors.textPrimary}
          fontFamily={FONT}
        >
          {CP_DBS[0].label}
        </text>
        <g opacity={cpBadgeOpacity} transform={`translate(0, ${R + 24})`}>
          <rect
            x={-(BADGE_W / 2)}
            y={-14}
            width={BADGE_W}
            height={28}
            rx={7}
            fill={theme.colors.nodeBg}
            stroke={theme.colors.availability}
            strokeWidth={1.5}
          />
          <text
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={13}
            fontWeight={700}
            fill={theme.colors.availability}
            fontFamily={MONO}
          >
            aguardando sync...
          </text>
        </g>
      </g>

      {/* ── CP nodes — MySQL (bottom-left) ────────────────────────────── */}
      <g
        transform={`translate(${LEFT_X + shakeX}, ${BOTTOM_Y})`}
        opacity={nodeProgress}
      >
        <circle
          r={R}
          fill={theme.colors.nodeBg}
          stroke={CP_COLOR}
          strokeWidth={2}
        />
        <text
          y={-7}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={14}
          fontWeight={800}
          fill={CP_DBS[1].color}
          fontFamily={MONO}
        >
          {CP_DBS[1].abbr}
        </text>
        <text
          y={11}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={13}
          fontWeight={600}
          fill={theme.colors.textPrimary}
          fontFamily={FONT}
        >
          {CP_DBS[1].label}
        </text>
        <g opacity={cpBadgeOpacity} transform={`translate(0, ${R + 24})`}>
          <rect
            x={-(BADGE_W / 2)}
            y={-14}
            width={BADGE_W}
            height={28}
            rx={7}
            fill={theme.colors.nodeBg}
            stroke={theme.colors.availability}
            strokeWidth={1.5}
          />
          <text
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={13}
            fontWeight={700}
            fill={theme.colors.availability}
            fontFamily={MONO}
          >
            aguardando sync...
          </text>
        </g>
      </g>

      {/* ── AP nodes — Cassandra (top-right) ──────────────────────────── */}
      <g transform={`translate(${RIGHT_X}, ${TOP_Y})`} opacity={nodeProgress}>
        <circle
          r={R}
          fill={theme.colors.nodeBg}
          stroke={AP_COLOR}
          strokeWidth={2}
        />
        <text
          y={-7}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={14}
          fontWeight={800}
          fill={AP_DBS[0].color}
          fontFamily={MONO}
        >
          {AP_DBS[0].abbr}
        </text>
        <text
          y={11}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={13}
          fontWeight={600}
          fill={theme.colors.textPrimary}
          fontFamily={FONT}
        >
          {AP_DBS[0].label}
        </text>
        <g opacity={apBadgeOpacity} transform={`translate(0, ${R + 24})`}>
          <rect
            x={-(BADGE_W / 2)}
            y={-14}
            width={BADGE_W}
            height={28}
            rx={7}
            fill={theme.colors.nodeBg}
            stroke={theme.colors.success}
            strokeWidth={1.5}
          />
          <text
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={13}
            fontWeight={700}
            fill={theme.colors.success}
            fontFamily={MONO}
          >
            AUTORIZADO ✓
          </text>
        </g>
      </g>

      {/* ── AP nodes — MongoDB (bottom-right) ─────────────────────────── */}
      <g
        transform={`translate(${RIGHT_X}, ${BOTTOM_Y})`}
        opacity={nodeProgress}
      >
        <circle
          r={R}
          fill={theme.colors.nodeBg}
          stroke={AP_COLOR}
          strokeWidth={2}
        />
        <text
          y={-7}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={14}
          fontWeight={800}
          fill={AP_DBS[1].color}
          fontFamily={MONO}
        >
          {AP_DBS[1].abbr}
        </text>
        <text
          y={11}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={13}
          fontWeight={600}
          fill={theme.colors.textPrimary}
          fontFamily={FONT}
        >
          {AP_DBS[1].label}
        </text>
        <g opacity={apBadgeOpacity} transform={`translate(0, ${R + 24})`}>
          <rect
            x={-(BADGE_W / 2)}
            y={-14}
            width={BADGE_W}
            height={28}
            rx={7}
            fill={theme.colors.nodeBg}
            stroke={theme.colors.success}
            strokeWidth={1.5}
          />
          <text
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={13}
            fontWeight={700}
            fill={theme.colors.success}
            fontFamily={MONO}
          >
            AUTORIZADO ✓
          </text>
        </g>
      </g>
    </svg>
  );
};
