import { SceneLayout, CaptionText } from '../../../lib';
import { ToolCards } from '../components/ToolCards';

export const Scene5Tradeoff: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Na prática, a troca é:"
          sub="simplicidade operacional vs escala dedicada."
          size="title"
          delayIn={0}
        />
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <ToolCards />
      </div>
    </SceneLayout>
  );
};
