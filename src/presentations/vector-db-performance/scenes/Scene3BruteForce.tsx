import { SceneLayout, CaptionText, CodeBadge, useCountUp } from '../../../lib';
import { BruteForceGraph } from '../components/BruteForceGraph';
import { theme } from '../theme';

export const Scene3BruteForce: React.FC = () => {
  // HUD sincronizado: o contador dispara enquanto os pulsos varrem a base
  const comparisons = useCountUp(45, 110, 0, 1_000_000);

  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Sem índice, buscar = comparar com todos."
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
        }}
      >
        <BruteForceGraph />
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          marginBottom: 16,
        }}
      >
        <CodeBadge
          value={`comparações: ${comparisons.toLocaleString('pt-BR')}`}
          color={theme.colors.slow}
          delay={45}
          fontSize={24}
        />
        <CodeBadge
          value="O(N) — a latência cresce com a base"
          color={theme.colors.slow}
          delay={90}
          fontSize={24}
        />
      </div>
    </SceneLayout>
  );
};
