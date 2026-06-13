/**
 * Cena 3 — Seleção (9.5–14.5s).
 * Mesma população, mas os 2 melhores ganham glow e o resto esmaece.
 */
import { VideoScene, Population } from '../../../lib';
import { theme } from '../theme';
import { GENERATION_1 } from '../data';

export const Scene3Selection: React.FC = () => {
  return (
    <VideoScene
      title="Selecione os melhores."
      bg={theme.colors.bg}
      titleColor={theme.colors.textPrimary}
    >
      <Population
        individuals={GENERATION_1}
        sortByFitness
        highlightTop={2}
        eliteColor={theme.colors.elite}
        dimOthers={0.32}
        delay={14}
        rowStagger={7}
        cellSize={46}
        gap={20}
      />
    </VideoScene>
  );
};
