import { SLIDES } from './Carousel';
import type { FormatTag } from '../../lib/validation/tags';

export { EntendendoBuscaBinariaVideo } from './Composition';
export {
  EntendendoBuscaBinariaCarousel,
  carouselSchema,
  SLIDES,
} from './Carousel';

export const entendendoBuscaBinariaMeta = {
  id: 'EntendendoBuscaBinariaVideo',
  fps: 30,
  durationInFrames: 570, // 19 segundos
  width: 1080,
  height: 1920, // 9:16 nativo — Short de YouTube
  tags: [
    'formato:reel',
    'estrutura:loop',
    'estrutura:hook-invertido',
    'estrutura:payoff-concentrado',
    'i18n:i18n',
  ] satisfies FormatTag[],
};

/** Carrossel-PDF irmão (LinkedIn, 4:5) — dirigido por prop `slide` + `locale`. */
export const entendendoBuscaBinariaCarouselMeta = {
  id: 'EntendendoBuscaBinariaCarousel',
  fps: 30,
  durationInFrames: 90, // still export; o frame é escolhido no comando
  width: 1080,
  height: 1350, // 4:5 (feed / PDF)
  slideCount: SLIDES.length,
  tags: [
    'formato:carrossel',
    'i18n:i18n',
    'par:video-irmao',
  ] satisfies FormatTag[],
};
