import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FiShield, FiActivity } from 'react-icons/fi';
import type { IconType } from 'react-icons';
import { theme } from '../theme';

interface CardDef {
  label: string;
  Icon: IconType;
  quote: string;
  color: string;
  bg: string;
  border: string;
  delay: number;
}

const cards: CardDef[] = [
  {
    label: 'Consistência',
    Icon: FiShield,
    quote: 'Prefiro não responder\na devolver dado errado.',
    color: theme.colors.consistency,
    bg: theme.colors.consistencyBg,
    border: theme.colors.consistencyBorder,
    delay: 8,
  },
  {
    label: 'Disponibilidade',
    Icon: FiActivity,
    quote: 'Prefiro responder, mesmo\ncom dado temporariamente\natrasado.',
    color: theme.colors.availability,
    bg: theme.colors.availabilityBg,
    border: theme.colors.availabilityBorder,
    delay: 28,
  },
];

interface TradeoffCardItemProps {
  card: CardDef;
  frame: number;
}

const TradeoffCardItem: React.FC<TradeoffCardItemProps> = ({ card, frame }) => {
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - card.delay);

  const progress = spring({
    fps,
    frame: f,
    config: { damping: 20, stiffness: 90, mass: 1 },
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        width: 420,
        minHeight: 480,
        backgroundColor: card.bg,
        border: `1.5px solid ${card.border}`,
        borderRadius: 24,
        padding: '44px 36px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 24,
        opacity: progress,
        transform: `scale(${progress}) translateY(${(1 - progress) * 30}px)`,
        boxShadow: `0 8px 40px ${card.color}18`,
      }}
    >
      <div
        style={{
          width: 76,
          height: 76,
          borderRadius: 20,
          backgroundColor: `${card.color}18`,
          border: `1.5px solid ${card.color}44`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <card.Icon size={38} color={card.color} />
      </div>
      <span
        style={{
          fontSize: 36,
          fontWeight: 800,
          color: card.color,
          fontFamily: theme.font,
          textAlign: 'center',
          letterSpacing: '-0.02em',
        }}
      >
        {card.label}
      </span>
      <div
        style={{
          width: '100%',
          height: 1.5,
          backgroundColor: card.border,
          borderRadius: 1,
        }}
      />
      <p
        style={{
          margin: 0,
          fontSize: 28,
          fontWeight: 500,
          color: theme.colors.textPrimary,
          fontFamily: theme.font,
          lineHeight: 1.55,
          textAlign: 'center',
          whiteSpace: 'pre-line',
        }}
      >
        {card.quote}
      </p>
    </div>
  );
};

export const TradeoffCards: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: 32,
        justifyContent: 'center',
        alignItems: 'stretch',
        width: '100%',
        maxWidth: 920,
      }}
    >
      {cards.map((card) => (
        <TradeoffCardItem key={card.label} card={card} frame={frame} />
      ))}
    </div>
  );
};
