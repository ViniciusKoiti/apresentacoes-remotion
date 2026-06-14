import {
  SceneLayout,
  CaptionText,
  PayoffReveal,
  SceneSlide,
} from '../../../lib';
import { ScaleGraph } from '../components/ScaleGraph';
import { theme } from '../theme';

/**
 * A VIRADA (frame 450 = corte seco + drop musical). O protagonista (o
 * dataset) salta 1.000.000 → 1.000.000.000 num beat só (payoff concentrado,
 * diretriz 3): o nó único do pgvector não acompanha, e o cluster de shards
 * do Milvus aparece. Entra em corte seco (sem `enter`) — o impacto é o corte
 * + drop, não um wipe; sai deslizando para o payoff.
 */
export const Scene4Scale: React.FC = () => {
  return (
    <SceneSlide exitAt={172}>
      <SceneLayout justify="space-between">
        <div
          style={{
            marginTop: 32,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <CaptionText
            text="Aí o tamanho do dado decide."
            size="title"
            delayIn={0}
            fitWidth={920}
          />
          {/* Payoff do protagonista: 1M → 1B no mesmo beat do drop */}
          <PayoffReveal
            oldValue="1.000.000"
            newValue="1.000.000.000 vetores"
            delay={6}
            oldColor={theme.colors.pg}
            newColor={theme.colors.milvus}
            strikeColor={theme.colors.danger}
            fontSize={22}
            arrowSize={30}
            gap={18}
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
          <ScaleGraph />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
