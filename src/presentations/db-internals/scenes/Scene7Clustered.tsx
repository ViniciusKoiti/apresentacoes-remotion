import { SceneLayout, CaptionText } from '../../../lib';
import { ClusteredIndex } from '../components/ClusteredIndex';
import { BTreeDiagram } from '../components/BTreeDiagram';

export const Scene7Clustered: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="Índice Clustered — dado e índice são a mesma coisa"
        size="title"
        align="center"
        color="#4479A1"
        delayIn={0}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 48,
          width: '100%',
        }}
      >
        <ClusteredIndex delay={14} />
        <BTreeDiagram delay={18} highlight="write" />
      </div>

      <CaptionText
        text="Escrever reorganiza a folha — leitura por PK não precisa de join."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={90}
      />
    </SceneLayout>
  );
};
