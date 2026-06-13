import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2Failure } from './scenes/Scene2Failure';
import { Scene3Working } from './scenes/Scene3Working';
import { Scene4Partition } from './scenes/Scene4Partition';
import { Scene5Tradeoffs } from './scenes/Scene5Tradeoffs';
import { Scene6Cap } from './scenes/Scene6Cap';

const SCENES = [
  { id: 'intro',     durationSec: 4,  component: <Scene1Intro /> },
  { id: 'failure',   durationSec: 4,  component: <Scene2Failure /> },
  { id: 'working',   durationSec: 5,  component: <Scene3Working /> },
  { id: 'partition', durationSec: 5,  component: <Scene4Partition /> },
  { id: 'tradeoffs', durationSec: 7,  component: <Scene5Tradeoffs /> },
  { id: 'cap',       durationSec: 5,  component: <Scene6Cap /> },
];

export const CapDatabaseChoiceVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack />
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
