import type { FormatTag } from '../../lib/validation/tags';

export { CapDatabaseChoiceVideo } from './Composition';

export const capDatabaseChoiceMeta = {
  id: 'CapDatabaseChoiceVideo',
  fps: 30,
  durationInFrames: 900, // 30 seconds
  width: 1080,
  height: 1350,
  tags: ['formato:reel', 'i18n:pt-only'] satisfies FormatTag[],
};
