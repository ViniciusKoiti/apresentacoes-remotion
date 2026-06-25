/**
 * Cena 4 — Payoff (16–21s). n = 1.000.000 → o contraste num beat só:
 * O(log n) faz 20 passos, O(n) faz 1 milhão, O(n²) faz um trilhão. O número
 * do O(n²) acende em <NeonText> e troca pro vermelho na ênfase (dispara).
 */
import { interpolate, useCurrentFrame } from 'remotion';
import {
  CodeBadge,
  NeonText,
  SceneBackground,
  SceneLayout,
  SceneSlide,
} from '../../../lib';
import { theme } from '../theme';

const fmt = (v: number) => v.toLocaleString('pt-BR');

interface RowProps {
  label: string;
  value: string;
  color: string;
  delay: number;
}

const PayoffRow: React.FC<RowProps> = ({ label, value, color, delay }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const x = interpolate(frame, [delay, delay + 14], [-30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        width: 820,
        opacity,
        transform: `translateX(${x}px)`,
      }}
    >
      <CodeBadge value={label} color={color} fontSize={30} />
      <span
        style={{
          fontFamily: theme.mono,
          fontSize: 56,
          fontWeight: 800,
          color,
          textShadow: `0 0 6px ${color}, 0 0 22px ${color}66`,
        }}
      >
        {value}
      </span>
    </div>
  );
};

export const Scene4Payoff: React.FC = () => {
  return (
    <SceneSlide enter exitAt={138}>
      <SceneLayout justify="center" bg={theme.colors.bg}>
        <SceneBackground variant="grid" bg={theme.colors.bg} />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 44,
          }}
        >
          <NeonText
            text={`n = ${fmt(1_000_000)}`}
            fontSize={76}
            color={theme.colors.n}
            delay={4}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
            }}
          >
            <PayoffRow
              label="O(log n)"
              value={fmt(20)}
              color={theme.colors.log}
              delay={26}
            />
            <PayoffRow
              label="O(n)"
              value={fmt(1_000_000)}
              color={theme.colors.n}
              delay={42}
            />
            {/* O número que dispara — acende e troca pro vermelho na ênfase. */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                width: 820,
              }}
            >
              <CodeBadge
                value="O(n²)"
                color={theme.colors.scan}
                delay={58}
                fontSize={30}
              />
              <NeonText
                text={fmt(1_000_000_000_000)}
                fontSize={50}
                color={theme.colors.accent}
                emphasisColor={theme.colors.scan}
                emphasisAt={78}
                delay={58}
                align="left"
                style={{ width: 'auto' }}
              />
            </div>
          </div>
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
