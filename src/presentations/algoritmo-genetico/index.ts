import type { FormatTag } from '../../lib/validation/tags';

export { AlgoritmoGeneticoVideo } from './Composition';

export const algoritmoGeneticoMeta = {
  id: 'AlgoritmoGeneticoVideo',
  fps: 30,
  durationInFrames: 900, // 30s
  width: 1080,
  height: 1350,
  tags: [
    'formato:reel',
    'estrutura:loop',
    'estrutura:hook-invertido',
    'estrutura:payoff-concentrado',
    'i18n:pt-only',
  ] satisfies FormatTag[],
};
