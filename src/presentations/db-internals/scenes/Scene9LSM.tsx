import { SceneLayout, CaptionText } from '../../../lib';
import { LSMPipeline } from '../components/LSMPipeline';

export const Scene9LSM: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="LSM-Tree — escrever é sempre O(1)"
        size="title"
        align="center"
        color="#a78bfa"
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
        <LSMPipeline delay={14} large />
      </div>

      <CaptionText
        text="Escrita otimizada para append e alto throughput — compaction reorganiza em background."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={100}
      />
    </SceneLayout>
  );
};
