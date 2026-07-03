/**
 * Cena 6 — CTA (26.5–30s).
 * Pergunta de dois lados + fade pro fundo nos últimos frames (loop do Reel).
 */
import { AbsoluteFill } from 'remotion';
import { CaptionText, useFadeToLoop } from '../../../lib';
import { theme } from '../theme';

// Duração da cena: 105 frames (3.5s). Fade nos últimos ~12 frames.
const SCENE_LEN = 105;

export const Scene6Cta: React.FC = () => {
  const fade = useFadeToLoop(SCENE_LEN - 12, 12);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.bg,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '72px 64px',
        fontFamily: theme.font,
        opacity: fade,
      }}
    >
      <CaptionText
        text="Algoritmo genético ou força bruta?"
        size="title"
        color={theme.colors.textPrimary}
      />
      <div style={{ marginTop: 28 }}>
        <CaptionText
          text="Comenta aí 👇"
          size="headline"
          color={theme.colors.correct}
          delayIn={16}
        />
      </div>
    </AbsoluteFill>
  );
};
