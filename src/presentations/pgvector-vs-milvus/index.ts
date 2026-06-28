import type { FormatTag } from '../../lib/validation/tags';

export { PgvectorVsMilvusVideo } from './Composition';

export const pgvectorVsMilvusMeta = {
  id: 'PgvectorVsMilvusVideo',
  fps: 30,
  durationInFrames: 900, // 30 segundos
  width: 1080,
  height: 1350, // 4:5 para LinkedIn
  tags: [
    'formato:reel',
    'estrutura:loop',
    'estrutura:hook-invertido',
    'estrutura:payoff-concentrado',
    'i18n:pt-only',
  ] satisfies FormatTag[],
};
