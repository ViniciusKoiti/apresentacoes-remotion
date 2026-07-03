import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
  Unit,
} from '../../../lib';
import { theme } from '../theme';
import { useStrings } from '../i18n';

const C = theme.colors;

/**
 * Slide 7 — Fecho: payoff (1 bilhão → 30 passos) + pergunta de 2 lados. As
 * hashtags e a pergunta-CTA vão na LEGENDA do post, não no slide.
 */
export const Slide7Outro: React.FC = () => {
  const t = useStrings().carousel.s7;
  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.fast]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 50,
          padding: '0 80px',
        }}
      >
        <Unit size={150} state="achou" delay={4} />
        <NeonText
          text={t.payoff}
          fontSize={84}
          color={C.fast}
          emphasisAt={0}
          emphasisColor={C.target}
        />
        <CaptionText
          text={t.question}
          size="title"
          fitWidth={900}
          delayIn={12}
          color={C.target}
        />
      </div>
    </SceneLayout>
  );
};
