import { AbsoluteFill } from 'remotion';
import {
  SequenceBuilder,
  LocaleProvider,
  DEFAULT_LOCALE,
  type Locale,
} from '../../lib';
import { strings } from './i18n';
import { theme } from './theme';
import { AudioTrack } from './AudioTrack';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Wal } from './scenes/Scene2Wal';
import { Scene3TwoWrites } from './scenes/Scene3TwoWrites';
import { Scene4Replay } from './scenes/Scene4Replay';
import { Scene5Pitr } from './scenes/Scene5Pitr';
import { Scene6Cta } from './scenes/Scene6Cta';

/**
 * Reel D5 — "WAL / durabilidade" (série "banco por dentro", Semana 1, fecha o
 * andar "onde o dado mora"). Ator único: a escrita confirmada (token âmbar),
 * que morre na RAM no crash, se desdobra no WAL e ressuscita verde pelo replay.
 *
 * 30s a 30fps = 900 frames. Virada/drop = CORTE SECO no frame 450 (cena 4).
 * Trilha embutida por padrão (regra 10) — inclusive na variante Reel.
 */
const SCENES = [
  { id: 'hook', durationSec: 4, component: <Scene1Hook /> }, // 0–119
  { id: 'wal', durationSec: 6, component: <Scene2Wal /> }, // 120–299
  { id: 'twoWrites', durationSec: 5, component: <Scene3TwoWrites /> }, // 300–449
  { id: 'replay', durationSec: 6, component: <Scene4Replay /> }, // 450–629
  { id: 'pitr', durationSec: 5, component: <Scene5Pitr /> }, // 630–779
  { id: 'cta', durationSec: 4, component: <Scene6Cta /> }, // 780–899
];

interface Props {
  /** Idioma do texto na tela. Default: 'pt'. */
  locale?: Locale;
  /** Trilha embutida. Default: true — renderiza já com música (regra 10). */
  music?: boolean;
}

export const WalDurabilityVideo: React.FC<Props> = ({
  locale = DEFAULT_LOCALE,
  music = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <AudioTrack music={music} />
      <LocaleProvider locale={locale} dictionaries={strings}>
        <SequenceBuilder scenes={SCENES} fps={30} />
      </LocaleProvider>
    </AbsoluteFill>
  );
};
