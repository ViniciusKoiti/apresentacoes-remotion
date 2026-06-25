/**
 * Cena 3 — As curvas (10–16s). <ComplexityChart> desenha O(1), O(log n),
 * O(n) e O(n²) lado a lado: O(log n) quase não sobe, O(n) é reta, O(n²)
 * dispara. Cores casam com as cenas O(1)/O(n) e o payoff.
 */
import {
  CaptionText,
  ComplexityChart,
  SceneBackground,
  SceneLayout,
  SceneSlide,
} from '../../../lib';
import { theme } from '../theme';

export const Scene3Curves: React.FC = () => {
  return (
    <SceneSlide enter exitAt={168}>
      <SceneLayout justify="space-between" bg={theme.colors.bg}>
        <SceneBackground variant="grid" bg={theme.colors.bg} />

        <div style={{ position: 'relative', zIndex: 1, marginTop: 36 }}>
          <CaptionText
            text="Lado a lado, a diferença salta"
            size="title"
            color={theme.colors.textPrimary}
            neon={0.4}
          />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            marginBottom: 48,
          }}
        >
          <ComplexityChart
            width={920}
            height={620}
            nMax={12}
            yRef="O(n²)"
            strokeWidth={4}
            labelSize={26}
            yLabel="operações"
            xLabel="n"
            curves={[
              { fn: 'O(1)', color: theme.colors.fast, delay: 10 },
              { fn: 'O(log n)', color: theme.colors.log, delay: 30 },
              { fn: 'O(n)', color: theme.colors.n, delay: 50 },
              { fn: 'O(n²)', color: theme.colors.scan, delay: 70 },
            ]}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
