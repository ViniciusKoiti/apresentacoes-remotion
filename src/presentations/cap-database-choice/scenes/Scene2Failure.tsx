import { SceneLayout, CaptionText } from '../../../lib';
import { DistributedNodes } from '../components/DistributedNodes';

export const Scene2Failure: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="É escolher como o sistema se comporta quando falha."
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
        <DistributedNodes showData={false} />
      </div>
    </SceneLayout>
  );
};
