import { interpolate, useCurrentFrame } from 'remotion';
import { FiDollarSign } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
  HeroToken,
  SceneSlide,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings, CURRENCY } from '../i18n';
import { theme } from '../theme';

const START = 350;
const HOOK = 620;
const REFRESH_AT = 30; // o "F5" — o preço começa a saltar aqui
const JUMP_END = 50;

/**
 * Hook invertido (diretriz 1): o ator — o PREÇO de 1 ingresso (token âmbar) —
 * está na tela no frame 0, estável em R$ 350. Você atualiza a página e ele
 * salta SOZINHO para R$ 620 (~frame 30–50), tremendo. A pergunta de choque
 * assenta no fim. Nada de title-card abstrato: o conflito (preço mexendo
 * sozinho) decide o scroll em 1–2s.
 */
export const Scene1Hook: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const frame = useCurrentFrame();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  const price = Math.round(
    interpolate(frame, [REFRESH_AT, JUMP_END], [START, HOOK], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  // Tremor: leve antes do salto, forte durante, assenta depois.
  const amp = frame < REFRESH_AT ? 1.5 : frame < JUMP_END ? 6 : 0;
  const tremor = Math.sin(frame * 1.6) * amp;

  return (
    <SceneSlide exitAt={80}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.hero]} />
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
            text={t.s1.refresh}
            size="title"
            delayIn={0}
            fitWidth={900}
            color={theme.colors.textSecondary}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
              transform: `translateX(${tremor}px)`,
            }}
          >
            <HeroToken size={110} glyph={<FiDollarSign />} delay={4} />
            <NeonText
              text={`${CURRENCY[locale]} ${n(price)}`}
              fontSize={120}
              color={theme.colors.hero}
              delay={4}
            />
          </div>

          <CaptionText
            text={t.s1.shock}
            size="title"
            delayIn={JUMP_END + 6}
            fitWidth={960}
            color={theme.colors.textPrimary}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
