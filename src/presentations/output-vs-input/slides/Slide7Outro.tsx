import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  NeonText,
} from '../../../lib';
import { SiOpenai, SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.carousel.s7;
const C = theme.colors;

/**
 * Slide 7 (estático) — fecho. Frase-síntese acesa + chamada para salvar. Os dois
 * logos reaparecem discretos (recorrência). A pergunta de dois lados e as
 * hashtags vão na LEGENDA do post (não na tela), igual ao padrão do storage-page.
 */
export const Slide7Outro: React.FC = () => (
  <SceneLayout bg="transparent" justify="center">
    <SceneBackground variant="grid" accents={[C.accent]} />

    <div
      style={{
        position: 'relative',
        zIndex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 44,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        <span
          style={{
            fontSize: 72,
            color: C.openai,
            display: 'flex',
            filter: `drop-shadow(0 0 12px ${C.openai}aa)`,
          }}
        >
          <SiOpenai />
        </span>
        <span
          style={{
            fontSize: 72,
            color: C.claude,
            display: 'flex',
            filter: `drop-shadow(0 0 12px ${C.claude}aa)`,
          }}
        >
          <SiClaude />
        </span>
      </div>

      <NeonText
        text={t.headline}
        fontSize={54}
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
