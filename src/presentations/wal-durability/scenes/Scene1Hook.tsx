import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FiSave } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  SceneSlide,
  CaptionText,
  CodeBadge,
  HeroToken,
  StampMark,
  CameraRig,
  CameraShake,
  MONO,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Hook invertido (diretriz 1): a dor concreta no frame 0. O `COMMIT ✓` parece
 * seguro, mas a escrita (o token âmbar) está só na RAM — a energia cai (~f58),
 * o token pisca e some, carimbado em vermelho ✗. A promessa/pergunta entra
 * depois. O ator nasce aqui e morre aqui.
 */
export const Scene1Hook: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  const crashAt = 58;
  // Token: entra (12→26), vive, e some no apagão (58→74), com flicker no impacto.
  const live = interpolate(frame, [12, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const gone = interpolate(frame, [crashAt, crashAt + 16], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flicker =
    frame > crashAt - 4 && frame < crashAt + 6
      ? 0.35 + 0.65 * Math.abs(Math.sin(frame * 1.7))
      : 1;
  const tokenOpacity = live * gone * flicker;

  return (
    <SceneSlide exitAt={108}>
      {/* Push-in por cena; tremor no apagão (crash/perda do dado na RAM). */}
      <CameraShake at={crashAt} amplitude={14} decayFrames={20} rotate={0.6}>
        <CameraRig zoom={0.1} rampFrames={120} driftX={16} driftY={10}>
          <AbsoluteFill>
            <SceneBackground variant="grid" accents={[C.hero, C.lost]} />
            <SceneLayout justify="center" bg="transparent">
              <div
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 40,
                }}
              >
                <CaptionText
                  text={t.scene1.headline}
                  size="title"
                  fitWidth={960}
                />

                {/* A escrita confirmada, viva só na RAM — carimbada ✗ no apagão. */}
                <StampMark mark="✗" at={crashAt + 4} color={C.lost} rotate={-9}>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 14,
                      padding: '26px 40px',
                      borderRadius: 18,
                      background: C.card,
                      border: `2px solid ${C.cardBorder}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 18,
                        fontWeight: 700,
                        color: C.textSecondary,
                        letterSpacing: '0.08em',
                      }}
                    >
                      RAM
                    </span>
                    <div style={{ opacity: tokenOpacity }}>
                      <HeroToken size={92} glyph={<FiSave />} delay={12} />
                    </div>
                  </div>
                </StampMark>

                <CodeBadge
                  value={t.scene1.badge}
                  color={C.hero}
                  delay={crashAt + 12}
                  fontSize={20}
                />

                <CaptionText
                  text={t.scene1.question}
                  size="body"
                  delayIn={86}
                  color={C.textSecondary}
                />
              </div>
            </SceneLayout>
          </AbsoluteFill>
        </CameraRig>
      </CameraShake>
    </SceneSlide>
  );
};
