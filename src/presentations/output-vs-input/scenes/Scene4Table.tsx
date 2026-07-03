import { AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  BarChart,
  CodeBadge,
  BrandCard,
  CameraRig,
} from '../../../lib';
import { SiOpenai, SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.scene4;

/**
 * A tabela de preço confirma: nos 3 tiers (Haiku/Sonnet/Opus) o output é sempre
 * exatamente 5× o input. Selo discreto "tabela oficial" — não promessa de
 * desconto. Os dois logos (OpenAI/ChatGPT e Claude) rotulam input × output.
 *
 * IMPORTANTE: todo o primeiro plano fica dentro de um wrapper
 * `position:relative; zIndex:1`. O `<SceneBackground>` é um AbsoluteFill
 * (elemento posicionado) e, pela ordem de pintura do CSS, é desenhado por cima
 * de conteúdo de bloco não-posicionado — como o `<svg>` cru do `<BarChart>`,
 * que sumia sem isto. O zIndex sobe o primeiro plano acima da grade.
 */
export const Scene4Table: React.FC = () => {
  // input × output intercalados, output = 5× input em cada tier.
  const bars = [
    { label: t.haikuIn, value: 1, color: theme.colors.input },
    { label: t.haikuOut, value: 5, color: theme.colors.output },
    { label: t.sonnetIn, value: 3, color: theme.colors.input },
    { label: t.sonnetOut, value: 15, color: theme.colors.output },
    { label: t.opusIn, value: 5, color: theme.colors.input },
    { label: t.opusOut, value: 25, color: theme.colors.output },
  ];

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[theme.colors.accent]} />

      {/* Câmera: push-in sutil por cena. O rig (AbsoluteFill c/ transform) é
          pintado depois do SceneBackground → fica acima; o zIndex:1 interno segue
          garantindo o BarChart (svg cru) acima da grade. */}
      <CameraRig zoom={0.1} rampFrames={120} driftX={16} driftY={10}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '72px 64px',
          }}
        >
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
              color={theme.colors.textPrimary}
              delayIn={4}
            />

            {/* Linha-legenda compacta: os logos rotulam as cores (input × output). */}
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
                name={t.inputTag}
                color={theme.colors.openai}
                logoSize={70}
                width={188}
                delay={10}
                floatSeed={0}
              />
              <BrandCard
                logo={<SiClaude />}
                name={t.outputTag}
                color={theme.colors.claude}
                logoSize={70}
                width={188}
                delay={14}
                floatSeed={1}
              />
            </div>

            <div style={{ marginTop: 24 }}>
              <BarChart
                width={760}
                height={380}
                bars={bars}
                max={28}
                delay={24}
                stagger={9}
                growDuration={26}
                maxBarThickness={64}
                labelSize={17}
              />
            </div>

            <div style={{ marginTop: 18 }}>
              <CodeBadge
                value={t.seal}
                color={theme.colors.accent}
                fontSize={20}
                delay={80}
              />
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </SceneLayout>
  );
};
