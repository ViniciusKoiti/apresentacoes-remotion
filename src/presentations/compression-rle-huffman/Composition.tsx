import { AbsoluteFill } from 'remotion';
import {
  SequenceBuilder,
  LocaleProvider,
  DEFAULT_LOCALE,
  type Locale,
} from '../../lib';
import { dictionaries } from './i18n';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Compare } from './scenes/Scene2Compare';
import { Scene5Cta } from './scenes/Scene5Cta';

/**
 * Reel "compressão: RLE × Huffman" — intuição visual + por que dá esse
 * resultado. Ator único: a MESMA mensagem `AAAAA BBB CC` (5 A's, 3 B's, 2 C's),
 * que nasce vermelha/"gorda" (cada char = 1 byte) e se divide em DOIS caminhos
 * comparados AO VIVO, lado a lado (RLE × Huffman), com o payoff quantificado na
 * mesma tela.
 *
 * 30s a 30fps = 900 frames. TRÊS cenas: hook → comparação lado a lado → CTA.
 * Virada hook→comparação = CORTE SECO + drop @120. Trilha embutida por padrão
 * (regra 10) — gate `music`.
 */
const SCENES = [
  { id: 'hook', durationSec: 4, component: <Scene1Hook /> }, // 0–119
  { id: 'compare', durationSec: 22, component: <Scene2Compare /> }, // 120–779
  { id: 'cta', durationSec: 4, component: <Scene5Cta /> }, // 780–899
];

interface Props {
  /** Idioma do texto na tela. Default: 'pt'. */
  locale?: Locale;
  /** Trilha embutida. Default: true — renderiza já com música (regra 10). */
  music?: boolean;
}

export const CompressionRleHuffmanVideo: React.FC<Props> = ({
  locale = DEFAULT_LOCALE,
  music = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack music={music} />
      <LocaleProvider locale={locale} dictionaries={dictionaries}>
        <SequenceBuilder scenes={SCENES} fps={30} />
      </LocaleProvider>
    </AbsoluteFill>
  );
};
