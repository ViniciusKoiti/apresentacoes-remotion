import { SceneLayout, CaptionText } from '../../../lib';
import { ScaleGraph } from '../components/ScaleGraph';

export const Scene4Scale: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="E define como cada um escala."
          sub="Mais máquina vs mais nós."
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
        }}
      >
        <ScaleGraph />
      </div>
    </SceneLayout>
  );
};
