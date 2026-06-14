import { interpolate, useCurrentFrame } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  CodeBadge,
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
import { SceneSlide } from '../components/SceneSlide';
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

  // Payoff: o 1M da cena anterior fica congelado e riscado enquanto o
  // contador novo sobe em degraus — o contraste inteiro num beat só.
  const strikeOpacity = interpolate(
    frame,
    [PATH_START, PATH_START + 12],
    [0.35, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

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
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                textDecoration: 'line-through',
                textDecorationColor: theme.colors.danger,
                textDecorationThickness: 3,
                opacity: strikeOpacity * 0.75,
              }}
            >
              <CodeBadge
                value={(1_000_000).toLocaleString(INTL_LOCALE[locale])}
                color={theme.colors.slow}
                delay={0}
                fontSize={24}
              />
            </div>
            <span
              style={{
                color: theme.colors.fast,
                fontSize: 30,
                fontWeight: 800,
                opacity: strikeOpacity,
              }}
            >
              →
            </span>
            <CodeBadge
              value={`${t.comparisons}${comparisons}`}
              color={theme.colors.fast}
              delay={PATH_START}
              fontSize={24}
            />
          </div>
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
