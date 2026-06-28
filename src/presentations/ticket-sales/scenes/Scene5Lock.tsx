import { interpolate, useCurrentFrame } from 'remotion';
import { FiLock } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
  AnimatedGraph,
  ringLayout,
  SceneSlide,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import type { GraphEdgeDef, GraphNodeDef } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const W = 880;
const H = 460;
const CX = W / 2;
const CY = H / 2;
const REQ_COUNT = 7;
const HERO_INDEX = 0;
const BREAK_AT = 40;
const LOCK_AT = 56;
const CONTENDERS = 10_000;

const ring = ringLayout(REQ_COUNT, { cx: CX, cy: CY, r: 178 });

/**
 * PAYOFF concentrado (diretriz 3): 10.000 requisições disputam UM assento, mas
 * só UM dono fica. Todos os pacotes batem no slot da cadeira (nó-banco); só o
 * herói âmbar crava o Lock — o assento acende verde — e os demais são repelidos
 * (arestas quebram). O número-herói gigante (NeonText) troca de âmbar p/ verde
 * no instante do lock.
 */
export const Scene5Lock: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const frame = useCurrentFrame();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  // Cadeado (ícone SVG, não emoji — emoji vira "tofu" no Chrome headless)
  // acende sobre o assento no instante do lock.
  const lockOpacity = interpolate(frame, [LOCK_AT, LOCK_AT + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodes: GraphNodeDef[] = [
    {
      id: 'seat',
      x: CX,
      y: CY,
      r: 60,
      label: t.seatWord,
      accent: theme.colors.lock,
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
      };
    }),
  ];

  const edges: GraphEdgeDef[] = ring.map((_, i): GraphEdgeDef => {
    const isHero = i === HERO_INDEX;
    return {
      from: `r${i}`,
      to: 'seat',
      color: isHero ? theme.colors.hero : 'rgba(167,139,250,0.4)',
      delay: 8 + i * 2,
      drawDuration: 14,
      packets: isHero
        ? {
            color: theme.colors.hero,
            count: 1,
            durationInFrames: 28,
            r: 6,
            delay: 24,
          }
        : undefined,
      breakAt: isHero ? undefined : BREAK_AT,
      breakColor: theme.colors.danger,
    };
  });

  return (
    <SceneSlide enter exitAt={132}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.lock]} />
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
          <AnimatedGraph width={W} height={H} nodes={nodes} edges={edges}>
            {/* Cadeado SVG sobre o assento (substitui o emoji 🔒). react-icons
                renderiza um <svg>; aninhado no svg do grafo com x/y/size. */}
            <g opacity={lockOpacity}>
              <FiLock
                x={CX - 19}
                y={CY + 66}
                size={38}
                color={theme.colors.lock}
              />
            </g>
          </AnimatedGraph>

          <NeonText
            text={`${n(CONTENDERS)} → 1`}
            fontSize={96}
            color={theme.colors.hero}
            emphasisColor={theme.colors.lock}
            emphasisAt={LOCK_AT}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginTop: 6,
            }}
          >
            <CaptionText
              text={`1 ${t.seatWord} · ${n(CONTENDERS)} ${t.reqWord} · 1 ${t.ownerWord}`}
              size="body"
              delayIn={LOCK_AT + 4}
              fitWidth={760}
              color={theme.colors.textSecondary}
            />
            <CodeBadge
              value="via Lock"
              color={theme.colors.lock}
              fontSize={20}
              delay={LOCK_AT + 8}
            />
          </div>
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
