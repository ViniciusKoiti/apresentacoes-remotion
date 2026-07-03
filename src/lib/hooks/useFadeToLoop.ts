/**
 * @reusable — sem dependências de tema ou projeto.
 *
 * Fade pro fundo puro nos últimos frames da cena — quando o Reel loopa, a
 * emenda com o frame 0 fica invisível (diretriz 5 do CLAUDE.md). Substitui o
 * `interpolate` de opacidade reescrito à mão em cada cena de CTA.
 *
 * Retorna a opacidade (1 → 0) para aplicar no wrapper da cena. O `<CtaScene>`
 * da lib já embute este comportamento; use o hook quando a cena final for
 * custom demais para o `<CtaScene>`.
 */
import { interpolate, useCurrentFrame } from 'remotion';

/**
 * @param fadeOutAt  Frame (relativo à cena) em que o fade começa.
 * @param duration   Duração do fade em frames. Default: 12.
 *
 * @example
 * const opacity = useFadeToLoop(108); // cena de 120 frames
 * return <AbsoluteFill style={{ opacity }}>…</AbsoluteFill>;
 */
export const useFadeToLoop = (fadeOutAt: number, duration = 12): number => {
  const frame = useCurrentFrame();
  return interpolate(frame, [fadeOutAt, fadeOutAt + duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};
