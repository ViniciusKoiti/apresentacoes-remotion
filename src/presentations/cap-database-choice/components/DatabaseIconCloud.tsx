import { useCurrentFrame } from 'remotion';
import { databases } from '../databaseIcons';
import { DatabaseIconCard } from './DatabaseIconCard';

interface Props {
  startDelay?: number;
  size?: 'normal' | 'small';
}

export const DatabaseIconCloud: React.FC<Props> = ({
  startDelay = 10,
  size = 'normal',
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 28,
        justifyContent: 'center',
        alignItems: 'center',
        maxWidth: 960,
      }}
    >
      {databases.map((db, i) => (
        <DatabaseIconCard
          key={db.id}
          db={db}
          frame={frame}
          delay={startDelay + i * 10}
          size={size}
        />
      ))}
    </div>
  );
};
