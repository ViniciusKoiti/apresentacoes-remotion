import type { FormatTag } from '../../lib/validation/tags';

export { CheckoutCapVideo } from './Composition';

export const checkoutCapMeta = {
  id: 'CheckoutCapVideo',
  fps: 30,
  durationInFrames: 1020, // 34 seconds
  width: 1080,
  height: 1350,
  tags: ['formato:reel', 'i18n:pt-only'] satisfies FormatTag[],
};
