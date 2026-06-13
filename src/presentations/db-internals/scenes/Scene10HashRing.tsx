import { SceneLayout, CaptionText } from '../../../lib';
import { HashRing } from '../components/HashRing';

export const Scene10HashRing: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="Hashing consistente — distribuição sem resharding total"
        size="title"
        align="center"
        color="#1287B1"
        delayIn={0}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <HashRing delay={14} large />
      </div>

      <CaptionText
        text="Alta disponibilidade por design — replicação e particionamento sem redistribuir tudo."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={100}
      />
    </SceneLayout>
  );
};
