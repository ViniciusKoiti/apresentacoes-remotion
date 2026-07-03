import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
  Unit,
} from '../../../lib';
import { theme } from '../theme';
import { CAROUSEL_STRINGS } from '../carouselStrings';

const C = theme.colors;
const t = CAROUSEL_STRINGS.s7;

/**
 * Slide 7 — Fecho de série: Cap 1 (O(log n)) × Cap 2 (O(n²)), e o gancho pro
 * O(n log n). A pergunta-CTA e as hashtags ficam na LEGENDA do post
 * (`docs/carrosseis/cap02-selection-sort-linkedin.txt`), não no slide.
 */
export const Slide7Outro: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.done]} />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 46,
        padding: '0 80px',
        width: '100%',
      }}
    >
      <Unit size={150} state="achou" delay={4} />
      <NeonText
        text="O(n²)"
        fontSize={130}
        color={C.cost}
        emphasisAt={0}
        emphasisColor={C.done}
      />
      <CaptionText
        text={t.headline}
        size="title"
        fitWidth={920}
        delayIn={8}
        neon
        color={C.done}
      />
      <CaptionText
        text={t.close}
        size="body"
        fitWidth={900}
        delayIn={16}
        color={C.textSecondary}
      />
    </div>
  </SceneLayout>
);
