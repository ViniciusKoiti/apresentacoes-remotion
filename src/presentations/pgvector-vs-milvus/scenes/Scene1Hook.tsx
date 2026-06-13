import { SceneLayout, CaptionText, CodeBadge } from '../../../lib';
import { theme } from '../theme';

export const Scene1Hook: React.FC = () => {
  return (
    <SceneLayout justify="center">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 64,
        }}
      >
        <CaptionText
          text="pgvector ou Milvus?"
          sub="A mesma busca vetorial, duas arquiteturas opostas."
          size="headline"
          delayIn={0}
        />
        <div style={{ display: 'flex', gap: 24 }}>
          <CodeBadge
            value="extensão do Postgres"
            color={theme.colors.pg}
            delay={35}
            fontSize={24}
          />
          <CodeBadge
            value="banco vetorial dedicado"
            color={theme.colors.milvus}
            delay={47}
            fontSize={24}
          />
        </div>
      </div>
    </SceneLayout>
  );
};
