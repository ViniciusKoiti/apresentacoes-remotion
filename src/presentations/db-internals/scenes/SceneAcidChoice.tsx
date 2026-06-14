import { interpolate, useCurrentFrame } from 'remotion';
import { SceneLayout, CaptionText, AnimatedCard } from '../../../lib';

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';

const ACID_COLOR = '#38bdf8';
const PG_COLOR = '#336791';
const MY_COLOR = '#4479A1';

const CASES = ['Dinheiro', 'Estoque', 'Reservas', 'Pagamentos'];

function Chip({ label, delay }: { label: string; delay: number }) {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const opacity = interpolate(f, [0, 14], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(f, [0, 14], [0.85, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <span
      style={{
        fontSize: 24,
        fontWeight: 700,
        color: '#f5f7fa',
        fontFamily: FONT,
        background: 'rgba(56,189,248,0.12)',
        border: `1px solid ${ACID_COLOR}55`,
        borderRadius: 10,
        padding: '10px 20px',
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {label}
    </span>
  );
}

export const SceneAcidChoice: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="Quando o dado não pode estar errado:"
        size="title"
        align="center"
        delayIn={0}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 16,
            justifyContent: 'center',
            maxWidth: 760,
          }}
        >
          {CASES.map((c, i) => (
            <Chip key={c} label={c} delay={10 + i * 8} />
          ))}
        </div>

        <AnimatedCard
          delay={52}
          accentColor={ACID_COLOR}
          width={620}
          style={{ padding: '26px 32px' }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: 20, color: '#aab2c0', fontFamily: FONT }}>
              você escolhe um banco ACID
            </span>
            <div style={{ display: 'flex', gap: 28 }}>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: PG_COLOR,
                  fontFamily: MONO,
                }}
              >
                PostgreSQL
              </span>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: MY_COLOR,
                  fontFamily: MONO,
                }}
              >
                MySQL
              </span>
            </div>
          </div>
        </AnimatedCard>
      </div>

      <CaptionText
        text="O banco ACID existe para você não perder o que não pode ser perdido."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={84}
      />
    </SceneLayout>
  );
};
