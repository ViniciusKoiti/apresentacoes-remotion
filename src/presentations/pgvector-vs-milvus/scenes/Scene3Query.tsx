import { SceneLayout, CaptionText } from '../../../lib';
import { QueryCards } from '../components/QueryCards';

export const Scene3Query: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="A consulta diz tudo."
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
        <QueryCards />
      </div>
    </SceneLayout>
  );
};
