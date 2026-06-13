import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Population } from './scenes/Scene2Population';
import { Scene3Selection } from './scenes/Scene3Selection';
import { Scene4Crossover } from './scenes/Scene4Crossover';
import { Scene5Convergence } from './scenes/Scene5Convergence';
import { Scene6Cta } from './scenes/Scene6Cta';

// Frame map (30fps):
//   hook         0– 119  (4s)    → força bruta explode → alvo
//   population 120– 284  (5.5s)  → palpites aleatórios
//   selection  285– 434  (5s)    → seleciona os 2 melhores
//   crossover  435– 614  (6s)    → cruza pais + muta
//   converge   615– 794  (6s)    → fitness sobe / payoff
//   cta        795– 899  (3.5s)  → pergunta + fade
//   Total: 30s = 900 frames
const SCENES = [
  { id: 'hook',       durationSec: 4,   component: <Scene1Hook /> },
  { id: 'population', durationSec: 5.5, component: <Scene2Population /> },
  { id: 'selection',  durationSec: 5,   component: <Scene3Selection /> },
  { id: 'crossover',  durationSec: 6,   component: <Scene4Crossover /> },
  { id: 'converge',   durationSec: 6,   component: <Scene5Convergence /> },
  { id: 'cta',        durationSec: 3.5, component: <Scene6Cta /> },
];

export const AlgoritmoGeneticoVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
