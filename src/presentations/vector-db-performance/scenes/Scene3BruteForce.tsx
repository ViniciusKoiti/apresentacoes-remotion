import {
  SceneLayout,
  CaptionText,
  CodeBadge,
  useCountUp,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { BruteForceGraph } from '../components/BruteForceGraph';
import { useStrings } from '../i18n';
import { theme } from '../theme';

export const Scene3BruteForce: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  // HUD sincronizado: o contador dispara enquanto os pulsos varrem a base
  const comparisons = useCountUp(45, 110, 0, 1_000_000);

  return (
    <SceneLayout justify="space-between">
      <div style={{ marginTop: 40, width: '100%' }}>
        <CaptionText
          text={t.scene3.title}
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
        }}
      >
        <BruteForceGraph />
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          marginBottom: 16,
        }}
      >
        <CodeBadge
          value={`${t.comparisons}${comparisons.toLocaleString(INTL_LOCALE[locale])}`}
          color={theme.colors.slow}
          delay={45}
          fontSize={24}
        />
        <CodeBadge
          value={t.scene3.complexity}
          color={theme.colors.slow}
          delay={90}
          fontSize={24}
        />
      </div>
    </SceneLayout>
  );
};
