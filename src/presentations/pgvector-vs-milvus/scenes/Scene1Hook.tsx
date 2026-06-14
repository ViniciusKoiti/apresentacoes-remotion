import { interpolate, useCurrentFrame } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  CodeBadge,
  useCountUp,
  useSpringIn,
} from '../../../lib';
import { SceneSlide } from '../components/SceneSlide';
import { theme } from '../theme';

/**
 * Hook invertido (diretriz 1): a DOR primeiro. Um único nó Postgres com
 * 1.000.000 de vetores e a latência p99 escalando até o vermelho —
 * depois a pergunta. O dataset (1M vetores) é o protagonista visual que
 * volta na virada da cena 4 (1M → 1B → cluster).
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const node = useSpringIn(0, { damping: 18, stiffness: 120 });

  // p99 escalando de 90ms → 1240ms: a dor concreta no frame 0
  const latency = useCountUp(8, 70, 90, 1240);
  const strain = interpolate(latency, [300, 1100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // pulso de "esforço" no nó conforme a latência sobe
  const pulse = 1 + strain * 0.04 * Math.sin(frame * 0.5);
  const ring = theme.colors.danger;

  return (
    <SceneSlide exitAt={112}>
      <SceneLayout justify="center">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 44,
          }}
        >
          <CodeBadge
            value="1.000.000 vetores"
            color={theme.colors.pg}
            delay={4}
            fontSize={24}
          />

          {/* Nó único de Postgres "suando" sob a carga */}
          <div
            style={{
              position: 'relative',
              transform: `scale(${node * pulse})`,
              width: 180,
              height: 180,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: theme.colors.nodeBg,
              border: `3px solid ${theme.colors.pg}`,
              boxShadow: `0 0 ${20 + strain * 60}px ${ring}${Math.round(
                strain * 140,
              )
                .toString(16)
                .padStart(2, '0')}`,
            }}
          >
            <span
              style={{
                fontSize: 52,
                fontWeight: 800,
                fontFamily: theme.mono,
                color: theme.colors.pg,
              }}
            >
              PG
            </span>
            {/* HUD de latência p99 — vira vermelho conforme escala */}
            <div
              style={{
                position: 'absolute',
                top: -52,
                right: -150,
                padding: '6px 14px',
                borderRadius: 8,
                backgroundColor: `${ring}1f`,
                border: `1.5px solid ${ring}${strain > 0.4 ? 'cc' : '55'}`,
                fontFamily: theme.mono,
                fontSize: 22,
                fontWeight: 700,
                color: strain > 0.35 ? ring : theme.colors.textSecondary,
                whiteSpace: 'nowrap',
                opacity: interpolate(frame, [8, 18], [0, 1], {
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              p99 {latency}ms ↑
            </div>
          </div>

          <CaptionText
            text="Busca vetorial num Postgres só. Até a conta não fechar."
            size="body"
            delayIn={40}
            color={theme.colors.textSecondary}
            fitWidth={860}
          />
          <CaptionText
            text="Extensão do Postgres ou banco dedicado?"
            size="headline"
            delayIn={60}
            fitWidth={940}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
