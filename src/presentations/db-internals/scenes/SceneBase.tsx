import { SceneLayout, CaptionText } from '../../../lib';
import { HashRing } from '../components/HashRing';

const BASE_COLOR = '#a78bfa';

export const SceneBase: React.FC = () => {
  return (
    <SceneLayout justify="space-between">
      <CaptionText
        text="BASE prioriza disponibilidade."
        size="title"
        align="center"
        color={BASE_COLOR}
        delayIn={0}
      />

      <CaptionText
        text="Feed, carrinho, métricas: melhor responder desatualizado que não responder."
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
        <HashRing delay={28} large />
      </div>

      <CaptionText
        text="Réplicas em vários nós, sempre no ar — convergem depois. É o Cassandra."
        size="body"
        align="center"
        color="#aab2c0"
        delayIn={96}
      />
    </SceneLayout>
  );
};
