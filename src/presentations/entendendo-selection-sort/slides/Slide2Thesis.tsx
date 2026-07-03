import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
} from '../../../lib';
import { theme } from '../theme';
import { CAROUSEL_STRINGS } from '../carouselStrings';

const C = theme.colors;
const t = CAROUSEL_STRINGS.s2;

/**
 * Slide 2 — Tese/virada: o sort mais ingênuo é o melhor professor de O(n²).
 * Reenquadra o "algoritmo fraco" como ferramenta de aprendizado.
 */
export const Slide2Thesis: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.accent]} />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 48,
        padding: '0 80px',
        width: '100%',
      }}
    >
      <CaptionText
        text={t.thesis}
        size="title"
        fitWidth={920}
        delayIn={2}
        neon
        color={C.accent}
      />
      <NeonText
        text="O(n²)"
        fontSize={150}
        color={C.accent}
        emphasisAt={0}
        emphasisColor={C.scan}
      />
      <CaptionText
        text={t.punch}
        size="body"
        fitWidth={900}
        delayIn={12}
        color={C.textPrimary}
      />
      <CaptionText
        text={t.sub}
        size="body"
        fitWidth={900}
        delayIn={18}
        color={C.textSecondary}
      />
    </div>
  </SceneLayout>
);
