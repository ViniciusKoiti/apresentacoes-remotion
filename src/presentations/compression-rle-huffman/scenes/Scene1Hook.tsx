import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import {
  SceneBackground,
  SceneLayout,
  CaptionText,
  CameraRig,
  useCountUp,
  useLocale,
  INTL_LOCALE,
  MONO,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';
import { MessageBar, type ByteCellDef } from '../components/MessageBar';

const C = theme.colors;
const MESSAGE = 'AAAAA BBB CC'; // 12 tiles; só as 10 LETRAS contam = 10 bytes = 80 bits (os 2 espaços são decorativos)

/**
 * Hook invertido (diretriz 1): a dor concreta JÁ no frame 0 — a mensagem inteira
 * desenhada como "bytes" vermelhos ("gordos"), com o contador subindo a 80 bits
 * (10 letras × 8 bits; os 2 espaços são decorativos e não contam). O ator nasce
 * aqui, visível e legível no frame 0. A tese-pergunta entra depois.
 *
 * SEM exit-slide: a virada hook→RLE (cena 2) é CORTE SECO + drop @120
 * (diretriz 7) — mais forte que qualquer wipe.
 */
export const Scene1Hook: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();
  const locale = useLocale();

  const bits = useCountUp(30, 24, 0, 80);
  const bitsOpacity = interpolate(frame, [30, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cells: ByteCellDef[] = [...MESSAGE].map((ch) => ({
    char: ch,
    color: C.full,
    dim: ch === ' ',
  }));

  return (
    <AbsoluteFill>
      {/* Push-in sutil por cena (rampFrames = 120 = duração do hook). */}
      <CameraRig zoom={0.11} rampFrames={120} driftX={16} driftY={10}>
        <SceneBackground variant="grid" accents={[C.full, C.accent]} />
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
            {/* delayIn negativo: a dor já entra "pré-rolada" → legível no frame 0
              (sem nascer preta), sem mudar o look da curva de entrada. */}
            <CaptionText
              text={t.scene1.pain}
              size="title"
              fitWidth={960}
              delayIn={-14}
            />

            {/* O ator: a mensagem inteira, cada char = 1 byte (barra "gorda").
              delay negativo + stagger curto → a barra vermelha está visível e
              legível no frame 0 (cascade já quase completa), totalmente assentada
              por ~f4. */}
            <MessageBar cells={cells} delay={-20} stagger={1} />

            <span
              style={{
                fontFamily: MONO,
                fontWeight: 800,
                fontSize: 44,
                color: C.full,
                opacity: bitsOpacity,
                textShadow: `0 0 18px ${C.full}66`,
              }}
            >
              {bits.toLocaleString(INTL_LOCALE[locale])} bits
            </span>

            <CaptionText
              text={t.scene1.question}
              size="body"
              delayIn={62}
              color={C.textSecondary}
              fitWidth={960}
            />
          </div>
        </SceneLayout>
      </CameraRig>
    </AbsoluteFill>
  );
};
