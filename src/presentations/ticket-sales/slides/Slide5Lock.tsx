import { interpolate, useCurrentFrame } from 'remotion';
import { FiLock, FiClock } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
  AnimatedGraph,
  ringLayout,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;
const W = 760;
const H = 360;
const CX = W / 2;
const CY = H / 2;
const REQ_COUNT = 7;
const HERO_INDEX = 0;
const BREAK_AT = 22;
const LOCK_AT = 30; // assentado bem antes do frame de captura (~60)
const CONTENDERS = 10_000;

const ring = ringLayout(REQ_COUNT, { cx: CX, cy: CY, r: 132 });

/**
 * Slide 5 (estático) — Ideia 3: comprar 1 assento é uma SEÇÃO CRÍTICA.
 * `10.000 → 1` requisições disputam, mas só o herói crava o `Lock` (FiLock verde
 * sobre o assento) — âmbar→verde. Relógio `TTL = 5 min` ao lado. Badge `c5.badge`
 * (overselling/carrinho abandonado). Reuso do payoff visual da Scene5Lock.
 */
export const Slide5Lock: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const frame = useCurrentFrame();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  const lockOpacity = interpolate(frame, [LOCK_AT, LOCK_AT + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodes: GraphNodeDef[] = [
    { id: 'seat', x: CX, y: CY, r: 52, label: t.seatWord, accent: C.lock },
    ...ring.map((p, i): GraphNodeDef => {
      const isHero = i === HERO_INDEX;
      return {
        id: `r${i}`,
        ...p,
        r: isHero ? 30 : 22,
        accent: isHero ? C.hero : C.bot,
        glow: isHero,
        delay: 2 + i * 2,
      };
    }),
  ];

  const edges: GraphEdgeDef[] = ring.map((_, i): GraphEdgeDef => {
    const isHero = i === HERO_INDEX;
    return {
      from: `r${i}`,
      to: 'seat',
      color: isHero ? C.hero : 'rgba(167,139,250,0.4)',
      delay: 8 + i * 2,
      drawDuration: 12,
      packets: isHero
        ? { color: C.hero, count: 1, durationInFrames: 24, r: 6, delay: 18 }
        : undefined,
      breakAt: isHero ? undefined : BREAK_AT,
      breakColor: C.danger,
    };
  });

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.lock]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <CaptionText
          text={t.carousel.c5.title}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges}>
          <g opacity={lockOpacity}>
            <FiLock x={CX - 17} y={CY + 58} size={34} color={C.lock} />
          </g>
        </AnimatedGraph>

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <NeonText
            text={`${n(CONTENDERS)} → 1`}
            fontSize={80}
            color={C.hero}
            emphasisColor={C.lock}
            emphasisAt={LOCK_AT}
          />
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: theme.mono,
              fontSize: 26,
              fontWeight: 700,
              color: C.lock,
            }}
          >
            <FiClock /> TTL = 5 min
          </span>
        </div>

        <CodeBadge
          value={t.carousel.c5.sub}
          color={C.lock}
          fontSize={22}
          delay={LOCK_AT + 4}
        />

        <CaptionText
          text={t.carousel.c5.badge}
          size="body"
          delayIn={LOCK_AT + 8}
          fitWidth={980}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};
