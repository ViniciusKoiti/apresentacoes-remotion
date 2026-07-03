import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
} from '../../../lib';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.carousel.s2;
const C = theme.colors;

/**
 * Slide 2 (estático) — a virada de chave. A crença errada riscada ("margem do
 * provedor") e o motivo real aceso ("É física do hardware."). Prepara a
 * pergunta que os slides 3–4 respondem.
 */
export const Slide2Twist: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.output]} />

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
      <span
        style={{
          fontFamily: theme.font,
          fontSize: 34,
          fontWeight: 600,
          color: C.textSecondary,
          textDecoration: 'line-through',
          textDecorationColor: `${C.output}cc`,
          opacity: 0.85,
        }}
      >
        {t.belief}
      </span>

      <NeonText
        text={t.punch}
        fontSize={72}
        color={C.output}
        emphasisColor={C.accent}
        delay={4}
        emphasisAt={18}
        align="center"
      />

      <CaptionText
        text={t.sub}
        size="body"
        color={C.textSecondary}
        delayIn={14}
      />
    </div>
  </SceneLayout>
);
