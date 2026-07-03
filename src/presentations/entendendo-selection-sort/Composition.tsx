import { AbsoluteFill } from 'remotion';
import { SequenceBuilder, SceneBackground } from '../../lib';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Mechanic } from './scenes/Scene2Mechanic';
import { Scene3Payoff } from './scenes/Scene3Payoff';
import { Scene4Cta } from './scenes/Scene4Cta';

/**
 * Short Cap 2 — Selection Sort ("Entendendo Algoritmos"). Formato nativo 9:16
 * (1080×1920), 19s. Ator único: `root` (<Unit>), que muda de estado por cena
 * (pensando → procurando → achou). Herói: o array-playlist (<MemoryStrip>).
 * Movimento: kit 2.5D (CameraRig/Tilt2p5D/LightSweep). INGLÊS-only por enquanto
 * (strings em `strings.ts`); áudio agnóstico de idioma.
 */
const SCENES = [
  { id: 'hook', durationSec: 4, component: <Scene1Hook /> },
  { id: 'mechanic', durationSec: 8, component: <Scene2Mechanic /> },
  { id: 'payoff', durationSec: 4.5, component: <Scene3Payoff /> },
  { id: 'cta', durationSec: 2.5, component: <Scene4Cta /> },
];

interface Props {
  /** Trilha de fundo embutida. Default: true (regra 10). */
  music?: boolean;
}

export const EntendendoSelectionSortVideo: React.FC<Props> = ({
  music = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack music={music} />
      <SceneBackground variant="grid" accents={[theme.colors.array]} />
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
