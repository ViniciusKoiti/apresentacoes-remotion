import { SceneLayout, CaptionText } from '../../../lib';
import { WALFlow } from '../components/WALFlow';

const ACID_COLOR = '#38bdf8';

export const SceneAcid: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="ACID prioriza correção."
        size="title"
        align="center"
        color={ACID_COLOR}
        delayIn={0}
      />

      <CaptionText
        text="Transferência: debita E credita — ou nada acontece."
        size="body"
        align="center"
        color="#f5f7fa"
        delayIn={12}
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
        <WALFlow delay={30} large />
      </div>

      <CaptionText
        text="Confirmado = gravado para sempre — é o que o Postgres e o MySQL garantem."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={96}
      />
    </SceneLayout>
  );
};
