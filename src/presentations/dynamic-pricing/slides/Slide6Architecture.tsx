import {
  FiActivity,
  FiDatabase,
  FiServer,
  FiTag,
  FiLock,
  FiClock,
  FiDollarSign,
} from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  HeroToken,
  AnimatedGraph,
} from '../../../lib';
import type { GraphNodeDef, GraphEdgeDef } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

const W = 900;
const H = 540;
const NODE_X = 80;
// 5 estágios uniformemente espaçados (top 40 → 500, passo 115).
const STAGE_Y = [40, 155, 270, 385, 500];

const STAGE_ICONS = [
  <FiActivity />,
  <FiDatabase />,
  <FiServer />,
  <FiTag />,
  <FiLock />,
];
const STAGE_ACCENTS = [C.supply, C.indigo, C.indigo, C.hero, C.peak];

/**
 * Slide 6 (estático) — o CORAÇÃO (ângulo de engenharia, salvável pro dev): a
 * ARQUITETURA do motor, ponta a ponta. Pipeline de 5 estágios desenhado com
 * `<AnimatedGraph>` (nós vertical + arestas glow + packets de luz fluindo).
 * Cada nó recebe seu rótulo i18n (`c6.steps[]`) como overlay alinhado ao y. O
 * ator (token âmbar) é carimbado VERDE e travado no nó de checkout (relógio TTL)
 * — gancho com o TicketSalesVideo. Note `c6.note` (lock+TTL) em destaque.
 */
export const Slide6Architecture: React.FC = () => {
  const t = useStrings();
  const steps = t.carousel.c6.steps;

  const nodes: GraphNodeDef[] = STAGE_Y.map((y, i) => ({
    id: `s${i}`,
    x: NODE_X,
    y,
    r: 28,
    label: `${i + 1}`,
    labelFont: 'mono',
    labelColor: STAGE_ACCENTS[i],
    accent: STAGE_ACCENTS[i],
    fill: C.card,
    glow: true,
  }));

  const edges: GraphEdgeDef[] = STAGE_Y.slice(0, -1).map((_, i) => ({
    from: `s${i}`,
    to: `s${i + 1}`,
    color: STAGE_ACCENTS[i + 1],
    glow: true,
    packets: { count: 2, durationInFrames: 52, color: STAGE_ACCENTS[i + 1] },
  }));

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.indigo]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 26,
        }}
      >
        <CaptionText
          text={t.carousel.c6.title}
          size="title"
          delayIn={2}
          color={C.textPrimary}
        />

        {/* Diagrama: grafo (backbone neon) + overlay de rótulos alinhado ao y */}
        <div style={{ position: 'relative', width: W, height: H }}>
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <AnimatedGraph
              width={W}
              height={H}
              nodes={nodes}
              edges={edges}
              delay={4}
              nodeStagger={6}
              colors={{
                nodeBg: C.card,
                textPrimary: C.textPrimary,
                textSecondary: C.textSecondary,
                success: C.peak,
                danger: C.demand,
              }}
            />
          </div>

          {/* Rótulos dos estágios, alinhados ao y de cada nó */}
          {steps.map((step, i) => {
            const isCheckout = i === steps.length - 1;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: NODE_X + 54,
                  top: STAGE_Y[i] - 26,
                  height: 52,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  zIndex: 1,
                }}
              >
                <span
                  style={{
                    fontSize: 30,
                    color: STAGE_ACCENTS[i],
                    display: 'flex',
                    filter: `drop-shadow(0 0 8px ${STAGE_ACCENTS[i]}88)`,
                  }}
                >
                  {STAGE_ICONS[i]}
                </span>
                <span
                  style={{
                    fontFamily: theme.font,
                    fontSize: 26,
                    fontWeight: 600,
                    color: isCheckout ? C.peak : C.textPrimary,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step}
                </span>
                {isCheckout && (
                  <>
                    <HeroToken
                      size={48}
                      glyph={<FiDollarSign />}
                      state="lock"
                      delay={30}
                    />
                    <span
                      style={{ fontSize: 28, color: C.peak, display: 'flex' }}
                    >
                      <FiClock />
                    </span>
                  </>
                )}
              </div>
            );
          })}
        </div>

        <CodeBadge
          value={t.carousel.c6.note}
          color={C.peak}
          fontSize={22}
          delay={36}
        />
      </div>
    </SceneLayout>
  );
};
