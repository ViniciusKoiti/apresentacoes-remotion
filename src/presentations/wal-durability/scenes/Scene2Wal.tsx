import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FiSave, FiArrowDown } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  SceneSlide,
  CaptionText,
  CodeBadge,
  HeroToken,
  CameraRig,
} from '../../../lib';
import { WalLog } from '../components/WalLog';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * A solução começa: antes de tocar a página, a mudança é anexada ao WAL no
 * disco (append SEQUENCIAL). O mesmo token-ator desce e vira o registro mais
 * novo do log — luminoso âmbar. Uma ideia por beat (só o WAL, sem a página).
 */
export const Scene2Wal: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  const arrow = interpolate(frame, [40, 54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneSlide enter exitAt={170}>
      <CameraRig zoom={0.1} rampFrames={180} driftX={16} driftY={10}>
        <AbsoluteFill>
          <SceneBackground variant="grid" accents={[C.wal, C.hero]} />
          <SceneLayout justify="center" bg="transparent">
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 30,
              }}
            >
              <CaptionText
                text={t.scene2.headline}
                size="title"
                fitWidth={980}
              />

              <HeroToken size={72} glyph={<FiSave />} delay={20} />
              <span
                style={{
                  display: 'inline-flex',
                  color: `${C.hero}cc`,
                  fontSize: 34,
                  opacity: arrow,
                }}
              >
                <FiArrowDown />
              </span>

              <WalLog records={5} delay={48} heroIndex={4} width={760} />

              <CodeBadge
                value={t.scene2.badge}
                color={C.wal}
                delay={120}
                fontSize={20}
              />

              <CaptionText
                text={t.scene2.sub}
                size="body"
                delayIn={132}
                color={C.textSecondary}
              />
            </div>
          </SceneLayout>
        </AbsoluteFill>
      </CameraRig>
    </SceneSlide>
  );
};
