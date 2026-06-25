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
import { Scene2ReadBlock } from './scenes/Scene2ReadBlock';
import { Scene3Anatomy } from './scenes/Scene3Anatomy';
import { Scene4Heap } from './scenes/Scene4Heap';
import { Scene5Ctid } from './scenes/Scene5Ctid';
import { Scene6Index } from './scenes/Scene6Index';
import { Scene7Cta } from './scenes/Scene7Cta';

/**
 * Reel D2 — "Seu SELECT não lê o disco inteiro. Entenda a página de 8 KB."
 * Ator único: a página de 8 KB (`<StoragePage>`), que atravessa os 7 beats.
 * Trilha embutida por padrão (reuso slowed da série; ver AudioTrack) — o vídeo
 * renderiza JÁ COM música, inclusive na variante Reel.
 *
 * 30s a 30fps = 900 frames. Mapa de cenas no CLAUDE.md.
 */
const SCENES = [
  { id: 'hook', durationSec: 4, component: <Scene1Hook /> }, // 0–119
  { id: 'read', durationSec: 4, component: <Scene2ReadBlock /> }, // 120–239
  { id: 'anatomy', durationSec: 5, component: <Scene3Anatomy /> }, // 240–389
  { id: 'heap', durationSec: 4, component: <Scene4Heap /> }, // 390–509
  { id: 'ctid', durationSec: 5, component: <Scene5Ctid /> }, // 510–659
  { id: 'index', durationSec: 4, component: <Scene6Index /> }, // 660–779
  { id: 'cta', durationSec: 4, component: <Scene7Cta /> }, // 780–899
];

interface Props {
  /** Idioma do texto na tela. Default: 'pt'. */
  locale?: Locale;
  /** Trilha embutida. Default: true — renderiza já com música (regra do repo). */
  music?: boolean;
}

export const StoragePageVideo: React.FC<Props> = ({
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
