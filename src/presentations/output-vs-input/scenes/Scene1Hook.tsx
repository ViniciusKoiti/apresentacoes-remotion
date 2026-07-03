import { interpolate, AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  NeonText,
  BrandCard,
  CodeBadge,
  CaptionText,
  useCountUp,
  useSpringIn,
  CameraRig,
  CameraShake,
} from '../../../lib';
import { SiOpenai, SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.scene1;

/**
 * Hook invertido — o ator (1 request) se parte em PERGUNTA (input) e RESPOSTA
 * (output). Em cima de cada lado um `$` em count-up: input fica pequeno, output
 * cresce 5× maior. O "5×" no centro acende em NeonText (ciano → âmbar). Os logos
 * OpenAI/ChatGPT e Claude flanqueiam o "5×" (protagonistas visuais, regra do dono).
 */
export const Scene1Hook: React.FC = () => {
  // Hook invertido: o estado-âncora (1 request · logos · "5×") já está presente
  // no FRAME 0 — o scroll é decidido em 1–2s, então nada de tela vazia entrando
  // por spring. O movimento fica por conta do count-up dos $ e da ênfase do 5×.
  const split = useSpringIn(0);

  // Os $ relativos: input pequeno (1), output 5×. Count-up "conta o preço" — a
  // ação visível, já correndo desde o frame 0.
  const inDollar = useCountUp(0, 16, 0, 1);
  const outDollar = useCountUp(0, 16, 0, 5);

  const cardGap = interpolate(split, [0, 1], [0, 18]);

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[theme.colors.input]} />

      {/* Câmera: push-in sutil por cena + shake leve no beat do "split" (o 5× acende
          e os dois lados se separam ~frame 18). Fundo fica fora do rig (parallax). */}
      <CameraRig zoom={0.11} rampFrames={105} driftX={16} driftY={10}>
        <CameraShake at={18} amplitude={10} decayFrames={16}>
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
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 44,
              }}
            >
              {/* O ator: "1 request" no topo — já presente no frame 0 (delay negativo
            pré-adianta a entrada de useAnimateIn). */}
              <CodeBadge
                value={t.actor}
                color={theme.colors.textPrimary}
                fontSize={26}
                delay={-8}
              />

              {/* Os dois lados + logos flanqueando o 5× no centro. Largura travada
            dentro da área segura (≈80px de margem por lado em 1080). */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: cardGap,
                  maxWidth: 920,
                }}
              >
                {/* INPUT — pergunta, barata. Logo OpenAI à esquerda. */}
                <Side
                  color={theme.colors.input}
                  label={t.input}
                  dollar={inDollar}
                  scale={0.7}
                  logo={<SiOpenai />}
                  logoColor={theme.colors.openai}
                  logoSide="left"
                />

                {/* 5× — destaque que acende e troca de cor na ênfase. */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <NeonText
                    text={t.multiplier}
                    fontSize={88}
                    color={theme.colors.input}
                    emphasisColor={theme.colors.accent}
                    delay={-16}
                    emphasisAt={18}
                  />
                </div>

                {/* OUTPUT — resposta, cara. Logo Claude à direita. */}
                <Side
                  color={theme.colors.output}
                  label={t.output}
                  dollar={outDollar}
                  scale={1.18}
                  logo={<SiClaude />}
                  logoColor={theme.colors.claude}
                  logoSide="right"
                />
              </div>

              <CaptionText
                text={t.sub}
                size="body"
                color={theme.colors.textSecondary}
                delayIn={16}
              />
            </div>
          </AbsoluteFill>
        </CameraShake>
      </CameraRig>
    </SceneLayout>
  );
};

interface SideProps {
  color: string;
  label: string;
  dollar: number;
  scale: number;
  logo: React.ReactNode;
  logoColor: string;
  logoSide: 'left' | 'right';
}

const Side: React.FC<SideProps> = ({
  color,
  label,
  dollar,
  scale,
  logo,
  logoColor,
  logoSide,
}) => {
  const order = logoSide === 'left' ? 'row' : 'row-reverse';
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: order,
        alignItems: 'center',
        gap: 18,
      }}
    >
      <BrandCard
        logo={logo}
        color={logoColor}
        logoSize={74}
        width={138}
        delay={-6}
        floatSeed={logoSide === 'left' ? 0 : 1}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: theme.mono,
            fontSize: 64 * scale,
            fontWeight: 800,
            color,
            textShadow: `0 0 18px ${color}66`,
          }}
        >
          {`$${dollar}`}
        </span>
        <CodeBadge value={label} color={color} fontSize={20} delay={-2} />
      </div>
    </div>
  );
};
