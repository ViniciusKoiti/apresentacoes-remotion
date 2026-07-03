import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  MemoryStrip,
} from '../../../lib';
import { theme } from '../theme';
import { useStrings } from '../i18n';

const C = theme.colors;
const SORTED = [110, 230, 320, 540, 700];

/** Slide 3 — Mecanismo: olhe o meio, descarte metade, repita (lo/mid/hi). */
export const Slide3Mechanic: React.FC = () => {
  const t = useStrings().carousel.s3;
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
          gap: 44,
          padding: '0 70px',
        }}
      >
        <CaptionText
          text={t.title}
          size="title"
          fitWidth={920}
          delayIn={2}
          neon
        />

        <MemoryStrip
          mode="array"
          size={104}
          delay={6}
          stagger={4}
          showAddresses
          cells={SORTED.map((v, i) => ({
            value: v,
            state: i === 2 ? 'highlight' : 'idle',
          }))}
        />

        <div style={{ display: 'flex', gap: 22 }}>
          <CodeBadge value="lo = 0" color={C.space} delay={12} fontSize={26} />
          <CodeBadge
            value="mid = 2"
            color={C.target}
            delay={14}
            fontSize={26}
          />
          <CodeBadge value="hi = 4" color={C.space} delay={16} fontSize={26} />
        </div>

        <CaptionText
          text={t.step}
          size="body"
          color={C.textSecondary}
          fitWidth={900}
          delayIn={20}
        />
      </div>
    </SceneLayout>
  );
};
