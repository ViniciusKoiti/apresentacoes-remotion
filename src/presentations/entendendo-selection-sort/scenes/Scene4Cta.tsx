/**
 * Cena 4 — CTA (495–569, 2.5s). `root` (achou, verde) FALA "simple, but it
 * scales badly" num balão ao lado (`SpeechCard`, kit compartilhado) → pergunta
 * de 2 lados "know a faster sort?" em NeonText. Fade pro fundo nos últimos
 * frames pra emenda invisível do loop do Short.
 */
import { AbsoluteFill } from 'remotion';
import {
  CameraRig,
  Unit,
  NeonText,
  SpeechCard,
  useFadeToLoop,
} from '../../../lib';
import { theme } from '../theme';
import { STRINGS } from '../strings';

export const Scene4Cta: React.FC = () => {
  const fade = useFadeToLoop(60, 14);

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <CameraRig zoom={0.08} rampFrames={75} driftX={12} driftY={8}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 60,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <Unit size={200} state="achou" delay={4} />
            <SpeechCard
              text={STRINGS.cta.line}
              color={theme.colors.done}
              delay={8}
              tailSide="left"
            />
          </div>
          <NeonText
            text={STRINGS.cta.question}
            fontSize={78}
            color={theme.colors.done}
            emphasisAt={0}
            emphasisColor={theme.colors.array}
          />
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
