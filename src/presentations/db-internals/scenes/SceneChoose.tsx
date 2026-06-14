import { interpolate, useCurrentFrame } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  AnimatedCard,
  useStagger,
} from '../../../lib';

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';

const ACID_COLOR = '#38bdf8';
const BASE_COLOR = '#a78bfa';

const ACID_CASES = ['Dinheiro', 'Estoque', 'Reservas'];
const BASE_CASES = ['Feed', 'Carrinho', 'Métricas', 'Logs'];

function UseCaseList({
  title,
  cases,
  color,
  delays,
}: {
  title: string;
  cases: string[];
  color: string;
  delays: number[];
}) {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <span
        style={{
          fontSize: 26,
          fontWeight: 800,
          color,
          fontFamily: MONO,
          letterSpacing: '0.08em',
        }}
      >
        {title}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {cases.map((c, i) => {
          const f = Math.max(0, frame - delays[i]);
          const opacity = interpolate(f, [0, 14], [0, 1], {
            extrapolateRight: 'clamp',
          });
          const translateX = interpolate(f, [0, 14], [-12, 0], {
            extrapolateRight: 'clamp',
          });
          return (
            <span
              key={c}
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: '#f5f7fa',
                fontFamily: FONT,
                opacity,
                transform: `translateX(${translateX}px)`,
              }}
            >
              • {c}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export const SceneChoose: React.FC = () => {
  const acidDelays = useStagger(ACID_CASES.length, 8, 14);
  const baseDelays = useStagger(BASE_CASES.length, 8, 30);

  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="Então qual escolher?"
        size="title"
        align="center"
        delayIn={0}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 32,
          width: '100%',
        }}
      >
        <AnimatedCard
          delay={8}
          accentColor={ACID_COLOR}
          width={400}
          style={{ padding: '28px 32px' }}
        >
          <UseCaseList
            title="ACID"
            cases={ACID_CASES}
            color={ACID_COLOR}
            delays={acidDelays}
          />
        </AnimatedCard>

        <AnimatedCard
          delay={20}
          accentColor={BASE_COLOR}
          width={400}
          style={{ padding: '28px 32px' }}
        >
          <UseCaseList
            title="BASE"
            cases={BASE_CASES}
            color={BASE_COLOR}
            delays={baseDelays}
          />
        </AnimatedCard>
      </div>

      <CaptionText
        text="Não existe certo. Existe o que você não pode perder."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={68}
      />
    </SceneLayout>
  );
};
