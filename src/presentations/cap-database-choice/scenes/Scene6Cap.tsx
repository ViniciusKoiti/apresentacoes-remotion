import { interpolate, useCurrentFrame } from 'remotion';
import { SceneLayout } from '../../../lib';
import { CapTriangle } from '../components/CapTriangle';
import { theme } from '../theme';

interface FadingLineProps {
  text: string;
  startFrame: number;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
}

const FadingLine: React.FC<FadingLineProps> = ({
  text,
  startFrame,
  fontSize = 44,
  color,
  fontWeight = 700,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - startFrame);
  const opacity = interpolate(f, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(f, [0, 20], [20, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <p
      style={{
        margin: 0,
        fontSize,
        fontWeight,
        color: color ?? theme.colors.textPrimary,
        fontFamily: theme.font,
        lineHeight: 1.3,
        letterSpacing: '-0.02em',
        opacity,
        transform: `translateY(${translateY}px)`,
        textAlign: 'center',
      }}
    >
      {text}
    </p>
  );
};

export const Scene6Cap: React.FC = () => {
  const frame = useCurrentFrame();

  const triangleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <SceneLayout justify="space-between">
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: triangleOpacity,
        }}
      >
        <CapTriangle />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          marginBottom: 40,
          maxWidth: 920,
          width: '100%',
        }}
      >
        <FadingLine
          text="CAP não é sobre decorar C, A e P."
          startFrame={20}
          fontSize={42}
          color={theme.colors.textPrimary}
        />
        <FadingLine
          text="É sobre entender trade-offs."
          startFrame={50}
          fontSize={42}
          color={theme.colors.partition}
        />
        <div style={{ height: 12 }} />
        <FadingLine
          text="Banco de dados é decisão arquitetural,"
          startFrame={80}
          fontSize={34}
          color={theme.colors.textSecondary}
          fontWeight={500}
        />
        <FadingLine
          text="não escolha por hype."
          startFrame={96}
          fontSize={34}
          color={theme.colors.textSecondary}
          fontWeight={500}
        />
      </div>
    </SceneLayout>
  );
};
