import { SceneLayout, CaptionText } from '../../../lib';
import { TradeoffCards } from '../components/TradeoffCards';

export const Scene5Tradeoffs: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Durante uma partição, a escolha prática vira:"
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
        <TradeoffCards />
      </div>
    </SceneLayout>
  );
};
