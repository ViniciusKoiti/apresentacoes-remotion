import type { FormatTag } from '../../lib/validation/tags';

export { VectorDbPerformanceVideo } from './Composition';

export const vectorDbPerformanceMeta = {
  id: 'VectorDbPerformanceVideo',
  fps: 30,
  durationInFrames: 810, // 27 segundos
  width: 1080,
  height: 1350, // 4:5 para LinkedIn
  tags: [
    'formato:reel',
    'estrutura:loop',
    'estrutura:hook-invertido',
    'estrutura:payoff-concentrado',
    'i18n:i18n',
  ] satisfies FormatTag[],
};
