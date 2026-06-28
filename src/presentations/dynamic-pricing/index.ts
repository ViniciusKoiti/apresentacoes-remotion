import type { FormatTag } from '../../lib/validation/tags';

export { DynamicPricingVideo } from './Composition';
export { DynamicPricingCarousel, carouselSchema } from './Carousel';

export const dynamicPricingMeta = {
  id: 'DynamicPricingVideo',
  fps: 30,
  durationInFrames: 840, // 28s
  width: 1080,
  height: 1350, // 4:5 — feed LinkedIn/Instagram
  tags: [
    'formato:reel',
    'estrutura:loop',
    'estrutura:payoff-concentrado',
    'i18n:i18n',
    'serie:copa',
    'par:carrossel-irmao',
  ] satisfies FormatTag[],
};

// Carrossel-PDF irmão (série Copa) — dirigido por prop `slide` (0–6) + `locale`.
// durationInFrames pequeno: cada slide é estático, o still é capturado num frame
// já assentado (~60).
export const dynamicPricingCarouselMeta = {
  id: 'DynamicPricingCarousel',
  fps: 30,
  durationInFrames: 90,
  width: 1080,
  height: 1350,
  tags: [
    'formato:carrossel',
    'i18n:i18n',
    'serie:copa',
    'par:video-irmao',
  ] satisfies FormatTag[],
};
