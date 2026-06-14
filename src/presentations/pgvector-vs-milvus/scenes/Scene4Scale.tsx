import { interpolate, useCurrentFrame } from 'remotion';
import { SceneLayout, CaptionText, CodeBadge } from '../../../lib';
import { SceneSlide } from '../components/SceneSlide';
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
  const frame = useCurrentFrame();
  // O 1M fica riscado enquanto o 1B sobe — contraste inteiro num frame.
  const strike = interpolate(frame, [6, 18], [0.35, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div
              style={{
                textDecoration: 'line-through',
                textDecorationColor: theme.colors.danger,
                textDecorationThickness: 3,
                opacity: strike * 0.7,
              }}
            >
              <CodeBadge
                value="1.000.000"
                color={theme.colors.pg}
                delay={0}
                fontSize={22}
              />
            </div>
            <span
              style={{
                color: theme.colors.milvus,
                fontSize: 30,
                fontWeight: 800,
                opacity: strike,
              }}
            >
              →
            </span>
            <CodeBadge
              value="1.000.000.000 vetores"
              color={theme.colors.milvus}
              delay={6}
              fontSize={22}
            />
          </div>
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
