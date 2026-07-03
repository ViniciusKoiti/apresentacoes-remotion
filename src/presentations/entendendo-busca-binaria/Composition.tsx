import { AbsoluteFill } from 'remotion';
import {
  SequenceBuilder,
  SceneBackground,
  LocaleProvider,
  DEFAULT_LOCALE,
  type Locale,
} from '../../lib';
import { dictionaries } from './i18n';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Binary } from './scenes/Scene2Binary';
import { Scene3Payoff } from './scenes/Scene3Payoff';
import { Scene4Cta } from './scenes/Scene4Cta';

/**
 * Short Cap 1 — Busca Binária + Big O ("Entendendo Algoritmos").
 * Formato nativo 9:16 (1080×1920). Ator único: `root` (<Unit>), que muda de
 * estado por cena (procurando → pensando → achou). i18n pt/en/es; áudio
 * agnóstico de idioma.
 */
const SCENES = [
  { id: 'hook', durationSec: 4, component: <Scene1Hook /> },
  { id: 'binary', durationSec: 7, component: <Scene2Binary /> },
  { id: 'payoff', durationSec: 5, component: <Scene3Payoff /> },
  { id: 'cta', durationSec: 3, component: <Scene4Cta /> },
];

interface Props {
  /** Trilha de fundo embutida. Default: true (regra 10). */
  music?: boolean;
  /** Idioma do texto na tela. Áudio é idêntico em todos. Default: 'pt'. */
  locale?: Locale;
}

export const EntendendoBuscaBinariaVideo: React.FC<Props> = ({
  music = true,
  locale = DEFAULT_LOCALE,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack music={music} />
      <SceneBackground variant="grid" accents={[theme.colors.space]} />
      <LocaleProvider locale={locale} dictionaries={dictionaries}>
        <SequenceBuilder scenes={SCENES} fps={30} />
      </LocaleProvider>
    </AbsoluteFill>
  );
};
