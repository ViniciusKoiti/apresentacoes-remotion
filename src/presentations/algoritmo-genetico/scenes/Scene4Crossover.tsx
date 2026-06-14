/**
 * Cena 4 — Crossover + mutação (14.5–20.5s).
 * Os dois pais elite geram um filho: metade de cada + 1 gene mutado (↺).
 */
import { useCurrentFrame, interpolate } from 'remotion';
import { SceneLayout, CaptionText, Chromosome } from '../../../lib';
import { theme } from '../theme';
import { PARENT_A, PARENT_B, CHILD } from '../data';

const Connector: React.FC<{ symbol: string; delay: number }> = ({
  symbol,
  delay,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        fontFamily: theme.mono,
        fontSize: 40,
        fontWeight: 800,
        color: theme.colors.textSecondary,
        opacity,
        lineHeight: 1,
      }}
    >
      {symbol}
    </div>
  );
};

export const Scene4Crossover: React.FC = () => {
  return (
    <SceneLayout bg={theme.colors.bg} justify="center">
      <CaptionText
        text="Cruze os pais. Mute um gene."
        size="title"
        color={theme.colors.textPrimary}
      />

      <div
        style={{
          marginTop: 56,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        <Chromosome genes={PARENT_A} label="Pai A" cellSize={50} delay={16} />
        <Connector symbol="+" delay={34} />
        <Chromosome genes={PARENT_B} label="Pai B" cellSize={50} delay={28} />
        <Connector symbol="↓" delay={52} />
        <Chromosome
          genes={CHILD}
          label="Filho"
          cellSize={50}
          delay={64}
          accent={theme.colors.correct}
        />
      </div>

      <div style={{ marginTop: 30 }}>
        <CaptionText
          text="↺ = mutação que melhorou o palpite"
          size="body"
          color={theme.colors.textSecondary}
          delayIn={90}
        />
      </div>
    </SceneLayout>
  );
};
