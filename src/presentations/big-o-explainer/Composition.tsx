import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { Scene1Entry } from './scenes/Scene1Entry';
import { Scene2Access } from './scenes/Scene2Access';
import { Scene3Curves } from './scenes/Scene3Curves';
import { Scene4Payoff } from './scenes/Scene4Payoff';
import { Scene5Cta } from './scenes/Scene5Cta';

// B-roll de "talking-head + motion graphics" sobre Big O. Sem áudio (a narração
// entra na montagem). Ator único: a fila de caixas `n`, que atravessa as cenas.
// Frame map (30fps), total 720 frames (24s):
//   entry    0– 149 (5s)   → fila n cresce 8→64 + selo "n = tamanho da entrada"
//   access 150– 299 (5s)   → O(1) acesso direto × O(n) varredura na MESMA fila
//   curves 300– 479 (6s)   → ComplexityChart: O(1)/O(log n)/O(n)/O(n²)
//   payoff 480– 629 (5s)   → n=1.000.000 → 20 · 1.000.000 · 1.000.000.000.000
//   cta    630– 719 (3s)   → "Qual Big O te pega de surpresa?" + fade pro loop

const SCENES = [
  { id: 'entry', durationSec: 5, component: <Scene1Entry /> },
  { id: 'access', durationSec: 5, component: <Scene2Access /> },
  { id: 'curves', durationSec: 6, component: <Scene3Curves /> },
  { id: 'payoff', durationSec: 5, component: <Scene4Payoff /> },
  { id: 'cta', durationSec: 3, component: <Scene5Cta /> },
];

export const BigOExplainerVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
