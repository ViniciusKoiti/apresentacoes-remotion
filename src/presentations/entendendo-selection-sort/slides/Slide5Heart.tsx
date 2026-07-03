import { SceneLayout, SceneBackground, CaptionText, MONO } from '../../../lib';
import { theme } from '../theme';
import { CAROUSEL_STRINGS } from '../carouselStrings';

const C = theme.colors;
const t = CAROUSEL_STRINGS.s5;

/** Linha de "gotcha" — caixa com barra de acento (checklist de engenharia). */
const Gotcha: React.FC<{ text: string; color: string }> = ({ text, color }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'stretch',
      gap: 20,
      width: '100%',
      background: 'rgba(8,10,16,0.55)',
      border: `1.5px solid ${color}55`,
      borderRadius: 14,
      padding: '22px 26px',
    }}
  >
    <div
      style={{
        width: 5,
        borderRadius: 4,
        background: color,
        boxShadow: `0 0 10px ${color}`,
      }}
    />
    <span
      style={{
        fontFamily: MONO,
        fontSize: 28,
        lineHeight: 1.35,
        fontWeight: 600,
        color: C.textPrimary,
      }}
    >
      {text}
    </span>
  </div>
);

/**
 * Slide 5 — CORAÇÃO (o mais salvável): os 3 detalhes de implementação que pegam
 * gente boa. Ângulo de engenharia NOVO pra quem já viu o Short (que só dá o
 * custo O(n²)) — melhor caso sem atalho, custo de troca, estabilidade.
 */
export const Slide5Heart: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.scan]} />
    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 40,
        padding: '0 80px',
        width: '100%',
      }}
    >
      <CaptionText
        text={t.title}
        size="title"
        fitWidth={900}
        delayIn={2}
        neon
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
          width: '100%',
        }}
      >
        <Gotcha text={`→ ${t.g1}`} color={C.cost} />
        <Gotcha text={`→ ${t.g2}`} color={C.array} />
        <Gotcha text={`→ ${t.g3}`} color={C.accent} />
      </div>
    </div>
  </SceneLayout>
);
