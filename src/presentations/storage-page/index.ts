import { SLIDES } from './Carousel';

export { StoragePageVideo } from './Composition';
export { StoragePageCarousel, carouselSchema, SLIDES } from './Carousel';

/** Reel D2 — vídeo animado 4:5 (variante Reel 9:16 registrada no Root). */
export const storagePageMeta = {
  id: 'StoragePageVideo',
  fps: 30,
  durationInFrames: 900, // 30s
  width: 1080,
  height: 1350, // 4:5
};

/** Carrossel-PDF do Dia 1 — composição dirigida por prop `slide`. */
export const storagePageCarouselMeta = {
  id: 'StoragePageCarousel',
  fps: 30,
  durationInFrames: 90, // still export; o frame é escolhido no comando
  width: 1080,
  height: 1350, // 4:5 (feed / PDF)
  slideCount: SLIDES.length,
};
