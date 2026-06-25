import { interpolate, useCurrentFrame } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  StampMark,
  SceneSlide,
  MONO,
} from '../../../lib';
import { StoragePage } from '../components/StoragePage';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Hook invertido (diretriz 1): a quebra de modelo mental no frame 0 — a "linha"
 * de planilha leva um carimbo ✗ no primeiro meio segundo. A promessa ("mora
 * numa página de 8 KB") e o ator (a página vazia) entram depois.
 */
export const Scene1Hook: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();
  const pageIn = interpolate(frame, [46, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <SceneSlide exitAt={108}>
      <SceneLayout justify="center">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 44,
          }}
        >
          <CaptionText text={t.s1.headline} size="title" fitWidth={940} />

          {/* a "linha" de planilha — o modelo mental errado, carimbado */}
          <StampMark mark="✗" at={12} color={C.miss} rotate={-10}>
            <div
              style={{
                display: 'flex',
                gap: 6,
                padding: 8,
                borderRadius: 10,
                background: C.card,
                border: `2px solid ${C.miss}aa`,
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 18,
                  color: C.miss,
                  alignSelf: 'center',
                  padding: '0 8px',
                }}
              >
                {t.s1.strike}
              </span>
              {[120, 90, 110, 70].map((w, i) => (
                <span
                  key={i}
                  style={{
                    width: w,
                    height: 44,
                    borderRadius: 6,
                    background: `${C.textSecondary}22`,
                    border: `1px solid ${C.textSecondary}33`,
                  }}
                />
              ))}
            </div>
          </StampMark>

          {/* o ator entra: a página vazia de 8 KB */}
          <div style={{ opacity: pageIn, transform: `scale(${pageIn})` }}>
            <StoragePage width={320} height={300} delay={46} />
          </div>

          <CaptionText
            text={t.s1.sub}
            size="body"
            delayIn={56}
            color={C.textSecondary}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
