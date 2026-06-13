import { CodeBadge, useStagger } from '../../../lib';

const BADGES = ['Replicação', 'Quorum', 'Leitura', 'Failover'];
const COLOR = '#a78bfa';

export const TechBadges: React.FC = () => {
  const delays = useStagger(4, 12, 20);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 20,
        justifyContent: 'center',
        maxWidth: 700,
      }}
    >
      {BADGES.map((value, i) => (
        <CodeBadge
          key={value}
          value={value}
          color={COLOR}
          delay={delays[i]}
          fontSize={28}
        />
      ))}
    </div>
  );
};
