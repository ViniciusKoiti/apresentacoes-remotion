/**
 * @reusable — depende só de <SceneLayout> e <CaptionText> da lib.
 * Os defaults seguem o tema dark deste projeto; sobrescreva por props.
 */
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { SceneLayout } from './SceneLayout';
import { CaptionText } from './CaptionText';

interface Props {
  /** Pergunta de dois lados defensáveis. Ex.: "Postgres ou banco dedicado?". */
  question: string;
  /** Chamada pra ação. Ex.: "Comenta aí". */
  cta: string;
  /**
   * Ícone opcional ao lado do CTA — use `react-icons` (SVG). Emoji colorido
   * (👇) vira "tofu" no Chrome headless deste ambiente, então o glifo de
   * comentário/seta entra como ícone, não na string traduzível. Herda `ctaColor`.
   */
  ctaIcon?: React.ReactNode;
  /** Cor da linha de CTA. Default: âmbar (#fbbf24). */
  ctaColor?: string;
  /** Escala tipográfica da pergunta. Default: 'title'. */
  size?: 'headline' | 'title' | 'body';
  /** Frame em que o fade pro fundo começa. Default: 46. */
  fadeOutAt?: number;
  /** Duração do fade em frames. Default: 12. */
  fadeDuration?: number;
  /** Largura-alvo do auto-fit da pergunta em px. Default: 920. */
  fitWidth?: number;
  /** Cor de fundo da cena. Default: #111318. */
  bg?: string;
}

/**
 * Beat final de engajamento padrão (diretriz 5 do CLAUDE.md): pergunta de
 * dois lados pra puxar comentário e, nos últimos frames, tudo apaga pro
 * fundo puro — quando o Reel loopa, a emenda com o frame 0 fica invisível.
 *
 * @example
 * <CtaScene
 *   question={t.scene6.question}
 *   cta={t.scene6.cta}
 *   ctaColor={theme.colors.recall}
 * />
 */
export const CtaScene: React.FC<Props> = ({
  question,
  cta,
  ctaIcon,
  ctaColor = '#fbbf24',
  size = 'title',
  fadeOutAt = 46,
  fadeDuration = 12,
  fitWidth = 920,
  bg = '#111318',
}) => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(
    frame,
    [fadeOutAt, fadeOutAt + fadeDuration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  // O ícone do CTA acompanha o fade-in do texto (delayIn=14 do <CaptionText>).
  const iconOpacity = interpolate(frame, [14, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <SceneLayout justify="center" bg={bg}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 36,
          }}
        >
          <CaptionText
            text={question}
            size={size}
            delayIn={0}
            fitWidth={fitWidth}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <CaptionText text={cta} size="body" delayIn={14} color={ctaColor} />
            {ctaIcon && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  color: ctaColor,
                  fontSize: 36,
                  opacity: iconOpacity,
                }}
              >
                {ctaIcon}
              </span>
            )}
          </div>
        </div>
      </SceneLayout>
    </AbsoluteFill>
  );
};
