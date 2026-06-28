import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
  SceneSlide,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { RevenueCurve } from '../components/RevenueCurve';
import { useStrings, CURRENCY } from '../i18n';
import { theme } from '../theme';

const OPTIMAL = 890;
const SEATS = 78_838;
const SETTLE_AT = 100; // relativo à cena → ~frame 520 global (o pico)

/**
 * PAYOFF concentrado (diretriz 3) num beat só: a curva de RECEITA é um U
 * invertido (receita = P×Q — sobe, atinge o máximo, desce). O marcador varre e
 * ASSENTA no pico, trocando de âmbar p/ verde; o número-herói R$ 890 acende
 * verde no mesmo instante; a âncora concreta (78.838 lugares no Maracanã) fixa
 * a escala. Entra em CORTE SECO (sem enter-slide) — é a virada problema→solução
 * que casa com o drop musical (o riser/áudio entram depois, frames 400–420).
 */
export const Scene4Payoff: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  return (
    <SceneSlide exitAt={162}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.peak]} />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <CaptionText
            text={t.s4.title}
            size="title"
            delayIn={4}
            fitWidth={900}
          />

          <RevenueCurve
            mode="revenue"
            accent={theme.colors.hero}
            axisX={t.s3.axisPrice}
            axisY={t.s4.peak}
            delay={6}
            width={840}
            height={420}
            marker={{
              sweep: true,
              settleX: 0.5,
              color: theme.colors.hero,
              settleColor: theme.colors.peak,
              sweepStart: 40,
              settleAt: SETTLE_AT,
            }}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <NeonText
              text={`${CURRENCY[locale]} ${n(OPTIMAL)}`}
              fontSize={104}
              color={theme.colors.hero}
              emphasisColor={theme.colors.peak}
              emphasisAt={SETTLE_AT}
            />
            <CodeBadge
              value="P×Q"
              color={theme.colors.peak}
              fontSize={24}
              delay={SETTLE_AT}
            />
          </div>

          <CaptionText
            text={`${n(SEATS)} ${t.terms.seats} ${t.s4.stadium}`}
            size="body"
            delayIn={SETTLE_AT + 6}
            fitWidth={780}
            color={theme.colors.textSecondary}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
