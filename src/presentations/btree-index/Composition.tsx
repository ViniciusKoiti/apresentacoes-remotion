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
import { Scene1HookReframe } from './scenes/Scene1HookReframe';
import { Scene2Descent } from './scenes/Scene2Descent';
import { Scene3Payoff } from './scenes/Scene3Payoff';
import { Scene4Cta } from './scenes/Scene4Cta';

/**
 * Reel D9 — "B-Tree / O(log n)" (série "banco por dentro", Semana 2, "como o
 * dado é achado"). Entrega a promessa que o D5 (WAL) deixou no ar. Ator único:
 * a chave `id = 42` (token âmbar), perdida no full scan O(n) do hook, guiada
 * pela árvore ordenada, achada em 3 saltos (folha verde ✓, ctid → linha).
 *
 * v2 (cortado, 2026-07-03): 6→4 cenas, 30s→20s (600 frames). Hook+reframe
 * fundidos numa cena; ComplexityChart fora do payoff; trade-off do INSERT
 * removido. Virada/drop = CORTE SECO no frame 150 (cena 1→2). Trilha embutida
 * por padrão (regra 10) — inclusive na variante Reel.
 *
 * Variação de profundidade (movimento/variedade): 3D (hook+reframe) · 2.5D
 * (descida) · 3D (payoff) · 2D (CTA).
 */
const SCENES = [
  { id: 'hookReframe', durationSec: 5, component: <Scene1HookReframe /> }, // 0–149
  { id: 'descent', durationSec: 8, component: <Scene2Descent /> }, // 150–389
  { id: 'payoff', durationSec: 4, component: <Scene3Payoff /> }, // 390–509
  { id: 'cta', durationSec: 3, component: <Scene4Cta /> }, // 510–599
];

interface Props {
  /** Idioma do texto na tela. Default: 'pt'. */
  locale?: Locale;
  /** Trilha embutida. Default: true — renderiza já com música (regra 10). */
  music?: boolean;
}

export const BTreeIndexVideo: React.FC<Props> = ({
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
