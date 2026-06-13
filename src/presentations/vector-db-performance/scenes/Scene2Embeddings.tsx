import { SceneLayout, CaptionText } from '../../../lib';
import { EmbeddingRows } from '../components/EmbeddingRows';
import { SceneSlide } from '../components/SceneSlide';
import { theme } from '../theme';

export const Scene2Embeddings: React.FC = () => {
  return (
    <SceneSlide enter>
      <SceneLayout justify="space-between">
        <div style={{ marginTop: 40, width: '100%' }}>
          <CaptionText
            text="Todo dado vira um embedding."
            sub="Um ponto num espaço de milhares de dimensões."
            size="title"
            delayIn={0}
          />
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <EmbeddingRows />
        </div>
        <CaptionText
          text="Vetores próximos = significados parecidos."
          size="body"
          delayIn={70}
          color={theme.colors.vector}
        />
      </SceneLayout>
    </SceneSlide>
  );
};
