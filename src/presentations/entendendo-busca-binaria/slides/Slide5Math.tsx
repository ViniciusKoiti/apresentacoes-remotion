import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
} from '../../../lib';
import { theme } from '../theme';
import { useStrings } from '../i18n';

const C = theme.colors;

/** Slide 5 — A conta: por que O(log n). 2³⁰ já passa de 1 bilhão → 30 passos. */
export const Slide5Math: React.FC = () => {
  const t = useStrings().carousel.s5;
  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.fast]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 46,
          padding: '0 80px',
        }}
      >
        <CaptionText
          text={t.title}
          size="title"
          fitWidth={900}
          delayIn={2}
          neon
        />
        <NeonText
          text="≈ 30"
          fontSize={150}
          color={C.fast}
          emphasisAt={2}
          emphasisColor={C.target}
        />
        <CodeBadge
          value="2³⁰ = 1.073.741.824  >  1.000.000.000"
          color={C.fast}
          delay={12}
          fontSize={24}
        />
        <CaptionText
          text={t.sub}
          size="body"
          color={C.textSecondary}
          fitWidth={900}
          delayIn={18}
        />
      </div>
    </SceneLayout>
  );
};
