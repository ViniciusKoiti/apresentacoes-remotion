/**
 * Cena 1 — Hook invertido (0–4s).
 * Dor primeiro: força bruta explode. Depois o alvo concreto (todos verdes).
 */
import { SceneLayout, CaptionText, Chromosome, CodeBadge } from '../../../lib';
import { theme } from '../theme';
import { TARGET } from '../data';

export const Scene1Hook: React.FC = () => {
  return (
    <SceneLayout bg={theme.colors.bg} justify="center">
      <CaptionText
        text="Força bruta?"
        size="headline"
        color={theme.colors.textPrimary}
      />

      {/* A dor: o espaço de busca explode */}
      <div style={{ marginTop: 28 }}>
        <CodeBadge
          value="8 × 10³⁸ combinações"
          color={theme.colors.danger}
          delay={14}
          fontSize={30}
        />
      </div>

      {/* O alvo: a única combinação certa (todos verdes) */}
      <div style={{ marginTop: 64, display: 'flex', justifyContent: 'center' }}>
        <Chromosome genes={TARGET} cellSize={66} delay={40} geneStagger={4} />
      </div>
      <div style={{ marginTop: 26 }}>
        <CaptionText
          text="...para achar 1 combinação."
          size="body"
          color={theme.colors.textSecondary}
          delayIn={58}
        />
      </div>
    </SceneLayout>
  );
};
