import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
  AnimatedGraph,
  ringLayout,
} from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;
const W = 820;
const H = 440;
const CX = W / 2;
const CY = H / 2;
const REQ_COUNT = 9;
const HERO_INDEX = 0;
const BREAK_AT = 30;

const ring = ringLayout(REQ_COUNT, { cx: CX, cy: CY, r: 168 });

/**
 * Slide 1 (estático) — HOOK / dor técnica. O enxame de pedidos (roxo) converge
 * num único servidor que NÃO aguenta: arestas quebram, o nó central treme e o
 * `503` acende vermelho. O ator-herói (token âmbar) já está prensado no meio. A
 * pergunta de engenharia (`c1.question`) reenquadra: como o sistema não cai?
 */
export const Slide1Hook: React.FC = () => {
  const t = useStrings();

  const nodes: GraphNodeDef[] = [
    {
      id: 'server',
      x: CX,
      y: CY,
      r: 58,
      label: '503',
      labelFont: 'mono',
      accent: C.danger,
      shakeAt: BREAK_AT,
    },
    ...ring.map((p, i): GraphNodeDef => {
      const isHero = i === HERO_INDEX;
      return {
        id: `r${i}`,
        ...p,
        r: isHero ? 32 : 24,
        accent: isHero ? C.hero : C.bot,
        glow: isHero,
        delay: 2 + i * 2,
        chip: isHero
          ? { text: t.actor, color: C.hero, delay: 8, fontSize: 18 }
          : undefined,
        chipOffset: 16,
      };
    }),
  ];

  const edges: GraphEdgeDef[] = ring.map(
    (_, i): GraphEdgeDef => ({
      from: `r${i}`,
      to: 'server',
      color: i === HERO_INDEX ? C.hero : 'rgba(167,139,250,0.45)',
      delay: 6 + i * 2,
      drawDuration: 14,
      packets: {
        color: i === HERO_INDEX ? C.hero : C.bot,
        count: 1,
        durationInFrames: 26,
        r: 5,
        delay: 14 + i * 2,
      },
      breakAt: BREAK_AT,
      breakColor: C.danger,
    }),
  );

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.danger]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges} />
        <NeonText
          text={t.hook503}
          fontSize={56}
          color={C.danger}
          delay={BREAK_AT}
        />
        <CaptionText
          text={t.carousel.c1.question}
          size="title"
          delayIn={BREAK_AT + 6}
          fitWidth={960}
          color={C.textPrimary}
        />
      </div>
    </SceneLayout>
  );
};
