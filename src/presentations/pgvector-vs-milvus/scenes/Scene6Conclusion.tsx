import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { SceneLayout, CaptionText } from '../../../lib';
import { theme } from '../theme';

/**
 * Beat final de engajamento (diretriz 5): pergunta de dois lados defensáveis
 * pra puxar comentário. Nos últimos frames tudo apaga pro fundo puro — quando
 * o Reel loopa, a emenda com o frame 0 fica invisível.
 */
export const Scene6Conclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [104, 118], [1, 0], {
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
            text="Comece no pgvector ou já vai de dedicado?"
            size="headline"
            delayIn={0}
            fitWidth={940}
          />
          <CaptionText
            text="Comenta seu caso 👇"
            size="body"
            delayIn={14}
            color={theme.colors.warn}
          />
        </div>
      </SceneLayout>
    </AbsoluteFill>
  );
};
