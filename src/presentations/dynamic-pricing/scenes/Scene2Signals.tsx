import { interpolate, useCurrentFrame } from 'remotion';
import { FiUsers, FiPackage, FiZap, FiDollarSign } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  HeroToken,
  FocusGroup,
  Focusable,
  neonBox,
  SceneSlide,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const SEATS = 78_838;
const BOX_W = 940;
const BOX_H = 540;
const ENGINE = { x: 690, y: 270, w: 250, h: 250 };

/**
 * "Não é aleatório." Três SINAIS (fila↑ · estoque↓ · ritmo↑) alimentam o motor
 * de preço — revelados UM por vez (FocusGroup: acende o sinal explicado,
 * esmaece o resto). Pacotes de luz correm dos sinais para o motor, que cospe o
 * ator (o token-preço âmbar).
 *
 * Decisão de implementação: aqui o foco dirigido (FocusGroup/Focusable, sobre
 * cards-DOM) carrega a cena, em vez do <AnimatedGraph> — o Focusable precisa de
 * filhos no DOM para contornar/esmaecer, e a textura longa dos rótulos ("ritmo
 * de venda ↑") cabe melhor num card que dentro de um nó circular. Os "packets
 * glow nas arestas" viram o <PacketFlow> custom abaixo (mesma leitura visual).
 */

interface Pt {
  x: number;
  y: number;
}

/** Linha tênue + pacotes de luz correndo de um sinal para o motor. */
const PacketFlow: React.FC<{
  from: Pt;
  to: Pt;
  color: string;
  startFrame: number;
}> = ({ from, to, color, startFrame }) => {
  const frame = useCurrentFrame();
  const appear = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (appear <= 0) return null;

  const period = 38;
  const dots = [0, 1, 2];

  return (
    <g opacity={appear}>
      <line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke={color}
        strokeWidth={2}
        strokeDasharray="4 7"
        opacity={0.35}
      />
      {dots.map((i) => {
        const local = frame - startFrame + (i * period) / dots.length;
        const p = (local % period) / period;
        const x = from.x + (to.x - from.x) * p;
        const y = from.y + (to.y - from.y) * p;
        const fade = Math.sin(p * Math.PI); // some nas pontas
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={6}
            fill={color}
            opacity={fade}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        );
      })}
    </g>
  );
};

export const Scene2Signals: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  const signals = [
    {
      id: 'queue',
      icon: <FiUsers />,
      label: t.s2.sigQueue,
      badge: undefined as string | undefined,
      color: theme.colors.demand,
      y: 90,
      from: 24,
    },
    {
      id: 'stock',
      icon: <FiPackage />,
      label: t.s2.sigStock,
      badge: `${n(SEATS)} ${t.terms.seats}`,
      color: theme.colors.supply,
      y: 270,
      from: 60,
    },
    {
      id: 'pace',
      icon: <FiZap />,
      label: t.s2.sigPace,
      badge: undefined as string | undefined,
      color: theme.colors.indigo,
      y: 450,
      from: 96,
    },
  ];

  const cardW = 300;
  const cardH = 120;
  const cardLeftAnchor = cardW; // ponto de saída do pacote (borda direita do card)

  return (
    <SceneSlide enter exitAt={132}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.hero]} />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <CaptionText text={t.s2.title} size="title" delayIn={4} />

          <FocusGroup
            accent={theme.colors.hero}
            schedule={[
              { id: 'queue', from: 18, to: 64 },
              { id: 'stock', from: 60, to: 106 },
              { id: 'pace', from: 102, to: 148 },
              { id: 'engine', from: 130, to: 150 },
            ]}
          >
            <div
              style={{
                position: 'relative',
                width: BOX_W,
                height: BOX_H,
              }}
            >
              {/* Camada de pacotes (atrás dos cards) */}
              <svg
                width={BOX_W}
                height={BOX_H}
                style={{ position: 'absolute', inset: 0, zIndex: 0 }}
              >
                {signals.map((s) => (
                  <PacketFlow
                    key={s.id}
                    from={{ x: cardLeftAnchor, y: s.y + cardH / 2 }}
                    to={{ x: ENGINE.x + 8, y: ENGINE.y + ENGINE.h / 2 }}
                    color={s.color}
                    startFrame={s.from}
                  />
                ))}
              </svg>

              {/* Cards dos sinais */}
              {signals.map((s) => (
                <div
                  key={s.id}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: s.y,
                    width: cardW,
                    height: cardH,
                    zIndex: 1,
                  }}
                >
                  <Focusable id={s.id} radius={18}>
                    <div
                      style={{
                        width: '100%',
                        height: cardH,
                        borderRadius: 18,
                        background: theme.colors.card,
                        border: `1px solid ${theme.colors.cardBorder}`,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        gap: 8,
                        padding: '0 26px',
                        boxSizing: 'border-box',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 30,
                          fontWeight: 700,
                          color: s.color,
                          fontFamily: theme.font,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 34,
                            display: 'inline-flex',
                            alignItems: 'center',
                          }}
                        >
                          {s.icon}
                        </span>
                        {s.label}
                      </span>
                      {s.badge && (
                        <CodeBadge
                          value={s.badge}
                          color={s.color}
                          fontSize={20}
                          delay={s.from}
                        />
                      )}
                    </div>
                  </Focusable>
                </div>
              ))}

              {/* Motor de preço — cospe o ator (token-preço âmbar) */}
              <div
                style={{
                  position: 'absolute',
                  left: ENGINE.x,
                  top: ENGINE.y,
                  width: ENGINE.w,
                  height: ENGINE.h,
                  zIndex: 1,
                }}
              >
                <Focusable id="engine" radius={22}>
                  <div
                    style={{
                      width: ENGINE.w,
                      height: ENGINE.h,
                      borderRadius: 22,
                      background: theme.colors.card,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 18,
                      ...neonBox(theme.colors.hero, 0.8),
                    }}
                  >
                    <HeroToken size={84} glyph={<FiDollarSign />} delay={20} />
                    <span
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: theme.colors.hero,
                        fontFamily: theme.font,
                        textAlign: 'center',
                      }}
                    >
                      {t.terms.engine}
                    </span>
                  </div>
                </Focusable>
              </div>
            </div>
          </FocusGroup>
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
