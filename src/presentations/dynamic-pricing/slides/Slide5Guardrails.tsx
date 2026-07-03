import { FiDollarSign, FiShield, FiSliders } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  HeroToken,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Slide 5 (estático) — Ideia 3: guardrails. Sem trava, o preço dispara pro
 * vermelho. O token âmbar é CONTIDO por uma faixa piso–teto (clamp ciano);
 * acima do teto, uma seta vermelha tenta fugir e é BARRADA (✗). Badge reusa a
 * ideia do cambista (`c5.badge`). Ícones de clamp (FiShield) e rate-limit
 * (FiSliders).
 */
export const Slide5Guardrails: React.FC = () => {
  const t = useStrings();

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.supply]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
        }}
      >
        <CaptionText
          text={t.carousel.c5.title}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
          {/* Seta vermelha fugindo — barrada pelo teto */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: C.demand,
                lineHeight: 1,
                textShadow: `0 0 16px ${C.demand}88`,
              }}
            >
              ✗
            </span>
            <span style={{ fontSize: 56, color: C.demand, lineHeight: 1 }}>
              ↑
            </span>
          </div>

          {/* Faixa piso–teto (clamp) com o token contido */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0,
              width: 260,
            }}
          >
            <GuardrailBar icon={<FiShield />} />
            <div
              style={{
                width: '100%',
                padding: '34px 0',
                display: 'flex',
                justifyContent: 'center',
                background: `${C.supply}12`,
                borderLeft: `2px dashed ${C.supply}66`,
                borderRight: `2px dashed ${C.supply}66`,
              }}
            >
              <HeroToken size={96} glyph={<FiDollarSign />} delay={6} />
            </div>
            <GuardrailBar icon={<FiSliders />} />
          </div>
        </div>

        <CodeBadge
          value={t.carousel.c5.badge}
          color={C.demand}
          fontSize={24}
          delay={10}
        />

        <CaptionText
          text={t.carousel.c5.sub}
          size="body"
          delayIn={14}
          fitWidth={980}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};

/** Barra ciano de limite (teto/piso) com ícone de guardrail. */
const GuardrailBar: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      width: '100%',
      justifyContent: 'center',
    }}
  >
    <span style={{ fontSize: 30, color: C.supply, display: 'flex' }}>
      {icon}
    </span>
    <div
      style={{
        flex: 1,
        height: 8,
        borderRadius: 6,
        background: C.supply,
        boxShadow: `0 0 16px ${C.supply}aa`,
      }}
    />
  </div>
);
