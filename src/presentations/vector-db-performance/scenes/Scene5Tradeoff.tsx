import { SceneLayout, CaptionText, CodeBadge, useStagger } from '../../../lib';
import { PerformanceCards } from '../components/PerformanceCards';
import { SceneSlide } from '../components/SceneSlide';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const TOOLS = ['pgvector', 'Pinecone', 'Qdrant', 'Milvus'];

/**
 * Trade-off + ferramentas numa cena só — a antiga conclusão repetia o
 * argumento desta cena; fundir as duas devolve tempo ao vídeo.
 */
export const Scene5Tradeoff: React.FC = () => {
  const t = useStrings();
  const delays = useStagger(TOOLS.length, 8, 55);

  return (
    <SceneSlide enter>
      <SceneLayout justify="space-between">
        <div style={{ marginTop: 40, width: '100%' }}>
          <CaptionText
            text={t.scene5.title}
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
          <PerformanceCards />
        </div>
        <div style={{ display: 'flex', gap: 18, marginBottom: 8 }}>
          {TOOLS.map((tool, i) => (
            <CodeBadge
              key={tool}
              value={tool}
              color={theme.colors.vector}
              delay={delays[i]}
              fontSize={22}
            />
          ))}
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
