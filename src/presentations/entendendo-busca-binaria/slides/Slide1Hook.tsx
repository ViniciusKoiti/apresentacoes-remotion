import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
  Unit,
} from '../../../lib';
import { theme } from '../theme';
import { useStrings } from '../i18n';

const C = theme.colors;

/** Slide 1 — Hook: achar 1 nome em 1 bilhão. Dor concreta (não capa). */
export const Slide1Hook: React.FC = () => {
  const t = useStrings().carousel.s1;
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
          gap: 46,
          padding: '0 90px',
        }}
      >
        <Unit size={150} state="pensando" delay={4} />
        <NeonText
          text="1.000.000.000"
          fontSize={104}
          color={C.space}
          emphasisAt={0}
          emphasisColor={C.target}
        />
        <CaptionText
          text={t.hook}
          size="title"
          fitWidth={900}
          delayIn={6}
          neon
        />
        <CaptionText
          text={t.sub}
          size="body"
          color={C.textSecondary}
          delayIn={12}
        />
      </div>
    </SceneLayout>
  );
};
