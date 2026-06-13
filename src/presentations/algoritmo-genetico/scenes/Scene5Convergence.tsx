/**
 * Cena 5 — Convergência / payoff (20.5–26.5s).
 * Fitness médio sobe por geração e a combinação fica verde. Contraste-chave
 * num beat só: 20 gerações, não 8 × 10³⁸ tentativas.
 */
import { SceneLayout, CaptionText, BarChart, Chromosome } from '../../../lib';
import { theme } from '../theme';
import { CONVERGENCE, TARGET } from '../data';

export const Scene5Convergence: React.FC = () => {
  return (
    <SceneLayout bg={theme.colors.bg} justify="center">
      <CaptionText
        text="A população evolui."
        size="title"
        color={theme.colors.textPrimary}
      />

      <div style={{ marginTop: 24 }}>
        <BarChart
          bars={CONVERGENCE}
          width={760}
          height={380}
          unit="%"
          max={100}
          delay={16}
          stagger={12}
          growDuration={26}
        />
      </div>

      {/* Combinação resolvida — toda verde */}
      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'center' }}>
        <Chromosome
          genes={TARGET}
          cellSize={48}
          delay={96}
          geneStagger={3}
          accent={theme.colors.correct}
        />
      </div>

      <div style={{ marginTop: 30 }}>
        <CaptionText
          text="20 gerações — não 8 × 10³⁸ tentativas."
          size="body"
          color={theme.colors.correct}
          delayIn={118}
        />
      </div>
    </SceneLayout>
  );
};
