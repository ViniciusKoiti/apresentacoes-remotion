import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FiWifiOff } from 'react-icons/fi';
import { AnimatedCard, CodeBadge } from '../../../lib';
import { theme } from '../theme';

export const CheckoutFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const btnProgress = spring({
    fps,
    frame,
    config: { damping: 20, stiffness: 100 },
    durationInFrames: 25,
  });

  // Click dip at frame 20: scale briefly drops to 0.95
  const clickScale =
    1 -
    interpolate(Math.max(0, frame - 20), [0, 3, 7], [0, 0.05, 0], {
      extrapolateRight: 'clamp',
    });

  const arrowOpacity = interpolate(Math.max(0, frame - 20), [0, 14], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const breakOpacity = interpolate(Math.max(0, frame - 40), [0, 14], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const breakTranslateY = interpolate(
    Math.max(0, frame - 40),
    [0, 14],
    [16, 0],
    { extrapolateRight: 'clamp' },
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 48,
        width: '100%',
      }}
    >
      {/* Payment flow row: button → arrow → gateway badge */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 32,
          opacity: btnProgress,
        }}
      >
        {/* Pagar button */}
        <div style={{ transform: `scale(${clickScale})` }}>
          <AnimatedCard
            delay={0}
            width={260}
            accentColor={theme.colors.consistency}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 700,
                  color: theme.colors.textPrimary,
                  fontFamily: theme.font,
                  letterSpacing: '-0.01em',
                }}
              >
                Pagar
              </span>
              <span
                style={{
                  fontSize: 20,
                  color: theme.colors.textSecondary,
                  fontFamily: theme.font,
                  textAlign: 'center',
                }}
              >
                cliente clica em pagar
              </span>
            </div>
          </AnimatedCard>
        </div>

        {/* Arrow */}
        <div
          style={{
            opacity: arrowOpacity,
            fontSize: 40,
            color: theme.colors.success,
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          →
        </div>

        {/* Gateway badge */}
        <div style={{ opacity: arrowOpacity }}>
          <CodeBadge
            value="gateway: autorizado ✓"
            color={theme.colors.success}
            fontSize={24}
            delay={0}
          />
        </div>
      </div>

      {/* Network break indicator */}
      <div
        style={{
          opacity: breakOpacity,
          transform: `translateY(${breakTranslateY}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div
            style={{
              width: 180,
              borderTop: `2px dashed ${theme.colors.danger}`,
            }}
          />
          <FiWifiOff size={32} color={theme.colors.danger} />
          <div
            style={{
              width: 180,
              borderTop: `2px dashed ${theme.colors.danger}`,
            }}
          />
        </div>
        <span
          style={{
            fontSize: 26,
            fontWeight: 600,
            color: theme.colors.danger,
            fontFamily: theme.font,
            letterSpacing: '-0.01em',
          }}
        >
          rede falha
        </span>
      </div>
    </div>
  );
};
