import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  FocusGroup,
  Focusable,
  neonBox,
  useStagger,
  SceneSlide,
  HeroToken,
} from '../../../lib';
import { useCurrentFrame, interpolate } from 'remotion';
import { FiShield } from 'react-icons/fi';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const CHAOS_COUNT = 24;

/** Enxame caótico de pacotes (bots + gente) batendo na borda — fica esmaecido. */
const ChaosCluster: React.FC = () => {
  const delays = useStagger(CHAOS_COUNT, 1.2, 0);
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        width: 200,
        gap: 12,
        justifyContent: 'center',
      }}
    >
      {delays.map((d, i) => {
        const o = interpolate(frame, [d, d + 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              background: theme.colors.bot,
              opacity: o * 0.85,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * A solução começa: um ESCUDO na borda (Fila Virtual / Waiting Room) intercepta
 * o caos antes que ele afunde o servidor. O foco dirigido (FocusGroup) acende a
 * caixa da fila e depois o ator-herói recebendo seu token de posição; o enxame
 * caótico fica esmaecido. Entra em corte seco (a virada problema→solução).
 */
export const Scene3Queue: React.FC = () => {
  const t = useStrings();

  return (
    <SceneSlide exitAt={102}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.queue]} />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 44,
          }}
        >
          <CaptionText
            text={t.edgeShield}
            size="title"
            delayIn={6}
            fitWidth={940}
          />

          <FocusGroup
            accent={theme.colors.queue}
            schedule={[
              { id: 'shield', from: 24, to: 72 },
              { id: 'hero', from: 72, to: 120 },
            ]}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 40,
              }}
            >
              <Focusable id="chaos">
                <ChaosCluster />
              </Focusable>

              <span style={{ fontSize: 40, color: theme.colors.textSecondary }}>
                →
              </span>

              {/* O escudo na borda — painel cyan da Fila Virtual. */}
              <Focusable id="shield" radius={18}>
                <div
                  style={{
                    width: 240,
                    height: 300,
                    borderRadius: 18,
                    background: theme.colors.card,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 18,
                    ...neonBox(theme.colors.queue, 0.8),
                  }}
                >
                  <span
                    style={{
                      fontSize: 64,
                      display: 'inline-flex',
                      color: theme.colors.queue,
                    }}
                  >
                    <FiShield />
                  </span>
                  <span
                    style={{
                      fontSize: 26,
                      fontWeight: 700,
                      color: theme.colors.queue,
                      fontFamily: theme.font,
                    }}
                  >
                    {t.queueName}
                  </span>
                </div>
              </Focusable>

              <span style={{ fontSize: 40, color: theme.colors.textSecondary }}>
                →
              </span>

              {/* O herói atravessa o escudo e recebe seu token de posição. */}
              <Focusable id="hero" radius={18}>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 18,
                    padding: 20,
                  }}
                >
                  <HeroToken size={64} delay={72} />
                  <CodeBadge
                    value="token #04812"
                    color={theme.colors.hero}
                    fontSize={20}
                    delay={84}
                  />
                </div>
              </Focusable>
            </div>
          </FocusGroup>
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
