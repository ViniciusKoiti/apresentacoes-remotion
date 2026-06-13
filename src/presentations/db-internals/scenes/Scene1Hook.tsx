import { SceneLayout, CaptionText } from '../../../lib';

export const Scene1Hook: React.FC = () => {
  return (
    <SceneLayout justify="center" style={{ gap: 32 }}>
      <CaptionText
        text="Tem dado que não pode estar errado. Nunca."
        size="body"
        align="center"
        delayIn={0}
      />
      <CaptionText
        text="Para ele existe um contrato:"
        size="title"
        align="center"
        delayIn={18}
        color="#aab2c0"
      />
      <CaptionText
        text="ACID."
        size="headline"
        align="center"
        delayIn={36}
        color="#38bdf8"
      />
    </SceneLayout>
  );
};
