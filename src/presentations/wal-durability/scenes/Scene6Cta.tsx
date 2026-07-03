import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FiArrowDown, FiSave } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  HeroToken,
  CameraRig,
  useFadeToLoop,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * CTA de dois lados (diretriz 5) + fio condutor da série (próximo andar) e o
 * token-ator âmbar em REPOUSO — casa com o frame 0 do Reel. Fade pro fundo
 * puro nos últimos ~12 frames (108→120) pra emenda do loop ficar invisível.
 */
export const Scene6Cta: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  const fadeOut = useFadeToLoop(108, 12);
  const ctaOpacity = interpolate(frame, [28, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <CameraRig zoom={0.1} rampFrames={120} driftX={14} driftY={9}>
        <AbsoluteFill>
          <SceneBackground variant="grid" accents={[C.hero, C.wal]} />
          <SceneLayout justify="center" bg="transparent">
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 34,
              }}
            >
              {/* O ator em repouso — mesmo frame de abertura. */}
              <HeroToken size={88} glyph={<FiSave />} delay={6} />

              <CaptionText
                text={t.scene6.question}
                size="title"
                fitWidth={960}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <CaptionText
                  text={t.scene6.cta}
                  size="body"
                  delayIn={28}
                  color={C.hero}
                />
                <span
                  style={{
                    display: 'inline-flex',
                    color: C.hero,
                    fontSize: 36,
                    opacity: ctaOpacity,
                  }}
                >
                  <FiArrowDown />
                </span>
              </div>

              <CaptionText
                text={t.scene6.next}
                size="body"
                delayIn={48}
                color={C.textSecondary}
                fitWidth={900}
              />
            </div>
          </SceneLayout>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
