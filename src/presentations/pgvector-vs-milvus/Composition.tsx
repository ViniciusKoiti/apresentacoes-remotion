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

// Frame map (30fps) — virada problema→solução no frame 450 (corte seco + drop):
//   hook         0–119    dor: 1 nó suando sob carga vetorial → a pergunta
//   architecture 120–299  extensão única vs cluster
//   query        300–449  SQL <=> vs API  (tension cobre 0–449)
//   scale        450–629  TURN: 1M→1B, nó único racha → shards (DROP no 450)
//   payoff       630–779  trade-off decisivo (ToolCards)
//   cta          780–899  pergunta de 2 lados + fade pro loop
const SCENES = [
  { id: 'hook',         durationSec: 4, component: <Scene1Hook /> },
  { id: 'architecture', durationSec: 6, component: <Scene2Architecture /> },
  { id: 'query',        durationSec: 5, component: <Scene3Query /> },
  { id: 'scale',        durationSec: 6, component: <Scene4Scale /> },
  { id: 'payoff',       durationSec: 5, component: <Scene5Tradeoff /> },
  { id: 'cta',          durationSec: 4, component: <Scene6Conclusion /> },
];

interface Props {
  /** Trilha de fundo embutida. Desligar na variante Reel. Default: true. */
  music?: boolean;
}

export const PgvectorVsMilvusVideo: React.FC<Props> = ({ music = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack music={music} />
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
