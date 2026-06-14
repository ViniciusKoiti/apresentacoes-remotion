import {
  SceneLayout,
  CaptionText,
  AnimatedCard,
  CodeBadge,
} from '../../../lib';

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

export const Scene2Families: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="Duas famílias. Duas filosofias."
        size="title"
        align="center"
        delayIn={0}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          width: '100%',
        }}
      >
        {/* B-Tree card */}
        <AnimatedCard delay={8} accentColor="#38bdf8" width={430}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              alignItems: 'flex-start',
            }}
          >
            <CodeBadge value="B-Tree" color="#38bdf8" fontSize={28} delay={8} />
            <span
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: '#f5f7fa',
                fontFamily: FONT,
              }}
            >
              leitura otimizada
            </span>
            <span style={{ fontSize: 22, color: '#aab2c0', fontFamily: FONT }}>
              PostgreSQL · MySQL
            </span>
            <span style={{ fontSize: 20, color: '#aab2c0', fontFamily: FONT }}>
              busca em O(log n)
            </span>
          </div>
        </AnimatedCard>

        {/* LSM-Tree card */}
        <AnimatedCard delay={28} accentColor="#a78bfa" width={430}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              alignItems: 'flex-start',
            }}
          >
            <CodeBadge
              value="LSM-Tree"
              color="#a78bfa"
              fontSize={28}
              delay={28}
            />
            <span
              style={{
                fontSize: 26,
                fontWeight: 600,
                color: '#f5f7fa',
                fontFamily: FONT,
              }}
            >
              escrita otimizada
            </span>
            <span style={{ fontSize: 22, color: '#aab2c0', fontFamily: FONT }}>
              Cassandra
            </span>
            <span style={{ fontSize: 20, color: '#aab2c0', fontFamily: FONT }}>
              append otimizado
            </span>
          </div>
        </AnimatedCard>
      </div>

      <CaptionText
        text="A estrutura ajuda a entender os trade-offs — não os define sozinha."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={50}
      />
    </SceneLayout>
  );
};
