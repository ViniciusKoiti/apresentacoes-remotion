import { spring, useVideoConfig } from 'remotion';
import { theme } from '../theme';
import type { DatabaseDef } from '../databaseIcons';

interface Props {
  db: DatabaseDef;
  frame: number;
  delay?: number;
  size?: 'normal' | 'small';
}

export const DatabaseIconCard: React.FC<Props> = ({
  db,
  frame,
  delay = 0,
  size = 'normal',
}) => {
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);

  const progress = spring({
    fps,
    frame: f,
    config: { damping: 22, stiffness: 120, mass: 0.8 },
    durationInFrames: 35,
  });

  const scale = progress;
  const opacity = progress;

  const isSmall = size === 'small';
  const cardW = isSmall ? 180 : 220;
  const cardH = isSmall ? 180 : 210;
  const iconSize = isSmall ? 56 : 72;
  const fontSize = isSmall ? 22 : 26;

  return (
    <div
      style={{
        width: cardW,
        height: cardH,
        backgroundColor: theme.colors.card,
        border: `1.5px solid ${theme.colors.cardBorder}`,
        borderRadius: theme.radius.card,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        opacity,
        transform: `scale(${scale})`,
        boxShadow: `0 4px 32px rgba(0,0,0,0.4)`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${db.color}18 0%, transparent 70%)`,
          borderRadius: theme.radius.card,
        }}
      />
      <div
        style={{
          width: iconSize + 16,
          height: iconSize + 16,
          borderRadius: theme.radius.small,
          backgroundColor: `${db.color}22`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: `1.5px solid ${db.color}44`,
          position: 'relative',
        }}
      >
        {db.Icon ? (
          <db.Icon size={iconSize} color={db.color} />
        ) : (
          <span
            style={{
              fontSize: iconSize * 0.55,
              fontWeight: 800,
              color: db.color,
              fontFamily: theme.font,
              letterSpacing: '-0.03em',
            }}
          >
            {db.abbr}
          </span>
        )}
      </div>
      <span
        style={{
          fontSize,
          fontWeight: 600,
          color: theme.colors.textPrimary,
          fontFamily: theme.font,
          position: 'relative',
        }}
      >
        {db.label}
      </span>
    </div>
  );
};
