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

function ACIDRow({
  letter,
  label,
  description,
  color,
  delay,
}: {
  letter: string;
  label: string;
  description: string;
  color: string;
  delay: number;
}) {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const opacity = interpolate(f, [0, 18], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(f, [0, 18], [16, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <span
        style={{
          fontSize: 18,
          fontWeight: 800,
          color,
          fontFamily: MONO,
          minWidth: 28,
          lineHeight: 1.5,
          flexShrink: 0,
        }}
      >
        {letter}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: '#f5f7fa',
            fontFamily: FONT,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: 14,
            color: '#aab2c0',
            fontFamily: FONT,
            lineHeight: 1.4,
          }}
        >
          {description}
        </span>
      </div>
    </div>
  );
}

export const Scene3ACIDBase: React.FC = () => {
  const acidDelays = useStagger(4, 12, 10);
  const baseDelays = useStagger(3, 12, 28);

  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="O contrato de cada família."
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
          gap: 24,
          width: '100%',
        }}
      >
        {/* ACID */}
        <AnimatedCard
          delay={6}
          accentColor={ACID_COLOR}
          width={430}
          style={{ padding: '28px 28px' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: ACID_COLOR,
                fontFamily: MONO,
                letterSpacing: '0.08em',
              }}
            >
              ACID
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ACIDRow
                letter="A"
                label="Atomicity"
                description="tudo ou nada"
                color={ACID_COLOR}
                delay={acidDelays[0]}
              />
              <ACIDRow
                letter="C"
                label="Consistency"
                description="estado sempre válido"
                color={ACID_COLOR}
                delay={acidDelays[1]}
              />
              <ACIDRow
                letter="I"
                label="Isolation"
                description="transações não se interferem"
                color={ACID_COLOR}
                delay={acidDelays[2]}
              />
              <ACIDRow
                letter="D"
                label="Durability"
                description="confirmado = persistido"
                color={ACID_COLOR}
                delay={acidDelays[3]}
              />
            </div>
            <span style={{ fontSize: 14, color: '#aab2c0', fontFamily: FONT }}>
              PostgreSQL · MySQL
            </span>
          </div>
        </AnimatedCard>

        {/* BASE */}
        <AnimatedCard
          delay={24}
          accentColor={BASE_COLOR}
          width={430}
          style={{ padding: '28px 28px' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: BASE_COLOR,
                fontFamily: MONO,
                letterSpacing: '0.08em',
              }}
            >
              BASE
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ACIDRow
                letter="BA"
                label="Basically Available"
                description="responde mesmo sob falha"
                color={BASE_COLOR}
                delay={baseDelays[0]}
              />
              <ACIDRow
                letter="S"
                label="Soft state"
                description="estado pode mudar sem input"
                color={BASE_COLOR}
                delay={baseDelays[1]}
              />
              <ACIDRow
                letter="E"
                label="Eventually consistent"
                description="converge com o tempo"
                color={BASE_COLOR}
                delay={baseDelays[2]}
              />
            </div>
            <span style={{ fontSize: 14, color: '#aab2c0', fontFamily: FONT }}>
              Cassandra
            </span>
          </div>
        </AnimatedCard>
      </div>

      <CaptionText
        text="ACID prioriza correção. BASE prioriza disponibilidade."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={76}
      />
    </SceneLayout>
  );
};
