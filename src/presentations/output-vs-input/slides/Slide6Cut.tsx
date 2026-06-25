import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
} from '../../../lib';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.carousel.s6;
const C = theme.colors;

/**
 * Slide 6 (estático) — o CORAÇÃO da peça (o que a diferencia do vídeo): onde
 * cortar primeiro. A regra de bolso acesa (100 de saída ≈ 500 de prompt) + 3
 * ações concretas em cards + o punch "olhe a saída antes do prompt gigante".
 */
export const Slide6Cut: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.accent]} />

    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 34,
        width: '100%',
      }}
    >
      <CaptionText text={t.title} size="title" color={C.accent} delayIn={2} />

      <NeonText
        text={t.rule}
        fontSize={40}
        color={C.output}
        emphasisColor={C.accent}
        delay={4}
        emphasisAt={16}
        align="center"
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 18,
          width: 800,
          maxWidth: '88%',
        }}
      >
        {t.actions.map((action, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              padding: '20px 26px',
              borderRadius: 14,
              backgroundColor: C.card,
              border: `1.5px solid ${C.output}44`,
            }}
          >
            <span
              style={{
                fontFamily: theme.mono,
                fontSize: 30,
                fontWeight: 800,
                color: C.output,
                lineHeight: 1,
              }}
            >
              {i + 1}
            </span>
            <span
              style={{
                fontFamily: theme.font,
                fontSize: 28,
                fontWeight: 600,
                color: C.textPrimary,
              }}
            >
              {action}
            </span>
          </div>
        ))}
      </div>

      <CaptionText text={t.punch} size="body" color={C.output} delayIn={12} />
    </div>
  </SceneLayout>
);
