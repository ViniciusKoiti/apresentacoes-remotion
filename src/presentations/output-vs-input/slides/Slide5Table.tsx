import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  BarChart,
  CodeBadge,
  BrandCard,
} from '../../../lib';
import { SiOpenai, SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.carousel.s5;
const s4 = STRINGS.scene4;
const C = theme.colors;

/**
 * Slide 5 (estático) — a tabela de preço confirma: em cada tier o output é
 * exatamente 5× o input. Reusa os rótulos do vídeo (STRINGS.scene4).
 *
 * IMPORTANTE: primeiro plano em wrapper `position:relative; zIndex:1` — o
 * <SceneBackground> (AbsoluteFill) pinta por cima do <svg> cru do <BarChart>
 * pela ordem de pintura do CSS; o zIndex sobe o gráfico acima da grade.
 * Delays curtos: o still é capturado ~frame 60, tudo precisa estar assentado.
 */
export const Slide5Table: React.FC = () => {
  const bars = [
    { label: s4.haikuIn, value: 1, color: C.input },
    { label: s4.haikuOut, value: 5, color: C.output },
    { label: s4.sonnetIn, value: 3, color: C.input },
    { label: s4.sonnetOut, value: 15, color: C.output },
    { label: s4.opusIn, value: 5, color: C.input },
    { label: s4.opusOut, value: 25, color: C.output },
  ];

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.accent]} />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <CaptionText
          text={t.title}
          size="title"
          color={C.textPrimary}
          delayIn={2}
        />

        <div
          style={{
            marginTop: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 40,
          }}
        >
          <BrandCard
            logo={<SiOpenai />}
            name={s4.inputTag}
            color={C.openai}
            logoSize={64}
            width={180}
            delay={6}
            floatSeed={0}
          />
          <BrandCard
            logo={<SiClaude />}
            name={s4.outputTag}
            color={C.claude}
            logoSize={64}
            width={180}
            delay={8}
            floatSeed={1}
          />
        </div>

        <div style={{ marginTop: 24 }}>
          <BarChart
            width={760}
            height={380}
            bars={bars}
            max={28}
            delay={6}
            stagger={5}
            growDuration={20}
            maxBarThickness={64}
            labelSize={17}
          />
        </div>

        <div style={{ marginTop: 18 }}>
          <CodeBadge value={t.seal} color={C.accent} fontSize={20} delay={40} />
        </div>
      </div>
    </SceneLayout>
  );
};
