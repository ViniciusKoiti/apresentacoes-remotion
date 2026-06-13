import { SceneLayout, CaptionText } from '../../../lib';

export const Scene6Conclusion: React.FC = () => {
  return (
    <SceneLayout justify="center" style={{ gap: 24 }}>
      <CaptionText
        text="Escolher banco não é escolher hype."
        size="title"
        color="#f5f7fa"
        align="center"
        delayIn={0}
      />
      <CaptionText
        text="É escolher trade-offs."
        size="title"
        color="#a78bfa"
        align="center"
        delayIn={14}
      />
    </SceneLayout>
  );
};
