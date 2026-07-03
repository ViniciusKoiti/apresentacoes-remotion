import { useCurrentFrame, interpolate, Easing, AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  useStagger,
  CameraRig,
} from '../../../lib';
import { SiOpenai } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.scene2;

/**
 * Input = 1 passe paralelo. Os tokens da pergunta entram TODOS JUNTOS numa
 * única seta (em paralelo) — sensação de barato/rápido. O logo OpenAI/ChatGPT
 * marca a fonte da pergunta (recorrência dos logos protagonistas).
 */
export const Scene2Input: React.FC = () => {
  const frame = useCurrentFrame();
  const tokens = t.tokens;
  const delays = useStagger(tokens.length, 1, 18); // quase simultâneos = paralelo

  // A "seta única" que avança em um passe só.
  const sweep = interpolate(frame, [30, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[theme.colors.input]} />

      {/* Câmera: push-in sutil por cena (fundo fora do rig = parallax). */}
      <CameraRig zoom={0.1} rampFrames={165} driftX={16} driftY={10}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '72px 64px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 50,
            }}
          >
            <CaptionText
              text={t.title}
              sub={t.sub}
              size="title"
              color={theme.colors.input}
              delayIn={4}
            />

            {/* Os tokens da pergunta, entrando praticamente juntos (paralelo). */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                flexWrap: 'wrap',
                justifyContent: 'center',
                maxWidth: 880,
              }}
            >
              {tokens.map((tok, i) => {
                const op = interpolate(frame - delays[i], [0, 10], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const ty = interpolate(frame - delays[i], [0, 10], [18, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <span
                    key={i}
                    style={{
                      fontFamily: theme.mono,
                      fontSize: 34,
                      fontWeight: 700,
                      color: theme.colors.input,
                      padding: '10px 16px',
                      borderRadius: 10,
                      backgroundColor: theme.colors.nodeBg,
                      border: `1.5px solid ${theme.colors.input}55`,
                      opacity: op,
                      transform: `translateY(${ty}px)`,
                    }}
                  >
                    {tok}
                  </span>
                );
              })}
            </div>

            {/* Seta única: um passe só, tudo de uma vez. */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity: sweep,
              }}
            >
              <BrandIconLabel />
              <div
                style={{
                  position: 'relative',
                  width: 420,
                  height: 8,
                  borderRadius: 4,
                  background: `${theme.colors.input}22`,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${sweep * 100}%`,
                    background: theme.colors.input,
                    boxShadow: `0 0 16px ${theme.colors.input}`,
                    borderRadius: 4,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: theme.font,
                  fontSize: 40,
                  color: theme.colors.input,
                  textShadow: `0 0 14px ${theme.colors.input}aa`,
                }}
              >
                →
              </span>
            </div>

            <CodeBadge
              value={t.cheap}
              color={theme.colors.success}
              fontSize={22}
              delay={72}
            />
          </div>
        </AbsoluteFill>
      </CameraRig>
    </SceneLayout>
  );
};

const BrandIconLabel: React.FC = () => (
  <span
    style={{
      fontSize: 56,
      color: theme.colors.openai,
      display: 'flex',
      filter: `drop-shadow(0 0 12px ${theme.colors.openai}aa)`,
    }}
  >
    <SiOpenai />
  </span>
);
