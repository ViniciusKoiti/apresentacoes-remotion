import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { SceneLayout, CaptionText } from '../../../lib';
import { theme } from '../theme';

/**
 * Beat final de engajamento: pergunta de dois lados pra puxar comentário.
 * Nos últimos frames tudo apaga para o fundo puro — quando o Reel loopa,
 * a emenda com o frame 0 (badge surgindo no escuro) fica invisível.
 */
export const Scene6Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [46, 58], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <SceneLayout justify="center">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 36,
          }}
        >
          <CaptionText
            text="Rodaria isso no Postgres ou num banco dedicado?"
            size="title"
            delayIn={0}
          />
          <CaptionText
            text="Comenta aí 👇"
            size="body"
            delayIn={14}
            color={theme.colors.recall}
          />
        </div>
      </SceneLayout>
    </AbsoluteFill>
  );
};
