import { interpolate, useCurrentFrame } from 'remotion';

const sizeMap = {
  headline: { fontSize: 72, lineHeight: 1.15, fontWeight: 800 },
  title:    { fontSize: 52, lineHeight: 1.20, fontWeight: 700 },
  body:     { fontSize: 36, lineHeight: 1.40, fontWeight: 500 },
};

interface Props {
  /** Texto principal. */
  text: string;
  /** Subtítulo opcional — aparece com leve delay após o texto. */
  sub?: string;
  /** Frame em que a animação começa. Default: 0. */
  delayIn?: number;
  /** Escala tipográfica. Default: 'title'. */
  size?: keyof typeof sizeMap;
  /** Alinhamento do texto. Default: 'center'. */
  align?: 'center' | 'left';
  /** Cor do texto principal. Default: #f5f7fa. */
  color?: string;
  /** Cor do subtítulo. Default: #aab2c0. */
  subColor?: string;
  style?: React.CSSProperties;
}

/**
 * Bloco de texto animado com fade-in + slide-up.
 *
 * Oferece três escalas tipográficas prontas (`headline`, `title`, `body`)
 * e um subtítulo opcional que aparece com delay natural após o texto.
 * Sem dependências de tema — todas as cores são props com defaults dark.
 *
 * @example — uso mínimo
 * <CaptionText text="Título da cena" />
 *
 * @example — com subtítulo e escala maior
 * <CaptionText
 *   text="Escolher banco não é hype."
 *   sub="É decisão arquitetural."
 *   size="headline"
 *   delayIn={10}
 * />
 *
 * @example — tema claro
 * <CaptionText text="Hello" color="#1a1a2e" subColor="#666" align="left" />
 */
export const CaptionText: React.FC<Props> = ({
  text,
  sub,
  delayIn = 0,
  size = 'title',
  align = 'center',
  color = '#f5f7fa',
  subColor = '#aab2c0',
  style,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delayIn);

  const opacity     = interpolate(f, [0, 18], [0, 1], { extrapolateRight: 'clamp' });
  const translateY  = interpolate(f, [0, 18], [24, 0], { extrapolateRight: 'clamp' });
  const subOpacity  = interpolate(f, [12, 28], [0, 1], { extrapolateRight: 'clamp' });
  const subTranslateY = interpolate(f, [12, 28], [16, 0], { extrapolateRight: 'clamp' });

  const typography = sizeMap[size];

  return (
    <div style={{ textAlign: align, maxWidth: 920, width: '100%', ...style }}>
      <p
        style={{
          margin: 0,
          color,
          opacity,
          transform: `translateY(${translateY}px)`,
          letterSpacing: '-0.02em',
          ...typography,
        }}
      >
        {text}
      </p>
      {sub && (
        <p
          style={{
            margin: '20px 0 0',
            color: subColor,
            fontSize: 32,
            fontWeight: 400,
            lineHeight: 1.5,
            opacity: subOpacity,
            transform: `translateY(${subTranslateY}px)`,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
};
