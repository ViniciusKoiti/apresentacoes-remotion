import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
} from '../../../lib';
import { theme } from '../theme';
import { CAROUSEL_STRINGS } from '../carouselStrings';

const C = theme.colors;
const t = CAROUSEL_STRINGS.s4;

/**
 * Slide 4 — A conta que dói (payoff numérico). `O(n²)` grande acende; embaixo o
 * contraste num beat só: 5 → 10 (leve/verde) vira 1.000 → ~500.000 (pesado/
 * vermelho). Mesma leitura do payoff do Short, agora estática pro carrossel.
 */
export const Slide4Cost: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.cost]} />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 46,
        padding: '0 80px',
        width: '100%',
      }}
    >
      <NeonText
        text={t.law}
        fontSize={180}
        color={C.cost}
        emphasisAt={0}
        emphasisColor={C.scan}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
        }}
      >
        <CaptionText text={t.small} size="title" delayIn={8} color={C.done} />
        <CaptionText
          text={t.big}
          size="headline"
          fitWidth={920}
          delayIn={14}
          neon
          color={C.cost}
        />
      </div>
      <CaptionText
        text={t.caption}
        size="body"
        delayIn={20}
        color={C.textSecondary}
      />
    </div>
  </SceneLayout>
);
