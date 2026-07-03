import { AbsoluteFill, useCurrentFrame } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  Unit,
  Hud,
  CameraRig,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { HalvingBar } from '../components/HalvingBar';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const START = 24;
const GAP = 26;
const STEPS = 6;

/**
 * Mecanismo: a lista ESTÁ ordenada → olhe o meio, jogue metade fora, repita.
 * A `HalvingBar` dá zoom no alvo enquanto os HUDs (passos ↑ / faltam ↓) contam
 * a história em números. `root` pensa enquanto corta.
 */
export const Scene2Binary: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useStrings();
  const locale = useLocale();

  const k = Math.max(0, Math.min(STEPS, Math.floor((frame - START) / GAP) + 1));
  const remaining = Math.round(1_000_000_000 / 2 ** k);

  return (
    <SceneLayout justify="center" bg="transparent">
      {/* push-in por cena (movimento de série; frame reinicia a cada Sequence) */}
      <CameraRig zoom={0.11} rampFrames={210}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 48,
            padding: '0 70px',
          }}
        >
          <CaptionText
            text={t.binary.title}
            size="headline"
            delayIn={0}
            fitWidth={920}
            color={theme.colors.space}
          />

          {/* `root` segue PENSANDO toda a Cena 2 — "achou" só no payoff/CTA
            (arco documentado). A janela ainda tem milhões; nada de verde aqui. */}
          <Unit size={170} state="pensando" delay={6} />

          <HalvingBar
            targetP={0.62}
            startDelay={START}
            stepGap={GAP}
            steps={STEPS}
            width={900}
          />

          {/* HUDs: passos sobem, espaço restante despenca */}
          <div
            style={{
              display: 'flex',
              gap: 64,
              fontFamily: '"SF Mono","Fira Code",monospace',
            }}
          >
            <Hud
              label={t.binary.steps}
              value={String(k)}
              color={theme.colors.cut}
            />
            <Hud
              label={t.binary.remaining}
              value={remaining.toLocaleString(INTL_LOCALE[locale])}
              color={theme.colors.space}
            />
          </div>

          <CaptionText
            text={t.binary.sub}
            size="title"
            delayIn={16}
            fitWidth={920}
            color={theme.colors.textSecondary}
          />
        </AbsoluteFill>
      </CameraRig>
    </SceneLayout>
  );
};
