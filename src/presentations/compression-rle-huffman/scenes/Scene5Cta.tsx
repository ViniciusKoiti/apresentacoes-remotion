import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FiArrowDown } from 'react-icons/fi';
import {
  SceneBackground,
  SceneLayout,
  CaptionText,
  NeonText,
  CameraRig,
  useFadeToLoop,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';
import { MessageBar, type ByteCellDef } from '../components/MessageBar';

const C = theme.colors;
const MESSAGE = 'AAAAA BBB CC';

/**
 * CTA de dois lados (diretriz 5). A pergunta "RLE ou Huffman?" troca de cor na
 * ênfase — ciano (RLE) → roxo (Huffman) — via <NeonText emphasisAt>. O ator
 * fecha em repouso: a MESMA mensagem, agora VERDE (sobreviveu sem perder nada).
 * Fade pro fundo puro nos últimos ~12 frames (108→120) — emenda do loop
 * invisível.
 *
 * Nota: <NeonText> tem uma cor por vez, então a frase inteira pulsa de ciano
 * pra roxo (em vez de colorir cada nome separadamente) — é o que o primitivo
 * da lib entrega; mantém os dois caminhos representados pelas duas cores.
 */
export const Scene5Cta: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  const fadeOut = useFadeToLoop(108, 12);
  const arrowOpacity = interpolate(frame, [40, 54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cells: ByteCellDef[] = [...MESSAGE].map((ch) => ({
    char: ch,
    color: C.win,
    dim: ch === ' ',
  }));

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      {/* Push-in sutil por cena (rampFrames = 120 = duração do CTA). */}
      <CameraRig zoom={0.08} rampFrames={120} driftX={12} driftY={8}>
        <SceneBackground variant="grid" accents={[C.run, C.tree]} />
        <SceneLayout justify="center" bg="transparent">
          <div
            style={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 40,
            }}
          >
            {/* O ator em repouso: a mesma mensagem, intacta, agora verde. */}
            <MessageBar
              cells={cells}
              delay={4}
              cellWidth={42}
              cellHeight={54}
              fontSize={24}
            />

            {/* intensity alta → pico de luminância pleno no miolo da janela
              (~f50–70 / global 830–850), bem legível antes do fade-out. */}
            <NeonText
              text={t.scene5.question}
              fontSize={60}
              color={C.run}
              emphasisColor={C.tree}
              emphasisAt={30}
              delay={8}
              intensity={1.5}
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <CaptionText
                text={t.scene5.cta}
                size="body"
                delayIn={28}
                color={C.accent}
              />
              <span
                style={{
                  display: 'inline-flex',
                  color: C.accent,
                  fontSize: 36,
                  opacity: arrowOpacity,
                }}
              >
                <FiArrowDown />
              </span>
            </div>
          </div>
        </SceneLayout>
      </CameraRig>
    </AbsoluteFill>
  );
};
