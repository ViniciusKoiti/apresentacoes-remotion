import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FiArrowDown } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  NeonText,
  CaptionText,
  useFadeToLoop,
} from '../../../lib';
import { KeyToken } from '../components/KeyToken';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * CTA de dois lados (diretriz 5) + fio condutor da série (o próximo andar) e o
 * ator id = 42 em REPOUSO — verde, achado, assentado. Fade pro grid puro nos
 * últimos ~12 frames (78→90) pra emenda do loop ficar invisível: o frame 599
 * casa com o frame 0 (tag estrutura:loop).
 *
 * PROFUNDIDADE: 2D puro — consistente com os CTAs do resto do canal.
 */
export const Scene4Cta: React.FC = () => {
  const t = useStrings();
  const frame = useCurrentFrame();

  const fadeOut = useFadeToLoop(78, 12);
  const ctaOpacity = interpolate(frame, [30, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <SceneBackground variant="grid" accents={[C.found, C.hero]} />
      <SceneLayout justify="center" bg="transparent">
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 36,
          }}
        >
          {/* O ator em repouso — achado (verde), assentado. */}
          <KeyToken delay={6} foundAt={6} size={38} />

          <NeonText
            text={t.scene4.question}
            fontSize={44}
            color={C.found}
            delay={10}
            style={{ maxWidth: 920 }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <CaptionText
              text={t.scene4.cta}
              size="body"
              delayIn={30}
              color={C.found}
            />
            <span
              style={{
                display: 'inline-flex',
                color: C.found,
                fontSize: 34,
                opacity: ctaOpacity,
              }}
            >
              <FiArrowDown />
            </span>
          </div>

          <CaptionText
            text={t.scene4.next}
            size="body"
            delayIn={50}
            color={C.textSecondary}
            fitWidth={900}
          />
        </div>
      </SceneLayout>
    </AbsoluteFill>
  );
};
