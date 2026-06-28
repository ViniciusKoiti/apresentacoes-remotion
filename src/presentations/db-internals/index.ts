import type { FormatTag } from '../../lib/validation/tags';

export { DbInternalsVideo } from './Composition';

export const dbInternalsMeta = {
  id: 'DbInternalsVideo',
  fps: 30,
  durationInFrames: 900,
  width: 1080,
  height: 1350,
  tags: ['formato:reel', 'i18n:pt-only'] satisfies FormatTag[],
};
