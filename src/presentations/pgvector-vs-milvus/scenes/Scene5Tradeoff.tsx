import { SceneLayout, CaptionText } from '../../../lib';
import { SceneSlide } from '../components/SceneSlide';
import { ToolCards } from '../components/ToolCards';

/**
 * Payoff do trade-off (absorveu a antiga conclusão — diretriz 4): a troca
 * decisiva lado a lado. A cena final agora é só CTA, sem repetir o argumento.
 */
export const Scene5Tradeoff: React.FC = () => {
  return (
    <SceneSlide enter exitAt={136}>
      <SceneLayout justify="space-between">
        <div style={{ marginTop: 40, width: '100%' }}>
          <CaptionText
            text="Simplicidade que você já opera vs escala dedicada."
            size="title"
            delayIn={0}
            fitWidth={940}
          />
        </div>
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <ToolCards />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
