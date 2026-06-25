import { SLIDES } from './Carousel';

export { OutputVsInputVideo } from './Composition';
export { OutputVsInputCarousel, carouselSchema, SLIDES } from './Carousel';

export const outputVsInputMeta = {
  id: 'OutputVsInputVideo',
  fps: 30,
  durationInFrames: 660, // 22s
  width: 1080,
  height: 1350, // 4:5 — feed LinkedIn/Instagram
};

/** Carrossel-PDF do Dia 1 — composição dirigida por prop `slide` (peça irmã). */
export const outputVsInputCarouselMeta = {
  id: 'OutputVsInputCarousel',
  fps: 30,
  durationInFrames: 90, // still export; o frame é escolhido no comando
  width: 1080,
  height: 1350, // 4:5 (feed / PDF)
  slideCount: SLIDES.length,
};
