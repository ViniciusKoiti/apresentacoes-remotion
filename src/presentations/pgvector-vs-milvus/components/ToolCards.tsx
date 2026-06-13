/**
 * O resumo do trade-off operacional: simplicidade (pgvector) vs
 * escala dedicada (Milvus).
 */
import { AnimatedCard } from '../../../lib';
import { theme } from '../theme';

const Card: React.FC<{
  delay: number;
  accent: string;
  title: string;
  lines: string[];
}> = ({ delay, accent, title, lines }) => (
  <AnimatedCard delay={delay} accentColor={accent} width={440} minHeight={360}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        textAlign: 'center',
      }}
    >
      <span
        style={{
          fontSize: 32,
          fontWeight: 800,
          color: accent,
          fontFamily: theme.mono,
        }}
      >
        {title}
      </span>
      {lines.map((line) => (
        <span
          key={line}
          style={{
            fontSize: 22,
            fontWeight: 500,
            lineHeight: 1.45,
            color: theme.colors.textPrimary,
          }}
        >
          {line}
        </span>
      ))}
    </div>
  </AnimatedCard>
);

export const ToolCards: React.FC = () => (
  <div style={{ display: 'flex', gap: 32 }}>
    <Card
      delay={8}
      accent={theme.colors.pg}
      title="pgvector"
      lines={[
        'zero infra nova — extensão do Postgres que você já opera',
        'vetores com ACID, JOINs e backup de sempre',
        'HNSW e IVFFlat nativos',
      ]}
    />
    <Card
      delay={28}
      accent={theme.colors.milvus}
      title="Milvus"
      lines={[
        'storage e compute separados, shards e réplicas',
        'índices avançados: DiskANN, GPU, quantização',
        'consistência ajustável por consulta',
      ]}
    />
  </div>
);
