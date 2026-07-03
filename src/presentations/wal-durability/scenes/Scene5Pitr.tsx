import { AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  SceneSlide,
  CaptionText,
  CodeBadge,
  AnimatedGraph,
  CameraRig,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Payoff técnico: o mesmo log não serve só pra voltar do crash. O WAL é a
 * FONTE que ramifica — alimenta a réplica (streaming) e o backup no tempo
 * (PITR). Arestas `glow` + `packets` de luz = os dados (o token-ator) fluindo
 * do log pros dois destinos.
 */
export const Scene5Pitr: React.FC = () => {
  const t = useStrings();

  return (
    <SceneSlide enter exitAt={140}>
      <CameraRig zoom={0.1} rampFrames={150} driftX={16} driftY={10}>
        <AbsoluteFill>
          <SceneBackground variant="grid" accents={[C.wal, C.replica]} />
          <SceneLayout justify="center" bg="transparent">
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 36,
              }}
            >
              <CaptionText
                text={t.scene5.headline}
                size="title"
                fitWidth={960}
              />

              <AnimatedGraph
                width={840}
                height={440}
                delay={16}
                edgeDelay={40}
                nodes={[
                  {
                    id: 'wal',
                    x: 180,
                    y: 220,
                    r: 56,
                    label: 'WAL',
                    labelFont: 'mono',
                    accent: C.wal,
                  },
                  {
                    id: 'replica',
                    x: 660,
                    y: 110,
                    r: 50,
                    label: t.scene5.replica,
                    accent: C.replica,
                  },
                  {
                    id: 'pitr',
                    x: 660,
                    y: 340,
                    r: 50,
                    label: 'PITR',
                    labelFont: 'mono',
                    accent: C.recovered,
                  },
                ]}
                edges={[
                  {
                    from: 'wal',
                    to: 'replica',
                    curve: -30,
                    glow: true,
                    packets: { color: C.wal, delay: 56 },
                  },
                  {
                    from: 'wal',
                    to: 'pitr',
                    curve: 30,
                    glow: true,
                    packets: { color: C.recovered, delay: 56 },
                  },
                ]}
              />

              <CodeBadge
                value={t.scene5.badge}
                color={C.wal}
                delay={96}
                fontSize={19}
              />

              <CaptionText
                text={t.scene5.sub}
                size="body"
                delayIn={108}
                color={C.textSecondary}
              />
            </div>
          </SceneLayout>
        </AbsoluteFill>
      </CameraRig>
    </SceneSlide>
  );
};
