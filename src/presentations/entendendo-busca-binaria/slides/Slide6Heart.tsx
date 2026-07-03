import { SceneLayout, SceneBackground, CaptionText, MONO } from '../../../lib';
import { theme } from '../theme';
import { useStrings } from '../i18n';

const C = theme.colors;

/** Linha de "gotcha" — caixa mono com barra de acento (checklist de engenharia). */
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
        fontSize: 30,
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
 * Slide 6 — CORAÇÃO (o mais salvável): o que trava na prática. Ângulo NOVO pra
 * quem já viu o vídeo — os detalhes de implementação que dão bug.
 */
export const Slide6Heart: React.FC = () => {
  const t = useStrings().carousel.s6;
  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.target]} />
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
          <Gotcha text={t.g1} color={C.space} />
          <Gotcha text={t.g2} color={C.target} />
          <Gotcha text={t.g3} color={C.slow} />
        </div>
      </div>
    </SceneLayout>
  );
};
