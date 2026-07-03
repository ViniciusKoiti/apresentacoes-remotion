import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  NeonText,
} from '../../../lib';
import { SiOpenai, SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.carousel.s1;
const C = theme.colors;

/**
 * Slide 1 (estático) — o anzol. O ator "1 request" se parte em PERGUNTA (1 $) ×
 * RESPOSTA (5 $), com o "5×" aceso no centro (NeonText acende em âmbar). Logos
 * OpenAI/Claude flanqueiam, como no vídeo. Frame de captura ~60: delays curtos.
 */
export const Slide1Hook: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.input]} />

    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 48,
      }}
    >
      <CaptionText text={t.headline} size="title" fitWidth={960} delayIn={2} />

      <CodeBadge
        value={t.actor}
        color={C.textPrimary}
        fontSize={26}
        delay={6}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
        }}
      >
        <Money
          logo={<SiOpenai />}
          logoColor={C.openai}
          color={C.input}
          label={t.inputLabel}
          dollars="$"
        />
        {/* Num still a "troca de cor" da ênfase é invisível (não há animação),
            então cravamos o âmbar direto: o 5× é O número protagonista, entre o
            ciano da pergunta e o vermelho da resposta. */}
        <NeonText
          text={t.multiplier}
          fontSize={104}
          color={C.accent}
          delay={4}
        />
        <Money
          logo={<SiClaude />}
          logoColor={C.claude}
          color={C.output}
          label={t.outputLabel}
          dollars="$$$$$"
        />
      </div>

      <CaptionText
        text={t.sub}
        size="body"
        color={C.textSecondary}
        delayIn={14}
      />
    </div>
  </SceneLayout>
);

interface MoneyProps {
  logo: React.ReactNode;
  logoColor: string;
  color: string;
  label: string;
  dollars: string;
}

const Money: React.FC<MoneyProps> = ({
  logo,
  logoColor,
  color,
  label,
  dollars,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14,
    }}
  >
    <span
      style={{
        fontSize: 64,
        color: logoColor,
        display: 'flex',
        filter: `drop-shadow(0 0 12px ${logoColor}aa)`,
      }}
    >
      {logo}
    </span>
    <span
      style={{
        fontFamily: theme.mono,
        fontSize: 40,
        fontWeight: 800,
        letterSpacing: 2,
        color,
        textShadow: `0 0 16px ${color}88`,
      }}
    >
      {dollars}
    </span>
    <CodeBadge value={label} color={color} fontSize={20} delay={8} />
  </div>
);
