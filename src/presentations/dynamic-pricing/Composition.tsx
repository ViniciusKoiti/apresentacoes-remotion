import { AbsoluteFill } from 'remotion';
import {
  SequenceBuilder,
  LocaleProvider,
  DEFAULT_LOCALE,
  type Locale,
} from '../../lib';
import { dictionaries } from './i18n';
import { theme } from './theme';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2Signals } from './scenes/Scene2Signals';
import { Scene3Demand } from './scenes/Scene3Demand';
import { Scene4Payoff } from './scenes/Scene4Payoff';
import { Scene5Contrast } from './scenes/Scene5Contrast';
import { Scene6Cta } from './scenes/Scene6Cta';
import { AudioTrack } from './AudioTrack';

// Preço dinâmico na venda de ingressos da Copa — peça irmã do TicketSalesVideo.
// Ator: "o preço de 1 ingresso" (token âmbar) que salta sozinho no hook, é
// puxado pelos sinais de demanda e TRAVA em verde no único ponto de receita
// máxima no payoff.
// Frame map (30fps, 840 frames = 28s):
//   hook      0– 90  (3s) → refresh: o preço salta R$350→R$620 sozinho ✗
//   signals  90–240  (5s) → 3 sinais (fila↑/estoque↓/ritmo↑) → motor de preço
//   demand  240–420  (6s) → curva de demanda decrescente (P↑⇒Q↓)
//   ── virada problema→solução: CORTE SECO no frame 420 (sem push) ──
//   payoff  420–600  (6s) → U invertido P×Q; bolinha assenta no pico verde, R$ 890
//   contrast 600–720 (4s) → preço fixo deixa dinheiro na mesa; cambista (roxo)
//   cta     720–840  (4s) → pergunta de 2 lados + fade pro loop
const SCENES = [
  { id: 'hook', durationSec: 3, component: <Scene1Hook /> },
  { id: 'signals', durationSec: 5, component: <Scene2Signals /> },
  { id: 'demand', durationSec: 6, component: <Scene3Demand /> },
  { id: 'payoff', durationSec: 6, component: <Scene4Payoff /> },
  { id: 'contrast', durationSec: 4, component: <Scene5Contrast /> },
  { id: 'cta', durationSec: 4, component: <Scene6Cta /> },
];

interface Props {
  /**
   * Liga a trilha embutida (regra 10). Ligado por padrão — renderiza já com
   * música (inclusive no Reel): tensão *slowed* sob o problema, corte seco +
   * drop no frame 420, riser 400–420. Só desligue se o dono pedir Reel mudo.
   */
  music?: boolean;
  /** Idioma do texto na tela. Áudio é agnóstico de idioma. Default: 'pt'. */
  locale?: Locale;
}

export const DynamicPricingVideo: React.FC<Props> = ({
  music = true,
  locale = DEFAULT_LOCALE,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <LocaleProvider locale={locale} dictionaries={dictionaries}>
        <SequenceBuilder scenes={SCENES} fps={30} />
        <AudioTrack music={music} />
      </LocaleProvider>
    </AbsoluteFill>
  );
};
