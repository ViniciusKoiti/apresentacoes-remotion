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
import { Scene2Demand } from './scenes/Scene2Demand';
import { Scene3Queue } from './scenes/Scene3Queue';
import { Scene4Draw } from './scenes/Scene4Draw';
import { Scene5Lock } from './scenes/Scene5Lock';
import { Scene6Ttl } from './scenes/Scene6Ttl';
import { Scene7Cta } from './scenes/Scene7Cta';
import { AudioTrack } from './AudioTrack';

// Como funciona, por dentro, a venda de ingressos da Copa — engenharia de alta
// demanda. Ator: "1 pedido de ingresso" (token âmbar) que atravessa as cenas.
// Frame map (30fps, 780 frames = 26s):
//   hook    0– 60  (2s) → enxame afunda o servidor; ERRO 503 (problema)
//   demand 60–150  (3s) → 500.000 pedidos × 20.000 lugares (problema)
//   ── virada problema→solução: corte seco (sem push) ──
//   queue 150–270  (4s) → escudo na borda: Fila Virtual (foco dirigido)
//   draw  270–420  (5s) → sorteio anti-bot embaralha; herói sorteado
//   lock  420–570  (5s) → PAYOFF: 10.000 → 1, herói crava o Lock (verde)
//   ttl   570–690  (4s) → checkout com TTL; herói paga e vira QR
//   cta   690–780  (3s) → pergunta de 2 lados + fade pro loop
const SCENES = [
  { id: 'hook', durationSec: 2, component: <Scene1Hook /> },
  { id: 'demand', durationSec: 3, component: <Scene2Demand /> },
  { id: 'queue', durationSec: 4, component: <Scene3Queue /> },
  { id: 'draw', durationSec: 5, component: <Scene4Draw /> },
  { id: 'lock', durationSec: 5, component: <Scene5Lock /> },
  { id: 'ttl', durationSec: 4, component: <Scene6Ttl /> },
  { id: 'cta', durationSec: 3, component: <Scene7Cta /> },
];

interface Props {
  /**
   * Liga a trilha embutida (regra 10). Ligado por padrão — renderiza já com
   * música (inclusive no Reel): tensão sob o problema (overload/503), corte
   * seco + drop no frame 150 (demanda→fila). Só desligue se o dono pedir mudo.
   */
  music?: boolean;
  /** Idioma do texto na tela. Áudio é agnóstico de idioma. Default: 'pt'. */
  locale?: Locale;
}

export const TicketSalesVideo: React.FC<Props> = ({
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
