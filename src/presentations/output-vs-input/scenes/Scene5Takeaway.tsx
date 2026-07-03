import { useCurrentFrame, interpolate, AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
  CameraRig,
} from '../../../lib';
import { SiOpenai, SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.scene5;

// Cena final: 60 frames (2s). Fade pro fundo nos últimos ~12 frames (loop do Reel).
const SCENE_LEN = 60;
const FADE_AT = SCENE_LEN - 12;

/**
 * Takeaway + CTA. Frase fecho ("a resposta é onde mora a conta · corte a saída
 * primeiro"); a pergunta de dois lados vai na LEGENDA, não na tela (roteiro).
 * Os dois logos reaparecem discretos, fechando a recorrência. Fade pro fundo
 * puro nos últimos frames para o loop do Reel ser invisível.
 */
export const Scene5Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [FADE_AT, SCENE_LEN], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AbsoluteFill style={{ opacity: fade }}>
        <SceneLayout bg="transparent" justify="center">
          <SceneBackground variant="grid" accents={[theme.colors.output]} />

          {/* Câmera: push-in bem sutil no CTA (fundo fora do rig = parallax). */}
          <CameraRig zoom={0.08} rampFrames={60} driftX={12} driftY={8}>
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
                  gap: 40,
                }}
              >
                {/* Logos reaparecem discretos lado a lado (recorrência). */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
                  <span
                    style={{
                      fontSize: 78,
                      color: theme.colors.openai,
                      filter: `drop-shadow(0 0 12px ${theme.colors.openai}aa)`,
                      display: 'flex',
                    }}
                  >
                    <SiOpenai />
                  </span>
                  <span
                    style={{
                      fontSize: 78,
                      color: theme.colors.claude,
                      filter: `drop-shadow(0 0 12px ${theme.colors.claude}aa)`,
                      display: 'flex',
                    }}
                  >
                    <SiClaude />
                  </span>
                </div>

                <NeonText
                  text={t.punch}
                  fontSize={58}
                  color={theme.colors.output}
                  align="center"
                />

                <CaptionText
                  text={t.cta}
                  size="title"
                  color={theme.colors.accent}
                  delayIn={14}
                />
              </div>
            </AbsoluteFill>
          </CameraRig>
        </SceneLayout>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
