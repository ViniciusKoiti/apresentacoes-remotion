import { SceneLayout, CaptionText } from '../../../lib';
import { WALFlow } from '../components/WALFlow';

export const Scene4WAL: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="Write-Ahead Log"
        size="title"
        align="center"
        color="#34d399"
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
        <WALFlow delay={16} large />
      </div>

      <CaptionText
        text="Nada é confirmado sem antes estar no log."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={80}
      />
    </SceneLayout>
  );
};
