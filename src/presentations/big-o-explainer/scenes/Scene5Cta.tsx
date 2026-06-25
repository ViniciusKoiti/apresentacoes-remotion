/**
 * Cena 5 — CTA (21–24s, 90 frames). Pergunta de engajamento + fade pro fundo
 * nos últimos ~12 frames (loop do Reel invisível). Grid neon atrás.
 */
import { AbsoluteFill } from 'remotion';
import { CtaScene, SceneBackground, SceneSlide } from '../../../lib';
import { theme } from '../theme';

export const Scene5Cta: React.FC = () => {
  return (
    <SceneSlide enter>
      <AbsoluteFill>
        <SceneBackground variant="grid" bg={theme.colors.bg} />
        <CtaScene
          question="Qual Big O te pega de surpresa?"
          cta="Comenta aí 👇"
          ctaColor={theme.colors.accent}
          bg="transparent"
          fadeOutAt={78}
          fadeDuration={12}
        />
      </AbsoluteFill>
    </SceneSlide>
  );
};
