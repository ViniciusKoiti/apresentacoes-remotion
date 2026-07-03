import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
} from '../../../lib';
import { SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.carousel.s4;
const C = theme.colors;
const ANSWER = STRINGS.scene3.tokens;

/**
 * Slide 4 (estático) — output = N passes sequenciais. A resposta sai um token
 * por vez; entre cada token, um "↻ rede inteira" mostra o re-passe completo do
 * qual o próximo token depende. Logo Claude marca o gerador. Tag vermelha = caro.
 */
export const Slide4Output: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.output]} />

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
        color={C.output}
        fitWidth={920}
        delayIn={2}
      />

      <span
        style={{
          fontSize: 76,
          color: C.claude,
          display: 'flex',
          filter: `drop-shadow(0 0 14px ${C.claude}aa)`,
        }}
      >
        <SiClaude />
      </span>

      {/* token → ↻ rede → token → ↻ rede → token (sequencial, re-passe a cada um) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: 900,
        }}
      >
        {ANSWER.map((tok, i) => (
          <span
            key={i}
            style={{ display: 'flex', alignItems: 'center', gap: 10 }}
          >
            {i > 0 && (
              <span
                style={{
                  fontFamily: theme.mono,
                  fontSize: 18,
                  color: C.textSecondary,
                  whiteSpace: 'nowrap',
                }}
              >
                ↻ {t.step}
              </span>
            )}
            <span
              style={{
                fontFamily: theme.mono,
                fontSize: 38,
                fontWeight: 800,
                color: C.output,
                padding: '8px 16px',
                borderRadius: 10,
                backgroundColor: C.nodeBg,
                border: `1.5px solid ${C.output}66`,
                textShadow: `0 0 14px ${C.output}66`,
              }}
            >
              {tok}
            </span>
          </span>
        ))}
      </div>

      <CaptionText
        text={t.body}
        size="body"
        color={C.textSecondary}
        fitWidth={880}
        delayIn={10}
      />

      <CodeBadge value={t.tag} color={C.output} fontSize={22} delay={16} />
    </div>
  </SceneLayout>
);
