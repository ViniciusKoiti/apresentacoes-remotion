/**
 * O trade-off que sustenta o desempenho: busca aproximada (ANN).
 * Velocidade (verde) vs Precisão/recall (âmbar) — mesmo padrão visual
 * dos cards de Consistência vs Disponibilidade do vídeo de CAP.
 */
import { AnimatedCard } from '../../../lib';
import { theme } from '../theme';

const Card: React.FC<{
  delay: number;
  accent: string;
  title: string;
  lines: string[];
}> = ({ delay, accent, title, lines }) => (
  <AnimatedCard delay={delay} accentColor={accent} width={430} minHeight={300}>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18,
        textAlign: 'center',
      }}
    >
      <span style={{ fontSize: 34, fontWeight: 800, color: accent }}>
        {title}
      </span>
      {lines.map((line) => (
        <span
          key={line}
          style={{
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.4,
            color: theme.colors.textPrimary,
          }}
        >
          {line}
        </span>
      ))}
    </div>
  </AnimatedCard>
);

export const PerformanceCards: React.FC = () => (
  <div style={{ display: 'flex', gap: 36 }}>
    <Card
      delay={8}
      accent={theme.colors.fast}
      title="Velocidade"
      lines={[
        'Busca aproximada (ANN)',
        'milissegundos, mesmo com bilhões de vetores',
      ]}
    />
    <Card
      delay={28}
      accent={theme.colors.recall}
      title="Precisão (recall)"
      lines={['~95–99% dos vizinhos certos']}
    />
  </div>
);
