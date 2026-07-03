import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
} from '../../../lib';
import { SiOpenai } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.carousel.s3;
const C = theme.colors;
const QUESTION = STRINGS.scene2.tokens;

/**
 * Slide 3 (estático) — input = 1 passe paralelo. Os tokens da pergunta aparecem
 * TODOS juntos (paralelo) entrando num único modelo (logo OpenAI). Sensação de
 * barato/rápido. Tag verde fecha o conceito.
 */
export const Slide3Input: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.input]} />

    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 38,
      }}
    >
      <CaptionText
        text={t.title}
        size="title"
        color={C.input}
        fitWidth={920}
        delayIn={2}
      />

      {/* Os tokens da pergunta, todos presentes ao mesmo tempo (paralelo). */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: 840,
        }}
      >
        {QUESTION.map((tok, i) => (
          <span
            key={i}
            style={{
              fontFamily: theme.mono,
              fontSize: 32,
              fontWeight: 700,
              color: C.input,
              padding: '10px 16px',
              borderRadius: 10,
              backgroundColor: C.nodeBg,
              border: `1.5px solid ${C.input}55`,
            }}
          >
            {tok}
          </span>
        ))}
      </div>

      <span
        style={{
          fontSize: 76,
          color: C.openai,
          display: 'flex',
          filter: `drop-shadow(0 0 14px ${C.openai}aa)`,
        }}
      >
        <SiOpenai />
      </span>

      <CaptionText
        text={t.body}
        size="body"
        color={C.textSecondary}
        fitWidth={860}
        delayIn={10}
      />

      <CodeBadge value={t.tag} color={C.success} fontSize={22} delay={16} />
    </div>
  </SceneLayout>
);
