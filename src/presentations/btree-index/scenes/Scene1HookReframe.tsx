import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FiX } from 'react-icons/fi';
import {
  CaptionText,
  Hud,
  NeonText,
  CodeBadge,
  CinematicStage,
  CinematicCard,
  Tilt2p5D,
  LightSweep,
  useCountUp,
  useLocale,
  INTL_LOCALE,
  MONO,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Cena 1 FUNDIDA (v2) — hook invertido + reframe na MESMA cena, sem corte entre
 * as duas metades (transição interna por crossfade, não `SceneSlide`).
 *
 * Metade A (dor, ~0–90): o ator `id = 42` está parado (herói 3D — CinematicCard
 * darkChrome, valor na face) enquanto um FULL SCAN vermelho varre 1.000.000 de
 * linhas sem achá-lo (O(n)).
 * Metade B (reframe, ~90–150): "mas o índice já está ORDENADO" → surge a RAIZ do
 * B-Tree (chaves separadoras) e a pergunta é respondida — comece pela raiz.
 *
 * CUIDADO DE LAYOUT (bug corrigido): o contador de scan TERMINA e SOME antes do
 * reframe. Nunca há contador + headline-do-reframe + card 3D empilhados ao mesmo
 * tempo — só o card 3D (o ator) persiste; o bloco inferior troca counter→raiz.
 *
 * PROFUNDIDADE: kit 3D (src/lib/three) no beat de maior peso. Layering: herói 3D
 * + texto 2D Remotion POR CIMA e FORA da área do card.
 */
export const Scene1HookReframe: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const frame = useCurrentFrame();

  // Contador de scan: sobe e "não chega nunca" (O(n)); COMPLETA ~frame 78.
  const checked = useCountUp(6, 72, 0, 1_000_000);
  const xBlink = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.5));

  // Crossfade interno: a dor sai, o reframe entra — sem sobreposição.
  const phaseA = interpolate(frame, [0, 8, 78, 92], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phaseB = interpolate(frame, [92, 104], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill>
      {/* Camada 3D — o ator id=42 parado (dark chrome), persiste as duas metades. */}
      <CinematicStage
        env="neon"
        dolly={1.4}
        dollyFrames={60}
        vignette={0.7}
        cameraY={0.25}
      >
        <CinematicCard
          material="darkChrome"
          face="42"
          faceColor={C.hero}
          position={[0, 0.95, 0]}
          size={[1.5, 2.05, 0.16]}
          delay={6}
        />
      </CinematicStage>

      {/* Camada 2D Remotion — headline no topo (crossfade dor→reframe); bloco
          inferior troca counter→raiz. Nunca 3 elementos ao mesmo tempo. */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '120px 80px 190px',
          pointerEvents: 'none',
        }}
      >
        {/* TOPO — headline da dor (A) sobreposta ao reframe (B) no mesmo lugar. */}
        <div style={{ position: 'relative', width: '100%', minHeight: 120 }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              justifyContent: 'center',
              opacity: phaseA,
            }}
          >
            <CaptionText text={t.scene1.headline} size="title" fitWidth={940} />
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              justifyContent: 'center',
              opacity: phaseB,
            }}
          >
            {/* Ênfase-chave: "ORDENADO" acende (âmbar → ciano do índice). */}
            <NeonText
              text={t.scene1.reframe}
              fontSize={46}
              color={C.hero}
              emphasisColor={C.tree}
              emphasisAt={112}
              delay={94}
              style={{ maxWidth: 900 }}
            />
          </div>
        </div>

        {/* BASE — metade A: HUD do full scan + pergunta; metade B: a raiz. */}
        <div style={{ position: 'relative', width: '100%', minHeight: 180 }}>
          {/* Metade A — contador que conta a dor (some antes do reframe). */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 30,
              opacity: phaseA,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Hud
                label={t.scanLabel}
                value={checked.toLocaleString(INTL_LOCALE[locale])}
                color={C.scan}
                mono
                size={54}
              />
              <span
                style={{
                  display: 'inline-flex',
                  color: C.scan,
                  fontSize: 48,
                  opacity: xBlink,
                }}
              >
                <FiX />
              </span>
            </div>
            <CaptionText
              text={t.scene1.question}
              size="body"
              delayIn={40}
              color={C.textSecondary}
            />
          </div>

          {/* Metade B — a RAIZ do B-Tree revelada em 2.5D + badge. */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 26,
              opacity: phaseB,
            }}
          >
            <Tilt2p5D delay={98} fromDeg={20} depth={160}>
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px',
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: C.card,
                  border: `2.5px solid ${C.tree}`,
                  boxShadow: `0 0 26px ${C.tree}66, inset 0 0 22px ${C.tree}18`,
                }}
              >
                {['10', '30', '60'].map((k, i) => (
                  <span
                    key={k}
                    style={{
                      fontFamily: MONO,
                      fontSize: 44,
                      fontWeight: 800,
                      color: C.textPrimary,
                      padding: '18px 34px',
                      borderRight: i < 2 ? `2px solid ${C.tree}44` : 'none',
                    }}
                  >
                    {k}
                  </span>
                ))}
                <LightSweep delay={112} duration={40} color={C.tree} />
              </div>
            </Tilt2p5D>

            <CodeBadge
              value={t.scene1.badge}
              color={C.tree}
              delay={124}
              fontSize={20}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
