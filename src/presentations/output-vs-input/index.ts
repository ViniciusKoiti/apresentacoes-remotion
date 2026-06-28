import { SLIDES } from './Carousel';
import type { FormatTag } from '../../lib/validation/tags';

export { OutputVsInputVideo } from './Composition';
export { OutputVsInputCarousel, carouselSchema, SLIDES } from './Carousel';

export const outputVsInputMeta = {
  id: 'OutputVsInputVideo',
  fps: 30,
  durationInFrames: 660, // 22s
  width: 1080,
  height: 1350, // 4:5 — feed LinkedIn/Instagram
  tags: [
    'formato:reel',
    'estrutura:loop',
    'estrutura:hook-invertido',
    'estrutura:payoff-concentrado',
    'i18n:pt-only',
    'serie:cli-ia',
    'par:carrossel-irmao',
  ] satisfies FormatTag[],
};

/** Carrossel-PDF do Dia 1 — composição dirigida por prop `slide` (peça irmã). */
export const outputVsInputCarouselMeta = {
  id: 'OutputVsInputCarousel',
  fps: 30,
  durationInFrames: 90, // still export; o frame é escolhido no comando
  width: 1080,
  height: 1350, // 4:5 (feed / PDF)
  slideCount: SLIDES.length,
  tags: [
    'formato:carrossel',
    'i18n:pt-only',
    'serie:cli-ia',
    'par:video-irmao',
  ] satisfies FormatTag[],
};
