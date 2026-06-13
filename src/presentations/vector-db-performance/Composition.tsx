import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Embeddings } from './scenes/Scene2Embeddings';
import { Scene3BruteForce } from './scenes/Scene3BruteForce';
import { Scene4Hnsw } from './scenes/Scene4Hnsw';
import { Scene5Tradeoff } from './scenes/Scene5Tradeoff';
import { Scene6Cta } from './scenes/Scene6Cta';

const SCENES = [
  { id: 'hook',       durationSec: 3, component: <Scene1Hook /> },
  { id: 'embeddings', durationSec: 5, component: <Scene2Embeddings /> },
  { id: 'bruteforce', durationSec: 6, component: <Scene3BruteForce /> },
  { id: 'hnsw',       durationSec: 6, component: <Scene4Hnsw /> },
  { id: 'tradeoff',   durationSec: 5, component: <Scene5Tradeoff /> },
  { id: 'cta',        durationSec: 2, component: <Scene6Cta /> },
];

interface Props {
  /** Trilha de fundo embutida. Desligar na variante Reel. Default: true. */
  music?: boolean;
}

export const VectorDbPerformanceVideo: React.FC<Props> = ({ music = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack music={music} />
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
