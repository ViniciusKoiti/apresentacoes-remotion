import { AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  SceneSlide,
  CaptionText,
  CodeBadge,
  FocusGroup,
  Focusable,
  BarChart,
  CameraRig,
  MONO,
} from '../../../lib';
import { StoragePage } from '../../storage-page/components/StoragePage';
import { WalLog } from '../components/WalLog';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * 1 dado, 2 gravações. Foco dirigido alterna entre o WAL (sequencial, agora) e
 * a página de 8 KB — reusada do andar anterior (storage-page, regra 2/série) —
 * que é gravada aleatória, em background. O contraste técnico de apoio
 * (`N fsync aleatórios → 1 sequencial`) entra num `BarChart`, sem diluir o
 * payoff (que mora na cena 4).
 */
export const Scene3TwoWrites: React.FC = () => {
  const t = useStrings();

  return (
    <SceneSlide enter exitAt={140}>
      <CameraRig zoom={0.1} rampFrames={150} driftX={16} driftY={10}>
        <AbsoluteFill>
          <SceneBackground variant="grid" accents={[C.wal, C.page]} />
          <SceneLayout justify="center" bg="transparent">
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 30,
              }}
            >
              <CaptionText
                text={t.scene3.headline}
                size="title"
                fitWidth={900}
              />

              <FocusGroup
                accent={C.wal}
                schedule={[
                  { id: 'log', from: 22, to: 80 },
                  { id: 'page', from: 84, to: 138 },
                ]}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  gap: 48,
                }}
              >
                <Focusable id="log">
                  <ColLabel text={t.scene3.log} color={C.wal} />
                  <WalLog
                    records={4}
                    delay={14}
                    stagger={8}
                    showLabel={false}
                    width={380}
                  />
                </Focusable>

                <Focusable id="page">
                  <ColLabel text={t.scene3.page} color={C.page} />
                  <StoragePage
                    width={260}
                    height={320}
                    delay={14}
                    pointers={4}
                    tuples={3}
                  />
                </Focusable>
              </FocusGroup>

              <BarChart
                width={620}
                height={230}
                delay={96}
                unit="fsync"
                labelSize={17}
                bars={[
                  { label: t.scene3.page, value: 8, color: C.lost },
                  { label: t.scene3.log, value: 1, color: C.recovered },
                ]}
              />

              <CodeBadge
                value={t.scene3.badge}
                color={C.recovered}
                delay={120}
                fontSize={19}
              />
            </div>
          </SceneLayout>
        </AbsoluteFill>
      </CameraRig>
    </SceneSlide>
  );
};

const ColLabel: React.FC<{ text: string; color: string }> = ({
  text,
  color,
}) => (
  <div
    style={{
      fontFamily: MONO,
      fontSize: 17,
      fontWeight: 700,
      color,
      textAlign: 'center',
      marginBottom: 14,
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);
