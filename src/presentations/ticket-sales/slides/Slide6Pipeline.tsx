import {
  FiInbox,
  FiSliders,
  FiShuffle,
  FiLock,
  FiCheckSquare,
} from 'react-icons/fi';
import { PiQrCodeFill, PiTicketFill } from 'react-icons/pi';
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
const H = 580;
const NODE_X = 80;
// 6 estágios uniformemente espaçados (top 40 → 540, passo 100).
const STAGE_Y = [40, 140, 240, 340, 440, 540];

const STAGE_ICONS = [
  <FiInbox />,
  <FiSliders />,
  <FiShuffle />,
  <FiLock />,
  <FiCheckSquare />,
  <PiQrCodeFill />,
];
const STAGE_ACCENTS = [C.queue, C.queue, C.bot, C.hero, C.lock, C.lock];
const PAY_INDEX = 4; // nó do pagamento idempotente (destaque)

/**
 * Slide 6 (estático) — o CORAÇÃO (build sheet salvável pro dev): o caminho de 1
 * compra, ponta a ponta. Pipeline de 6 estágios com `<AnimatedGraph>` (nós
 * vertical + arestas glow + packets). O ator (token âmbar) é carimbado VERDE no
 * nó de PAGAMENTO IDEMPOTENTE (destaque) e sai como `QR`. Note `c6.note`
 * (idempotência: retry não cobra/reserva 2×) — gancho de lock+TTL com o vídeo.
 */
export const Slide6Pipeline: React.FC = () => {
  const t = useStrings();
  const steps = t.carousel.c6.steps;

  const nodes: GraphNodeDef[] = STAGE_Y.map((y, i) => ({
    id: `s${i}`,
    x: NODE_X,
    y,
    r: i === PAY_INDEX ? 30 : 26,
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
      <SceneBackground variant="grid" accents={[C.lock]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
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
              nodeStagger={5}
              colors={{
                nodeBg: C.card,
                textPrimary: C.textPrimary,
                textSecondary: C.textSecondary,
                success: C.lock,
                danger: C.danger,
              }}
            />
          </div>

          {steps.map((step, i) => {
            const isPay = i === PAY_INDEX;
            const isQR = i === steps.length - 1;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: NODE_X + 52,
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
                    fontWeight: isPay ? 800 : 600,
                    color: isPay || isQR ? C.lock : C.textPrimary,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {step}
                </span>
                {isPay && (
                  <HeroToken
                    size={44}
                    glyph={<PiTicketFill />}
                    state="lock"
                    delay={28}
                  />
                )}
              </div>
            );
          })}
        </div>

        <CodeBadge
          value={t.carousel.c6.note}
          color={C.lock}
          fontSize={22}
          delay={34}
        />
      </div>
    </SceneLayout>
  );
};
