import { AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  Unit,
  PayoffReveal,
  ComplexityChart,
  CodeBadge,
  CameraRig,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * Payoff concentrado num beat só: o gráfico O(n) (vermelho, explode) × O(log n)
 * (verde, quase plano) e o contraste-herói `1.000.000.000 → 30` na mesma tela.
 * `root` acende em verde (achou).
 */
export const Scene3Payoff: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();

  return (
    <SceneLayout justify="center" bg="transparent">
      {/* push-in por cena (movimento de série; frame reinicia a cada Sequence) */}
      <CameraRig zoom={0.11} rampFrames={150}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 40,
            padding: '0 70px',
          }}
        >
          <CaptionText
            text={t.payoff.title}
            size="title"
            delayIn={0}
            fitWidth={920}
            color={theme.colors.fast}
          />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <ComplexityChart
              curves={[
                { fn: 'O(n)', color: theme.colors.slow, delay: 10 },
                { fn: 'O(log n)', color: theme.colors.fast, delay: 28 },
              ]}
              width={820}
              height={460}
              nMax={30}
              yRef="O(n)"
              xLabel="n"
              yLabel={t.payoff.stepsAxis}
              id="bb-chart"
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 48,
              position: 'relative',
              zIndex: 1,
            }}
          >
            <Unit size={150} state="achou" delay={60} />
            <PayoffReveal
              oldValue={(1_000_000_000).toLocaleString(INTL_LOCALE[locale])}
              newValue={`30 ${t.payoff.stepsAxis}`}
              delay={66}
              oldColor={theme.colors.slow}
              newColor={theme.colors.fast}
              strikeColor={theme.colors.slow}
              fontSize={42}
            />
          </div>

          <CodeBadge
            value={t.payoff.note}
            color={theme.colors.target}
            delay={92}
            fontSize={30}
          />
        </AbsoluteFill>
      </CameraRig>
    </SceneLayout>
  );
};
