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

const ROWS = [
  { letter: 'A', label: 'Atomicity', desc: 'tudo ou nada' },
  { letter: 'C', label: 'Consistency', desc: 'regras sempre válidas' },
  { letter: 'I', label: 'Isolation', desc: 'sem interferência' },
  { letter: 'D', label: 'Durability', desc: 'gravado para sempre' },
];

function Row({
  letter,
  label,
  desc,
  delay,
}: {
  letter: string;
  label: string;
  desc: string;
  delay: number;
}) {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const opacity = interpolate(f, [0, 16], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const translateX = interpolate(f, [0, 16], [-14, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 18,
        opacity,
        transform: `translateX(${translateX}px)`,
      }}
    >
      <span
        style={{
          fontSize: 34,
          fontWeight: 800,
          color: ACID_COLOR,
          fontFamily: MONO,
          minWidth: 40,
        }}
      >
        {letter}
      </span>
      <span
        style={{
          fontSize: 30,
          fontWeight: 700,
          color: '#f5f7fa',
          fontFamily: FONT,
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: 22, color: '#aab2c0', fontFamily: FONT }}>
        — {desc}
      </span>
    </div>
  );
}

export const SceneAcidOverview: React.FC = () => {
  const delays = useStagger(ROWS.length, 12, 14);

  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="ACID — quatro promessas, uma só ideia: correção."
        size="title"
        align="center"
        delayIn={0}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <AnimatedCard
          delay={6}
          accentColor={ACID_COLOR}
          width={720}
          style={{ padding: '40px 48px' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {ROWS.map((r, i) => (
              <Row
                key={r.letter}
                letter={r.letter}
                label={r.label}
                desc={r.desc}
                delay={delays[i]}
              />
            ))}
          </div>
        </AnimatedCard>
      </div>

      <CaptionText
        text="Vamos por partes."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={72}
      />
    </SceneLayout>
  );
};
