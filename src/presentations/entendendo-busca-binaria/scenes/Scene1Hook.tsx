import { AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  Unit,
  CameraRig,
  useCountUp,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * Hook invertido: a dor concreta no frame 0 — o `root` varrendo a lista de 1
 * bilhão UM POR UM, com o contador linear (vermelho) já subindo sem parar.
 * O alvo (MAYA, âmbar) é o dado-herói que atravessa as 4 cenas.
 */
export const Scene1Hook: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  // Contador linear: sobe rápido e "não chega nunca" — sensação de força bruta.
  const checked = useCountUp(8, 100, 0, 642_000_000);

  return (
    <SceneLayout justify="center" bg="transparent">
      {/* push-in por cena (movimento de série; frame reinicia a cada Sequence) */}
      <CameraRig zoom={0.11} rampFrames={120}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 56,
            padding: '0 80px',
          }}
        >
          <CaptionText
            text={t.hook.title}
            size="headline"
            delayIn={0}
            fitWidth={900}
            color={theme.colors.textPrimary}
          />

          {/* alvo + ator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 56,
            }}
          >
            <Unit size={230} state="procurando" delay={6} />
            <div
              style={{
                fontFamily: '"SF Mono","Fira Code",monospace',
                fontSize: 72,
                fontWeight: 800,
                color: theme.colors.target,
                padding: '14px 34px',
                borderRadius: 18,
                border: `2.5px solid ${theme.colors.target}`,
                boxShadow: `0 0 12px ${theme.colors.target}, inset 0 0 18px ${theme.colors.target}22`,
                letterSpacing: 2,
              }}
            >
              {t.target}
            </div>
          </div>

          {/* contador linear vermelho — a dor */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 18,
              fontFamily: '"SF Mono","Fira Code",monospace',
            }}
          >
            <span style={{ fontSize: 40, color: theme.colors.textSecondary }}>
              {t.hook.linear}
            </span>
            <span
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: theme.colors.slow,
                textShadow: `0 0 16px ${theme.colors.slow}aa`,
              }}
            >
              {checked.toLocaleString(INTL_LOCALE[locale])}
            </span>
          </div>

          <CaptionText
            text={t.hook.question}
            size="title"
            delayIn={40}
            fitWidth={900}
            color={theme.colors.slow}
          />
        </AbsoluteFill>
      </CameraRig>
    </SceneLayout>
  );
};
