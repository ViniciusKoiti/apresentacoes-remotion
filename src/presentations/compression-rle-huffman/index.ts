import type { FormatTag } from '../../lib/validation/tags';

export { CompressionRleHuffmanVideo } from './Composition';

/** Reel "compressão: RLE × Huffman" — vídeo 4:5 (variante Reel 9:16 no Root). */
export const compressionRleHuffmanMeta = {
  id: 'CompressionRleHuffmanVideo',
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
  ] satisfies FormatTag[],
};
