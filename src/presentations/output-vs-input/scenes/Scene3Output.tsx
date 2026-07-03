import { useCurrentFrame, interpolate, AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  AnimatedGraph,
  CameraRig,
} from '../../../lib';
import { SiClaude } from 'react-icons/si';
import { theme } from '../theme';
import { STRINGS } from '../strings';

const t = STRINGS.scene3;

// Cada token gerado dispara um "passe pela rede inteira" (re-leitura do modelo).
const OUT_TOKENS = STRINGS.scene3.tokens;
const TOKEN_GAP = 34; // frames entre tokens — sequencial, um por vez
const FIRST_TOKEN = 40;

/**
 * Output = N passes sequenciais. Os tokens da resposta saem UM POR VEZ; a cada
 * token, o grafo (a "rede inteira") pulsa de novo — não dá pra paralelizar e o
 * gargalo é a memória. Sensação de caro. Logo Claude marca o gerador.
 */
export const Scene3Output: React.FC = () => {
  const frame = useCurrentFrame();

  // Quantos tokens já saíram até agora.
  const emitted = OUT_TOKENS.map(
    (_, i) => frame >= FIRST_TOKEN + i * TOKEN_GAP,
  );

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[theme.colors.output]} />

      {/* Câmera: push-in sutil por cena (fundo fora do rig = parallax). */}
      <CameraRig zoom={0.1} rampFrames={210} driftX={16} driftY={10}>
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
              gap: 30,
            }}
          >
            <CaptionText
              text={t.title}
              size="title"
              color={theme.colors.output}
              delayIn={4}
            />

            {/* O grafo = a rede do modelo. Pulsa a cada token (passe completo). */}
            <div style={{ position: 'relative' }}>
              <AnimatedGraph
                width={760}
                height={300}
                nodes={[
                  {
                    id: 'in',
                    x: 90,
                    y: 150,
                    label: 'token',
                    accent: theme.colors.output,
                    pulse: true,
                  },
                  {
                    id: 'l1',
                    x: 300,
                    y: 80,
                    label: 'rede',
                    accent: theme.colors.output,
                  },
                  {
                    id: 'l2',
                    x: 300,
                    y: 220,
                    label: 'rede',
                    accent: theme.colors.output,
                  },
                  {
                    id: 'out',
                    x: 540,
                    y: 150,
                    label: 'próximo',
                    accent: theme.colors.accent,
                    pulse: true,
                  },
                ]}
                edges={[
                  {
                    from: 'in',
                    to: 'l1',
                    glow: true,
                    packets: { color: theme.colors.output },
                  },
                  {
                    from: 'in',
                    to: 'l2',
                    glow: true,
                    packets: { color: theme.colors.output },
                  },
                  {
                    from: 'l1',
                    to: 'out',
                    glow: true,
                    packets: { color: theme.colors.accent },
                  },
                  {
                    from: 'l2',
                    to: 'out',
                    glow: true,
                    packets: { color: theme.colors.accent },
                  },
                ]}
              >
                {/* Logo Claude (o gerador) por cima, à direita do grafo. */}
                <foreignObject x={600} y={92} width={150} height={150}>
                  <div
                    style={{
                      fontSize: 108,
                      color: theme.colors.claude,
                      display: 'flex',
                      filter: `drop-shadow(0 0 14px ${theme.colors.claude}aa)`,
                    }}
                  >
                    <SiClaude />
                  </div>
                </foreignObject>
              </AnimatedGraph>
            </div>

            {/* A resposta saindo token a token (sequencial). */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                minHeight: 70,
              }}
            >
              {OUT_TOKENS.map((tok, i) => {
                if (!emitted[i]) return null;
                const local = frame - (FIRST_TOKEN + i * TOKEN_GAP);
                const op = interpolate(local, [0, 8], [0, 1], {
                  extrapolateRight: 'clamp',
                });
                const scale = interpolate(local, [0, 8], [0.6, 1], {
                  extrapolateRight: 'clamp',
                });
                return (
                  <span
                    key={i}
                    style={{
                      fontFamily: theme.mono,
                      fontSize: 40,
                      fontWeight: 800,
                      color: theme.colors.output,
                      opacity: op,
                      transform: `scale(${scale})`,
                      textShadow: `0 0 16px ${theme.colors.output}88`,
                    }}
                  >
                    {tok}
                  </span>
                );
              })}
            </div>

            <CodeBadge
              value={t.label}
              color={theme.colors.output}
              fontSize={22}
              delay={20}
            />
          </div>
        </AbsoluteFill>
      </CameraRig>
    </SceneLayout>
  );
};
