/**
 * Cena 2 — População inicial (4–9.5s).
 * Em vez de testar tudo: comece com palpites aleatórios. Fitness baixo/variado.
 */
import { VideoScene, Population } from '../../../lib';
import { theme } from '../theme';
import { GENERATION_1 } from '../data';

export const Scene2Population: React.FC = () => {
  return (
    <VideoScene
      title="Comece com palpites aleatórios."
      sub="cada cor errada, longe do alvo"
      bg={theme.colors.bg}
      titleColor={theme.colors.textPrimary}
      subColor={theme.colors.textSecondary}
    >
      <Population
        individuals={GENERATION_1}
        delay={18}
        rowStagger={9}
        cellSize={46}
        gap={20}
      />
    </VideoScene>
  );
};
