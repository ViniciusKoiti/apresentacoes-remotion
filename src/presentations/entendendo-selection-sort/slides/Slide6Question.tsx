import { SceneLayout, SceneBackground, CaptionText } from '../../../lib';
import { theme } from '../theme';
import { CAROUSEL_STRINGS } from '../carouselStrings';

const C = theme.colors;
const t = CAROUSEL_STRINGS.s6;

/** Lado da decisão — card com título curto + argumento. */
const Side: React.FC<{ tag: string; body: string; color: string }> = ({
  tag,
  body,
  color,
}) => (
  <div
    style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      background: 'rgba(8,10,16,0.55)',
      border: `1.5px solid ${color}66`,
      borderRadius: 18,
      padding: '30px 28px',
    }}
  >
    <span
      style={{
        fontSize: 30,
        fontWeight: 800,
        color,
        textShadow: `0 0 12px ${color}66`,
      }}
    >
      {tag}
    </span>
    <span
      style={{
        fontSize: 27,
        lineHeight: 1.4,
        fontWeight: 500,
        color: C.textPrimary,
      }}
    >
      {body}
    </span>
  </div>
);

/**
 * Slide 6 — A pergunta prática de 2 lados (dev): reimplementar o sort na mão ou
 * confiar no sort() da linguagem? Dois lados defensáveis lado a lado.
 */
export const Slide6Question: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.array, C.done]} />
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
        text={t.title}
        size="title"
        fitWidth={920}
        delayIn={2}
        neon
        color={C.array}
      />
      <div style={{ display: 'flex', gap: 24, width: '100%' }}>
        <Side tag={t.leftTag} body={t.left} color={C.array} />
        <Side tag={t.rightTag} body={t.right} color={C.done} />
      </div>
    </div>
  </SceneLayout>
);
