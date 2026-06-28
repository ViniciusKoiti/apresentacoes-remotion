import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  SceneSlide,
  HeroToken,
} from '../../../lib';
import { useCurrentFrame, interpolate } from 'remotion';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const COUNT = 12;
const HERO_INDEX = 5;
const SHUFFLE_FROM = 20;
const SETTLE_AT = 116;
const STEP = 6;
// Sequência determinística do "sorteio" (sem Math.random — render reprodutível).
const SEQ = [3, 7, 1, 9, 4, 11, 0, 6, 2, 8, 10, 5];

/**
 * Sorteio anti-bot: os pacotes são embaralhados ALEATORIAMENTE (roxo) e o
 * destaque do sorteio pula de um para outro — não premia quem chegou mais
 * rápido (bots derrubam o FIFO). No fim o sorteio assenta no ator-herói, que
 * é selecionado por sorte, não por velocidade.
 */
const SelectionGrid: React.FC = () => {
  const frame = useCurrentFrame();

  const settled = frame >= SETTLE_AT;
  const step = Math.floor((frame - SHUFFLE_FROM) / STEP);
  const highlight =
    frame < SHUFFLE_FROM
      ? -1
      : settled
        ? HERO_INDEX
        : SEQ[((step % SEQ.length) + SEQ.length) % SEQ.length];

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        width: 372,
        gap: 24,
        justifyContent: 'center',
      }}
    >
      {Array.from({ length: COUNT }).map((_, i) => {
        const isHero = i === HERO_INDEX;
        const lit = i === highlight;
        const dim = settled && !isHero ? 0.35 : 1;
        const ring = lit
          ? `0 0 24px ${theme.colors.bot}, 0 0 48px ${theme.colors.bot}aa`
          : 'none';
        const scale = lit ? 1.12 : 1;

        return (
          <div
            key={i}
            style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: dim,
              transform: `scale(${scale})`,
              boxShadow: ring,
            }}
          >
            {isHero ? (
              <HeroToken size={72} delay={0} pulse={false} />
            ) : (
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: theme.colors.bot,
                  border: `2px solid ${theme.colors.bot}`,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export const Scene4Draw: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();
  const sealOpacity = interpolate(frame, [SETTLE_AT, SETTLE_AT + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneSlide enter exitAt={132}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.bot]} />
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
          <CaptionText text={t.draw} size="title" delayIn={6} fitWidth={940} />

          <SelectionGrid />

          <div style={{ opacity: sealOpacity }}>
            <CodeBadge
              value="FIFO ✗"
              color={theme.colors.danger}
              fontSize={22}
            />
          </div>
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
