import { SceneLayout, CaptionText } from '../../../lib';
import { SceneSlide } from '../components/SceneSlide';
import { QueryCards } from '../components/QueryCards';

export const Scene3Query: React.FC = () => {
  // Entra deslizando da cena 2, mas NÃO sai deslizando: o corte para a
  // virada (cena 4 + drop) é seco — mais forte que qualquer wipe.
  return (
    <SceneSlide enter>
      <SceneLayout justify="space-between">
        <div style={{ marginTop: 40, width: '100%' }}>
          <CaptionText
            text="A consulta já entrega a filosofia."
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
            width: '100%',
          }}
        >
          <QueryCards />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
