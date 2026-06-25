import { interpolate, useCurrentFrame } from 'remotion';
import { Beat } from '../components/Beat';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Slide 7 (estático) — fecho de série: "agora você sabe ONDE o dado mora" e a
 * seta pro próximo andar ("como o banco ACHA"). A pergunta de dois lados e as
 * hashtags ficam na legenda do post (cta.body / hashtags do dicionário).
 */
export const Slide7Outro: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();
  const up = interpolate(frame, [10, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <Beat headline={t.s7.headline} sub={t.s7.sub}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            opacity: up,
            transform: `translateY(${(1 - up) * 16}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            color: C.hit,
          }}
        >
          <span style={{ fontSize: 52, fontWeight: 800, lineHeight: 1 }}>
            ↑
          </span>
          <span
            style={{ fontSize: 19, fontWeight: 600, color: C.textSecondary }}
          >
            {t.s7.next}
          </span>
        </div>
        <StoragePage
          width={300}
          height={380}
          delay={4}
          contentDelay={10}
          pointers={5}
          tuples={5}
          highlight={2}
        />
      </div>
    </Beat>
  );
};
