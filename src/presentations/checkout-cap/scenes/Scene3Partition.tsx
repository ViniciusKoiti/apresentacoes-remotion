import { SceneLayout, CaptionText } from '../../../lib';
import { DivergentNodes } from '../components/DivergentNodes';

export const Scene3Partition: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Os dois lados do sistema discordam."
          size="body"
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
        <DivergentNodes />
      </div>
      <div style={{ marginBottom: 40, width: '100%' }}>
        <CaptionText
          text="Um nó vê autorizado. Outro vê pendente."
          size="body"
          color="#aab2c0"
          align="center"
          delayIn={40}
        />
      </div>
    </SceneLayout>
  );
};
