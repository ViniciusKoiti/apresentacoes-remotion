import type { FormatTag } from '../../lib/validation/tags';

export { WalDurabilityVideo } from './Composition';

/** Reel D5 — vídeo animado 4:5 (variante Reel 9:16 registrada no Root). */
export const walDurabilityMeta = {
  id: 'WalDurabilityVideo',
  fps: 30,
  durationInFrames: 900, // 30s
  width: 1080,
  height: 1350, // 4:5
  tags: [
    'formato:reel',
    'estrutura:hook-invertido',
    'estrutura:payoff-concentrado',
    'estrutura:loop',
    'i18n:i18n',
    'serie:banco-por-dentro',
    'par:carrossel-irmao',
  ] satisfies FormatTag[],
};
