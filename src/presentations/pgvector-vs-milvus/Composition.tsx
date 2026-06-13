import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Architecture } from './scenes/Scene2Architecture';
import { Scene3Query } from './scenes/Scene3Query';
import { Scene4Scale } from './scenes/Scene4Scale';
import { Scene5Tradeoff } from './scenes/Scene5Tradeoff';
import { Scene6Conclusion } from './scenes/Scene6Conclusion';

const SCENES = [
  { id: 'hook',         durationSec: 4, component: <Scene1Hook /> },
  { id: 'architecture', durationSec: 6, component: <Scene2Architecture /> },
  { id: 'query',        durationSec: 5, component: <Scene3Query /> },
  { id: 'scale',        durationSec: 6, component: <Scene4Scale /> },
  { id: 'tradeoff',     durationSec: 5, component: <Scene5Tradeoff /> },
  { id: 'conclusion',   durationSec: 4, component: <Scene6Conclusion /> },
];

export const PgvectorVsMilvusVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack />
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
