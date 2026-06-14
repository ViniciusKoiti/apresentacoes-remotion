import { SceneLayout, CaptionText } from '../../../lib';
import { EmbeddingRows } from '../components/EmbeddingRows';
import { SceneSlide } from '../components/SceneSlide';
import { useStrings } from '../i18n';
import { theme } from '../theme';

export const Scene2Embeddings: React.FC = () => {
  const t = useStrings();
  return (
    <SceneSlide enter>
      <SceneLayout justify="space-between">
        <div style={{ marginTop: 40, width: '100%' }}>
          <CaptionText
            text={t.scene2.title}
            sub={t.scene2.sub}
            size="title"
            delayIn={0}
            fitWidth={920}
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
          text={t.scene2.closing}
          size="body"
          delayIn={70}
          color={theme.colors.vector}
        />
      </SceneLayout>
    </SceneSlide>
  );
};
