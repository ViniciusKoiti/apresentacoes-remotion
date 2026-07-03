import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  Unit,
  SpeechCard,
  MemoryStrip,
} from '../../../lib';
import { theme, PLAYS } from '../theme';
import { CAROUSEL_STRINGS } from '../carouselStrings';

const C = theme.colors;
const t = CAROUSEL_STRINGS.s1;

/**
 * Slide 1 — Hook. `root` (pensando) encara o array-playlist bagunçado e FALA a
 * pergunta que abre o loop (`SpeechCard`, o texto sai do personagem, não solto).
 * Dor concreta no slide 1 (não capa institucional).
 */
export const Slide1Hook: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.array]} />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 54,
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
        color={C.array}
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        <Unit size={170} state="pensando" delay={4} />
        <SpeechCard
          text={t.question}
          color={C.array}
          delay={8}
          tailSide="left"
        />
      </div>
      <MemoryStrip
        mode="array"
        size={112}
        delay={10}
        stagger={5}
        showAddresses
        cells={PLAYS.map((v) => ({ value: v }))}
      />
    </div>
  </SceneLayout>
);
