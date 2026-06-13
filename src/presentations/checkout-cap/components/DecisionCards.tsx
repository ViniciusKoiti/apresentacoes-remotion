import { FiShield, FiActivity } from 'react-icons/fi';
import { AnimatedCard } from '../../../lib';
import { theme } from '../theme';

const cards = [
  {
    Icon: FiShield,
    label: 'Consistência',
    color: theme.colors.consistency,
    quote: 'confirmo só quando tiver certeza?',
    delay: 8,
  },
  {
    Icon: FiActivity,
    label: 'Disponibilidade',
    color: theme.colors.availability,
    quote: "respondo rápido como\n'em processamento'?",
    delay: 28,
  },
];

export const DecisionCards: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: 32,
        justifyContent: 'center',
        alignItems: 'stretch',
        width: '100%',
      }}
    >
      {cards.map((card) => (
        <AnimatedCard
          key={card.label}
          delay={card.delay}
          accentColor={card.color}
          width={420}
          minHeight={440}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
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
                letterSpacing: '-0.02em',
                textAlign: 'center',
              }}
            >
              {card.label}
            </span>
            <div
              style={{
                width: '100%',
                height: 1.5,
                backgroundColor: `${card.color}44`,
                borderRadius: 1,
              }}
            />
            <p
              style={{
                margin: 0,
                fontSize: 26,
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
        </AnimatedCard>
      ))}
    </div>
  );
};
