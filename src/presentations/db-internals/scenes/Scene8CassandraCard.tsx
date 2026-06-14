import {
  SceneLayout,
  CaptionText,
  DatabaseCapCard,
  databases,
} from '../../../lib';

export const Scene8CassandraCard: React.FC = () => {
  return (
    <SceneLayout justify="center" style={{ gap: 40 }}>
      <DatabaseCapCard db={databases[2]} delay={0} width={700} />
      <CaptionText
        text="LSM-Tree + hashing consistente = escrita O(1) e sem resharding."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={24}
      />
    </SceneLayout>
  );
};
