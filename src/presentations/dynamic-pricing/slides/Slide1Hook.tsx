import { FiDollarSign } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
  HeroToken,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings, CURRENCY } from '../i18n';
import { theme } from '../theme';

const START = 350;
const HOOK = 620;
const C = theme.colors;

/**
 * Slide 1 (estático) — HOOK / dor que faz deslizar. O ator (o PREÇO de 1
 * ingresso = token âmbar) já saltou sozinho num refresh: `R$ 350 → R$ 620`. Sem
 * title-card abstrato; o conflito (preço mexendo sozinho) decide o swipe no
 * slide 1. Captura assentada (delays curtos).
 */
export const Slide1Hook: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.hero]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 40,
        }}
      >
        <CaptionText
          text={t.carousel.c1.refresh}
          size="title"
          delayIn={0}
          fitWidth={900}
          color={C.textSecondary}
        />

        <HeroToken size={120} glyph={<FiDollarSign />} delay={4} />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <span
            style={{
              fontFamily: theme.mono,
              fontSize: 56,
              fontWeight: 700,
              color: C.textSecondary,
              opacity: 0.7,
              textDecoration: 'line-through',
            }}
          >
            {`${CURRENCY[locale]} ${n(START)}`}
          </span>
          <span style={{ fontSize: 56, color: C.demand }}>→</span>
          <NeonText
            text={`${CURRENCY[locale]} ${n(HOOK)}`}
            fontSize={92}
            color={C.demand}
            delay={4}
          />
        </div>

        <CaptionText
          text={t.carousel.c1.shock}
          size="title"
          delayIn={10}
          fitWidth={980}
          color={C.textPrimary}
        />
      </div>
    </SceneLayout>
  );
};
