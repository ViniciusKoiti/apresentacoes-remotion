import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  Unit,
  MemoryStrip,
} from '../../../lib';
import { theme, PLAYS, MIN_INDEX } from '../theme';
import { CAROUSEL_STRINGS } from '../carouselStrings';

const C = theme.colors;
const t = CAROUSEL_STRINGS.s3;

/**
 * Slide 3 — Mecanismo: varre tudo, acha o menor, repete. A célula do menor
 * (índice MIN_INDEX, valor 110) acende verde (`state: 'sorted'`) — o "achou".
 * `root` (achou, verde) ao lado.
 */
export const Slide3Mechanic: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.scan]} />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 50,
        padding: '0 80px',
        width: '100%',
      }}
    >
      <CaptionText
        text={t.title}
        size="title"
        fitWidth={920}
        delayIn={2}
        neon
        color={C.scan}
      />
      <MemoryStrip
        mode="array"
        size={112}
        delay={6}
        stagger={5}
        showAddresses
        cells={PLAYS.map((v, i) => ({
          value: v,
          state: i === MIN_INDEX ? 'sorted' : 'idle',
        }))}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        <Unit size={150} state="achou" delay={4} />
        <CaptionText
          text={t.sub}
          size="body"
          delayIn={14}
          color={C.textSecondary}
        />
      </div>
    </div>
  </SceneLayout>
);
