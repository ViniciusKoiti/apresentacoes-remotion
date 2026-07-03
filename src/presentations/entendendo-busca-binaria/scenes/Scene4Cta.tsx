import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { CaptionText, Unit, CameraRig } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * CTA + fecho. `root` (achou, verde) fecha a série presente como nas 3 cenas
 * anteriores (ator único). Pergunta de 2 lados pra puxar comentário; nos
 * últimos frames tudo apaga pro fundo puro → a emenda do loop fica invisível.
 */
const FADE_AT = 66;

export const Scene4Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useStrings();
  const fade = interpolate(frame, [FADE_AT, FADE_AT + 12], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      {/* push-in por cena (movimento de série; frame reinicia a cada Sequence) */}
      <CameraRig zoom={0.1} rampFrames={90}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 56,
            padding: '0 80px',
          }}
        >
          <Unit size={210} state="achou" delay={2} />
          <CaptionText
            text={t.cta.question}
            size="headline"
            delayIn={8}
            fitWidth={900}
            color={theme.colors.textPrimary}
          />
          <CaptionText
            text={t.cta.cta}
            size="title"
            delayIn={20}
            color={theme.colors.fast}
          />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
