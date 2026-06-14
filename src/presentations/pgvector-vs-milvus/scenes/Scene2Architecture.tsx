import { SceneLayout, CaptionText } from '../../../lib';
import { SceneSlide } from '../components/SceneSlide';
import { ArchitectureGraph } from '../components/ArchitectureGraph';

export const Scene2Architecture: React.FC = () => {
  return (
    <SceneSlide enter exitAt={172}>
      <SceneLayout justify="space-between">
        <div style={{ marginTop: 40, width: '100%' }}>
          <CaptionText
            text="A diferença começa na arquitetura."
            size="title"
            delayIn={0}
            fitWidth={920}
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
    </SceneSlide>
  );
};
