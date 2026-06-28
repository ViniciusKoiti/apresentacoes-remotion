import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  SceneSlide,
  HeroToken,
} from '../../../lib';
import { useCurrentFrame, interpolate } from 'remotion';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const R = 130;
const C = 2 * Math.PI * R;

// Padrão de QR fixo (7×7) — determinístico, com "finder patterns" nos cantos.
const QR = [
  [1, 1, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 0, 1, 1],
  [1, 1, 1, 0, 1, 0, 0],
  [0, 0, 0, 1, 0, 1, 0],
  [1, 0, 1, 0, 1, 1, 1],
  [0, 1, 0, 1, 0, 0, 1],
  [1, 1, 0, 0, 1, 0, 1],
];

/** O ator-herói vira QR depois de pagar dentro da janela do TTL. */
const QrCode: React.FC<{ opacity: number }> = ({ opacity }) => (
  <div
    style={{
      position: 'absolute',
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 18px)',
      gridTemplateRows: 'repeat(7, 18px)',
      gap: 3,
      padding: 12,
      background: '#0c0e13',
      borderRadius: 12,
      boxShadow: `0 0 28px ${theme.colors.lock}88`,
      opacity,
    }}
  >
    {QR.flat().map((b, i) => (
      <div
        key={i}
        style={{
          width: 18,
          height: 18,
          background: b ? theme.colors.lock : 'transparent',
          borderRadius: 2,
        }}
      />
    ))}
  </div>
);

/**
 * Checkout com TTL: um relógio circular conta para baixo acima do assento. Se
 * esgotar, a trava quebraria e o assento voltaria pra fila — mas o herói paga a
 * tempo e o pedido vira um QR (ingresso). Termos crus `TTL`/`QR` ficam em mono,
 * sem glow (CodeBadge).
 */
export const Scene6Ttl: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  // O anel depleta (a janela do TTL escoando).
  const p = interpolate(frame, [12, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Vira âmbar perto do fim (urgência).
  const ringColor = p > 0.7 ? theme.colors.hero : theme.colors.queue;

  // Swap herói → QR (pagou dentro da janela).
  const heroOpacity = interpolate(frame, [66, 80], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const qrOpacity = interpolate(frame, [72, 88], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneSlide enter exitAt={102}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.queue]} />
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
          <CaptionText
            text={t.checkout}
            size="title"
            delayIn={6}
            fitWidth={940}
          />

          <div
            style={{
              position: 'relative',
              width: 320,
              height: 320,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width={320}
              height={320}
              style={{ position: 'absolute', transform: 'rotate(-90deg)' }}
            >
              <circle
                cx={160}
                cy={160}
                r={R}
                fill="none"
                stroke={theme.colors.nodeBorder}
                strokeWidth={14}
              />
              <circle
                cx={160}
                cy={160}
                r={R}
                fill="none"
                stroke={ringColor}
                strokeWidth={14}
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * p}
              />
            </svg>

            <div style={{ opacity: heroOpacity, position: 'absolute' }}>
              <HeroToken size={96} delay={6} />
            </div>
            <QrCode opacity={qrOpacity} />
          </div>

          <CodeBadge
            value="TTL = 5 min"
            color={theme.colors.queue}
            fontSize={22}
            delay={14}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
