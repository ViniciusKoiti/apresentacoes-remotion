import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  MemoryStrip,
} from '../../../lib';
import { theme } from '../theme';
import { useStrings } from '../i18n';

const C = theme.colors;
// A MESMA playlist do Cap 2, agora ORDENADA (o pré-requisito da busca binária).
const SORTED = [110, 230, 320, 540, 700];

/** Slide 2 — Tese: a lista está ORDENADA → não precisa olhar tudo. */
export const Slide2Twist: React.FC = () => {
  const t = useStrings().carousel.s2;
  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.space]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 54,
          padding: '0 80px',
        }}
      >
        <CaptionText
          text={t.thesis}
          size="title"
          fitWidth={900}
          delayIn={2}
          neon
        />
        <MemoryStrip
          mode="array"
          size={104}
          delay={6}
          stagger={5}
          showAddresses
          cells={SORTED.map((v) => ({ value: v, state: 'sorted' }))}
        />
        <CaptionText
          text={t.sub}
          size="body"
          color={C.textSecondary}
          delayIn={16}
        />
      </div>
    </SceneLayout>
  );
};
