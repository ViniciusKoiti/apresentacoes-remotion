import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Checkout } from './scenes/Scene2Checkout';
import { Scene3Partition } from './scenes/Scene3Partition';
import { Scene4Decision } from './scenes/Scene4Decision';
import { Scene5BankMatters } from './scenes/Scene5BankMatters';
import { Scene6Conclusion } from './scenes/Scene6Conclusion';

const SCENES = [
  { id: 'hook',        durationSec: 4,  component: <Scene1Hook /> },
  { id: 'checkout',    durationSec: 6,  component: <Scene2Checkout /> },
  { id: 'partition',   durationSec: 6,  component: <Scene3Partition /> },
  { id: 'decision',    durationSec: 6,  component: <Scene4Decision /> },
  { id: 'bank',        durationSec: 8,  component: <Scene5BankMatters /> },
  { id: 'conclusion',  durationSec: 4,  component: <Scene6Conclusion /> },
];

export const CheckoutCapVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack />
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
