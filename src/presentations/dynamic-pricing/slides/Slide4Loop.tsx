import { FiRefreshCw } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { RevenueCurve } from '../components/RevenueCurve';
import { useStrings, CURRENCY } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;
const OPTIMAL = 890;
const SETTLE_AT = 34; // assentado bem antes do frame de captura (~60)

/**
 * Slide 4 (estático) — Ideia 2: o loop de otimização. O motor ajusta P, mede
 * conversão e reestima `R = P×Q`, perseguindo `dR/dP = 0` (explore↔exploit,
 * bandit). Reuso da `<RevenueCurve mode="revenue">` do vídeo: o token âmbar
 * varre o U invertido e ASSENTA no pico verde — `R$ 890`. Ícone de loop
 * (FiRefreshCw) marca a iteração.
 */
export const Slide4Loop: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.peak]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              fontSize: 38,
              color: C.peak,
              display: 'flex',
              filter: `drop-shadow(0 0 10px ${C.peak}aa)`,
            }}
          >
            <FiRefreshCw />
          </span>
          <CaptionText
            text={t.carousel.c4.title}
            size="title"
            delayIn={2}
            fitWidth={860}
            color={C.textPrimary}
          />
        </div>

        <RevenueCurve
          mode="revenue"
          accent={C.hero}
          axisX={t.s3.axisPrice}
          axisY={t.s4.peak}
          delay={4}
          width={820}
          height={400}
          marker={{
            sweep: true,
            settleX: 0.5,
            color: C.hero,
            settleColor: C.peak,
            sweepStart: 8,
            settleAt: SETTLE_AT,
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <NeonText
            text={`${CURRENCY[locale]} ${n(OPTIMAL)}`}
            fontSize={88}
            color={C.hero}
            emphasisColor={C.peak}
            emphasisAt={SETTLE_AT}
          />
          <CodeBadge
            value="dR/dP = 0"
            color={C.peak}
            fontSize={24}
            delay={SETTLE_AT}
          />
        </div>

        <CaptionText
          text={t.carousel.c4.sub}
          size="body"
          delayIn={SETTLE_AT + 4}
          fitWidth={960}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};
