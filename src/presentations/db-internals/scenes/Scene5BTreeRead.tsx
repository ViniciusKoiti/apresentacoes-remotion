import { SceneLayout, CaptionText } from '../../../lib';
import { BTreeDiagram } from '../components/BTreeDiagram';

export const Scene5BTreeRead: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="B-Tree — busca em O(log n)"
        size="title"
        align="center"
        color="#38bdf8"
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
        <BTreeDiagram delay={16} highlight="read" large />
      </div>

      <CaptionText
        text="Leitura consistente — o índice sempre sabe onde o dado está."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={80}
      />
    </SceneLayout>
  );
};
