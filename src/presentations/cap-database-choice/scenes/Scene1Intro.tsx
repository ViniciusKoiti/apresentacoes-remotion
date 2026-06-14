import { SceneLayout, CaptionText } from '../../../lib';
import { DatabaseIconCloud } from '../components/DatabaseIconCloud';

export const Scene1Intro: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text="Escolher banco de dados não é escolher o mais popular."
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
        <DatabaseIconCloud startDelay={14} size="normal" />
      </div>
    </SceneLayout>
  );
};
