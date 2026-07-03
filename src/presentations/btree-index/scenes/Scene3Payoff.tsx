import { AbsoluteFill } from 'remotion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';
import {
  CaptionText,
  CodeBadge,
  NeonText,
  CinematicStage,
  CinematicCard,
  MONO,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * PAYOFF concentrado (diretriz 3, v2 SEM gráfico): o contraste numa tela só —
 * `1.000.000 → 3` (linhas varridas → saltos) como ÚNICO elemento grande. O
 * `ComplexityChart` foi removido na v2 (curva O(n)×O(log n) era abstrata demais
 * pro Reel — o contraste numérico carrega o "aha" sozinho). A folha aponta a
 * linha (ctid — gancho com a página de 8 KB da Semana 1: cada salto ≈ 1 I/O).
 *
 * PROFUNDIDADE: kit cinematográfico 3D — o beat de maior impacto abre o herói
 * (a folha, id = 42 em vidro verde) sob preset neon com push-in de câmera.
 * Layering: herói 3D + NeonText 2D Remotion POR CIMA.
 */
export const Scene3Payoff: React.FC = () => {
  const t = useStrings();
  const emphasis = 70; // local → global ~460: o "achou" (âmbar → verde)

  return (
    <AbsoluteFill>
      {/* Camada 3D — a folha achada: id = 42 (dark chrome, valor verde na face),
          como um "troféu" no alto; push-in no ✓. Sem o gráfico embaixo (v2), o
          herói pode descer um pouco pro centro respirar com o número. */}
      <CinematicStage
        env="neon"
        dolly={1.3}
        dollyFrames={40}
        vignette={0.55}
        cameraY={0.28}
      >
        <CinematicCard
          material="darkChrome"
          face="42"
          faceColor={C.found}
          position={[0, 1.05, 0]}
          size={[1.5, 2.05, 0.16]}
          delay={8}
        />
      </CinematicStage>

      {/* Camada 2D Remotion — overlay nítido por cima do herói 3D. O contraste
          numérico é o ÚNICO elemento grande do payoff (v2, sem chart). */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '120px 60px 200px',
          pointerEvents: 'none',
        }}
      >
        <CaptionText text={t.scene3.headline} size="title" fitWidth={940} />

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 26,
          }}
        >
          <NeonText
            text={t.scene3.payoff}
            fontSize={80}
            color={C.hero}
            emphasisColor={C.found}
            emphasisAt={emphasis}
            delay={26}
          />

          {/* ctid → linha (gancho storage-page: cada salto ≈ 1 página de 8 KB). */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span
              style={{ display: 'inline-flex', color: C.found, fontSize: 30 }}
            >
              <FiCheck />
            </span>
            <CodeBadge value="ctid" color={C.found} delay={emphasis} />
            <span
              style={{ display: 'inline-flex', color: C.row, fontSize: 26 }}
            >
              <FiArrowRight />
            </span>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.row,
                padding: '8px 18px',
                borderRadius: 10,
                border: `2px solid ${C.row}`,
                background: `${C.row}14`,
              }}
            >
              8 KB
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
