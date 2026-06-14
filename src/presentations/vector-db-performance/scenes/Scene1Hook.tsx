import { interpolate, useCurrentFrame } from 'remotion';
import { SceneLayout, CaptionText, CodeBadge, useSpringIn } from '../../../lib';
import { SceneSlide } from '../components/SceneSlide';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const STAMP_AT = 10;

/**
 * Hook invertido: a dor concreta primeiro — a query já está na tela no
 * frame 0 e o carimbo ✗ bate no primeiro meio segundo. A promessa
 * ("buscar por significado") vem depois, como pergunta.
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useStrings();
  const stamp = useSpringIn(STAMP_AT, { damping: 12, stiffness: 220 });

  // Tranco no badge quando o carimbo bate — jitter horizontal decaindo
  const sinceStamp = frame - STAMP_AT;
  const shake =
    sinceStamp > 0 && sinceStamp < 12
      ? Math.sin(sinceStamp * 2.4) * (12 - sinceStamp) * 0.9
      : 0;

  const xOpacity = interpolate(frame, [STAMP_AT, STAMP_AT + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneSlide exitAt={82}>
      <SceneLayout justify="center">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 48,
          }}
        >
          <div
            style={{
              position: 'relative',
              transform: `translateX(${shake}px)`,
            }}
          >
            <CodeBadge
              value={t.scene1.like}
              color={theme.colors.slow}
              delay={0}
              fontSize={30}
            />
            <span
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                fontSize: 130,
                fontWeight: 900,
                color: theme.colors.danger,
                opacity: xOpacity,
                transform: `translate(-50%, -54%) rotate(-12deg) scale(${stamp})`,
                textShadow: '0 0 40px rgba(248,113,113,0.45)',
              }}
            >
              ✗
            </span>
          </div>
          <CaptionText
            text={t.scene1.notFound}
            size="body"
            delayIn={STAMP_AT + 4}
            color={theme.colors.textSecondary}
          />
          <CaptionText
            text={t.scene1.question}
            size="headline"
            delayIn={40}
            fitWidth={920}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
