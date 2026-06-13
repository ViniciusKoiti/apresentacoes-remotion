import { SceneLayout, CaptionText, CodeBadge } from '../../../lib';
import { theme } from '../theme';

export const Scene6Conclusion: React.FC = () => {
  return (
    <SceneLayout justify="center">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 56,
        }}
      >
        <CaptionText
          text="Não é hype. É escala."
          sub="Já roda Postgres e tem milhões de vetores? pgvector. Bilhões, latência crítica e time de infra? Milvus."
          size="headline"
          delayIn={0}
        />
        <div style={{ display: 'flex', gap: 24 }}>
          <CodeBadge
            value="comece no pgvector"
            color={theme.colors.pg}
            delay={45}
            fontSize={24}
          />
          <CodeBadge
            value="migre quando a escala mandar"
            color={theme.colors.milvus}
            delay={57}
            fontSize={24}
          />
        </div>
      </div>
    </SceneLayout>
  );
};
