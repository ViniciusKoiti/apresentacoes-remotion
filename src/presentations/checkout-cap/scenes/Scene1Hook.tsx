import { SceneLayout, CaptionText } from '../../../lib';

export const Scene1Hook: React.FC = () => {
  return (
    <SceneLayout justify="center">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 32,
          maxWidth: 920,
          width: '100%',
        }}
      >
        <CaptionText
          text="Ontem falei sobre CAP."
          size="body"
          align="center"
          delayIn={0}
        />
        <CaptionText
          text="Mas faltou uma pergunta:"
          size="title"
          color="#38bdf8"
          align="center"
          delayIn={18}
        />
        <CaptionText
          text="onde o banco entra nisso?"
          size="headline"
          align="center"
          delayIn={36}
        />
      </div>
    </SceneLayout>
  );
};
