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

/**
 * Slide 4 — Invariante: após um corte (mid=320 < alvo 540), a metade de baixo é
 * descartada; a janela [lo,hi] encolhe mas o alvo continua dentro. Por isso
 * termina e nunca "perde" o alvo.
 */
export const Slide4Invariant: React.FC = () => {
  const t = useStrings().carousel.s4;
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
            state: i <= 2 ? 'empty' : i === 3 ? 'highlight' : 'idle',
          }))}
        />

        <CodeBadge
          value="lo = 3   ≤   alvo   ≤   hi = 4"
          color={C.target}
          delay={14}
          fontSize={26}
        />

        <CaptionText
          text={t.sub}
          size="body"
          color={C.textSecondary}
          fitWidth={900}
          delayIn={20}
        />
      </div>
    </SceneLayout>
  );
};
