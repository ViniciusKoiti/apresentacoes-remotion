import {
  SceneLayout,
  SceneBackground,
  NeonText,
  AnimatedGraph,
  ringLayout,
  SceneSlide,
} from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const W = 900;
const H = 540;
const CX = W / 2;
const CY = H / 2;
const REQ_COUNT = 9;
const HERO_INDEX = 0; // o ator-herói âmbar, identificável já no frame 0
const BREAK_AT = 30;

const ring = ringLayout(REQ_COUNT, { cx: CX, cy: CY, r: 215 });

/**
 * Hook invertido: o enxame de pedidos converge num único servidor que NÃO
 * aguenta. As arestas quebram (breakAt), o nó central treme (shakeAt) e o
 * "ERRO 503" acende em vermelho. O ator-herói (âmbar, com glow) já está
 * visível no meio do enxame no frame 0 — o scroll é decidido em 1–2s.
 */
export const Scene1Hook: React.FC = () => {
  const t = useStrings();

  const nodes: GraphNodeDef[] = [
    {
      id: 'server',
      x: CX,
      y: CY,
      r: 60,
      label: '503',
      labelFont: 'mono',
      accent: theme.colors.danger,
      shakeAt: BREAK_AT,
    },
    ...ring.map((p, i): GraphNodeDef => {
      const isHero = i === HERO_INDEX;
      return {
        id: `r${i}`,
        ...p,
        r: isHero ? 34 : 26,
        accent: isHero ? theme.colors.hero : theme.colors.bot,
        glow: isHero,
        delay: 2 + i * 2,
        chip: isHero
          ? {
              text: t.actor,
              color: theme.colors.hero,
              delay: 8,
              fontSize: 18,
            }
          : undefined,
        chipOffset: 18,
      };
    }),
  ];

  const edges: GraphEdgeDef[] = ring.map(
    (_, i): GraphEdgeDef => ({
      from: `r${i}`,
      to: 'server',
      color: i === HERO_INDEX ? theme.colors.hero : 'rgba(167,139,250,0.45)',
      delay: 6 + i * 2,
      drawDuration: 14,
      packets: {
        color: i === HERO_INDEX ? theme.colors.hero : theme.colors.bot,
        count: 1,
        durationInFrames: 26,
        r: 5,
        delay: 14 + i * 2,
      },
      breakAt: BREAK_AT,
      breakColor: theme.colors.danger,
    }),
  );

  return (
    <SceneSlide exitAt={50}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.danger]} />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges} />
          <NeonText
            text={t.hook503}
            fontSize={56}
            color={theme.colors.danger}
            delay={BREAK_AT}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
