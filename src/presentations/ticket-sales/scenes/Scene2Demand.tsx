import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  BarChart,
  SceneSlide,
  HeroToken,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const REQUESTS = 500_000;
const SEATS = 20_000;

/**
 * A demanda é absurdamente desproporcional: meio milhão de pedidos para vinte
 * mil lugares. Duas barras (BarChart, count-up) deixam a escala VISÍVEL — a de
 * lugares vira um traço minúsculo. O ator-herói reaparece como "1 desses
 * 500.000". Última cena da fase do problema → corte seco para a solução (sem
 * exit-slide aqui).
 */
export const Scene2Demand: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  return (
    <SceneSlide enter>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.danger]} />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          <CaptionText
            text={`${n(REQUESTS)} ${t.reqLabel} · ${n(SEATS)} ${t.seatLabel}`}
            size="title"
            delayIn={6}
            fitWidth={940}
          />

          <BarChart
            width={760}
            height={360}
            bars={[
              {
                label: t.reqLabel,
                value: REQUESTS,
                color: theme.colors.danger,
              },
              { label: t.seatLabel, value: SEATS, color: theme.colors.queue },
            ]}
            showValues={false}
            delay={18}
            stagger={10}
            maxBarThickness={150}
            labelSize={26}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <HeroToken size={40} delay={36} />
            <CodeBadge
              value={`${t.actor} = 1 / ${n(REQUESTS)}`}
              color={theme.colors.hero}
              fontSize={20}
              delay={40}
            />
          </div>
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
