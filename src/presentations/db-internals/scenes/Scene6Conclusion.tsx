import { SceneLayout, CaptionText } from '../../../lib';

export const Scene6Conclusion: React.FC = () => {
  return (
    <SceneLayout justify="center" style={{ gap: 28 }}>
      <CaptionText
        text="ACID não é sobre velocidade."
        size="title"
        align="center"
        color="#aab2c0"
        delayIn={0}
      />
      <CaptionText
        text="É sobre confiar no dado."
        size="headline"
        align="center"
        color="#38bdf8"
        delayIn={20}
      />
    </SceneLayout>
  );
};
