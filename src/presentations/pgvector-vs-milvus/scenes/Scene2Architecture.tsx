import { SceneLayout, CaptionText } from '../../../lib';
import { ArchitectureGraph } from '../components/ArchitectureGraph';

export const Scene2Architecture: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="A diferença começa na arquitetura."
          sub="Uma extensão embutida vs um cluster de componentes."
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
        <ArchitectureGraph />
      </div>
    </SceneLayout>
  );
};
