import { useCurrentFrame } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  CodeBadge,
  PayoffReveal,
  SceneSlide,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import {
  HnswGraph,
  PATH_START,
  HOP_GAP,
  HOP_DRAW,
  HOP_COUNT,
} from '../components/HnswGraph';
import { useStrings } from '../i18n';
import { theme } from '../theme';

// HNSW avalia poucos vizinhos por salto — o contador anda em degraus
const COMPARISONS_PER_HOP = 4;

export const Scene4Hnsw: React.FC = () => {
  const frame = useCurrentFrame();
  const t = useStrings();
  const locale = useLocale();
  const hopsDone = Math.max(
    0,
    Math.min(
      HOP_COUNT,
      Math.floor((frame - PATH_START - HOP_DRAW) / HOP_GAP) + 1,
    ),
  );
  const comparisons = hopsDone * COMPARISONS_PER_HOP;

  return (
    <SceneSlide exitAt={172}>
      <SceneLayout justify="space-between">
        <div style={{ marginTop: 40, width: '100%' }}>
          <CaptionText
            text={t.scene4.title}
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
          <HnswGraph />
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
          {/* Payoff: o 1M congela e é riscado enquanto o contador novo sobe
              em degraus — o contraste inteiro num beat só. */}
          <PayoffReveal
            oldValue={(1_000_000).toLocaleString(INTL_LOCALE[locale])}
            newValue={`${t.comparisons}${comparisons}`}
            delay={PATH_START}
            oldColor={theme.colors.slow}
            newColor={theme.colors.fast}
            strikeColor={theme.colors.danger}
            fontSize={24}
          />
          <CodeBadge
            value={t.scene4.complexity}
            color={theme.colors.fast}
            delay={135}
            fontSize={24}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
