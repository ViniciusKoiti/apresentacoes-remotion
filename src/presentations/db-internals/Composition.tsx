import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { SceneAcidOverview } from './scenes/SceneAcidOverview';
import { SceneAtomicity } from './scenes/SceneAtomicity';
import { SceneConsistency } from './scenes/SceneConsistency';
import { SceneIsolation } from './scenes/SceneIsolation';
import { SceneDurability } from './scenes/SceneDurability';
import { Scene6Conclusion } from './scenes/Scene6Conclusion';

// Roteiro enxuto 100% ACID: overview + uma frase por letra + conclusão. Sem código.
// Frame map (30fps):
//   overview      0– 119  (4s)   → ACID = 4 promessas
//   atomicity   120– 284  (5.5s) → A · tudo ou nada
//   consistency 285– 449  (5.5s) → C · regras sempre válidas
//   isolation   450– 614  (5.5s) → I · sem interferência
//   durability  615– 779  (5.5s) → D · gravado para sempre
//   conclusion  780– 899  (4s)   → ACID é confiança, não velocidade
//   Total: 30s = 900 frames

const SCENES = [
  { id: 'overview',    durationSec: 4,   component: <SceneAcidOverview /> },
  { id: 'atomicity',   durationSec: 5.5, component: <SceneAtomicity /> },
  { id: 'consistency', durationSec: 5.5, component: <SceneConsistency /> },
  { id: 'isolation',   durationSec: 5.5, component: <SceneIsolation /> },
  { id: 'durability',  durationSec: 5.5, component: <SceneDurability /> },
  { id: 'conclusion',  durationSec: 4,   component: <Scene6Conclusion /> },
];

export const DbInternalsVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack />
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
