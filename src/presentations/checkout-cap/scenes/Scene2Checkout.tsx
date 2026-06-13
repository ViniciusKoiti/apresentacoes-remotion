import { SceneLayout, CaptionText } from '../../../lib';
import { CheckoutFlow } from '../components/CheckoutFlow';

export const Scene2Checkout: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Imagine um checkout."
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
          width: '100%',
        }}
      >
        <CheckoutFlow />
      </div>
    </SceneLayout>
  );
};
