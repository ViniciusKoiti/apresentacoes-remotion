import { AbsoluteFill } from 'remotion';
import { SequenceBuilder } from '../../lib';
import { theme } from './theme';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Input } from './scenes/Scene2Input';
import { Scene3Output } from './scenes/Scene3Output';
import { Scene4Table } from './scenes/Scene4Table';
import { Scene5Takeaway } from './scenes/Scene5Takeaway';
import { AudioTrack } from './AudioTrack';

// Por que a IA cobra ~5× mais por token de OUTPUT que de INPUT.
// Ator: 1 request que se parte em pergunta (barata) e resposta (cara).
// Frame map (30fps):
//   hook       0– 104  (3.5s) → "1 request" se parte; $ input × output 5×; "5×" acende
//   input    105– 269  (5.5s) → ler = 1 passe paralelo, tudo de uma vez (barato)
//   output   270– 479  (7s)   → escrever = N passes sequenciais, 1 token por vez (caro)
//   table    480– 599  (4s)   → BarChart: output sempre 5× input (Haiku/Sonnet/Opus)
//   takeaway 600– 659  (2s)   → "a resposta é onde mora a conta" + fade pro loop
//   Total: 22s = 660 frames
const SCENES = [
  { id: 'hook', durationSec: 3.5, component: <Scene1Hook /> },
  { id: 'input', durationSec: 5.5, component: <Scene2Input /> },
  { id: 'output', durationSec: 7, component: <Scene3Output /> },
  { id: 'table', durationSec: 4, component: <Scene4Table /> },
  { id: 'takeaway', durationSec: 2, component: <Scene5Takeaway /> },
];

interface Props {
  /**
   * Liga a trilha embutida (regra 10). Ponto de extensão para o sonoplasta —
   * o AudioTrack ainda não existe; quando entrar, deve ser gated por esta prop.
   * Default true (renderiza já com música — não entregar MP4 mudo).
   */
  music?: boolean;
}

export const OutputVsInputVideo: React.FC<Props> = ({ music = true }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      {music && <AudioTrack />}
      <SequenceBuilder scenes={SCENES} fps={30} />
    </AbsoluteFill>
  );
};
