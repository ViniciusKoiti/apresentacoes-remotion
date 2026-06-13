import { SceneLayout, CaptionText } from '../../../lib';
import { DistributedNodes } from '../components/DistributedNodes';

export const Scene3Working: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text='Quando tudo funciona, quase todo banco parece bom.'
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
        <DistributedNodes
          showData
          dataLabel='pedido.status = "PAGO"'
          dataDelay={35}
        />
      </div>
    </SceneLayout>
  );
};
