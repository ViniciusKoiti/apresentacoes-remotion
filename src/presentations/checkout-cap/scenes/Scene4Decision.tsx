import { SceneLayout, CaptionText } from '../../../lib';
import { DecisionCards } from '../components/DecisionCards';

export const Scene4Decision: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Agora vem a decisão:"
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
          width: '100%',
        }}
      >
        <DecisionCards />
      </div>
    </SceneLayout>
  );
};
