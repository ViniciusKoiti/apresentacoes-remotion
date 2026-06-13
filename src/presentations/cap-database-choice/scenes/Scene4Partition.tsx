import { SceneLayout, CaptionText } from '../../../lib';
import { NetworkPartition } from '../components/NetworkPartition';

export const Scene4Partition: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Mas a rede pode falhar."
          sub="Mensagens atrasam. Nós ficam isolados."
          size="title"
          align="center"
          delayIn={0}
        />
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <NetworkPartition breakDelay={30} />
      </div>
    </SceneLayout>
  );
};
