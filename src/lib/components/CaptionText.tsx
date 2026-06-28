import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { fitTextOnNLines } from '@remotion/layout-utils';
import { neonText, neonIntensity } from '../fx/neon';

const sizeMap = {
  headline: { fontSize: 72, lineHeight: 1.15, fontWeight: 800 },
  title: { fontSize: 52, lineHeight: 1.2, fontWeight: 700 },
  body: { fontSize: 36, lineHeight: 1.4, fontWeight: 500 },
};

/** Stack medida/renderizada quando `fitWidth` está ativo (igual à das cenas). */
const FIT_FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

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
  /**
   * Ativa auto-fit: encolhe a fonte do texto principal para caber nesta
   * largura (px), sem nunca crescer além do preset de `size`. Essencial em
   * vídeo multi-idioma — traduções mais longas cabem no mesmo espaço/tempo.
   */
  fitWidth?: number;
  /** Linhas máximas antes de encolher quando `fitWidth` está ativo. Default: 2. */
  fitMaxLines?: number;
  /**
   * Glow neon no texto principal (look terminal high-tech). `true` = intensidade
   * 1; número = intensidade custom; default desligado. A cor do glow segue `color`.
   * Ignorado quando a fonte renderizada fica abaixo de 40px (body/`fitWidth`
   * encolhido): o halo borra a borda e custa legibilidade em texto pequeno.
   */
  neon?: boolean | number;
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
  fitWidth,
  fitMaxLines = 2,
  neon = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const glow = neonIntensity(neon);
  const f = Math.max(0, frame - delayIn);

  // Ease-out na entrada (curva de desaceleração do Material) — ver
  // docs/deep-research/melhorias-layout-videos.md (P4).
  const easing = Easing.out(Easing.cubic);

  const opacity = interpolate(f, [0, 18], [0, 1], {
    extrapolateRight: 'clamp',
    easing,
  });
  const translateY = interpolate(f, [0, 18], [24, 0], {
    extrapolateRight: 'clamp',
    easing,
  });
  const subOpacity = interpolate(f, [12, 28], [0, 1], {
    extrapolateRight: 'clamp',
    easing,
  });
  const subTranslateY = interpolate(f, [12, 28], [16, 0], {
    extrapolateRight: 'clamp',
    easing,
  });

  const typography = sizeMap[size];

  // Auto-fit opcional: encolhe a fonte (nunca além do preset) para o texto
  // traduzido caber em `fitWidth`. Medição determinística → estável no render.
  const fitted = fitWidth
    ? fitTextOnNLines({
        text,
        maxLines: fitMaxLines,
        maxBoxWidth: fitWidth,
        fontFamily: FIT_FONT,
        fontWeight: typography.fontWeight,
        letterSpacing: '-0.02em',
        maxFontSize: typography.fontSize,
      }).fontSize
    : typography.fontSize;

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
          fontSize: fitted,
          ...(fitWidth ? { fontFamily: FIT_FONT } : {}),
          // Glow só em texto grande (≥40px): o halo borra a borda e custa
          // legibilidade em corpo pequeno (peer-reviewed) — abaixo de 40px,
          // incluindo quando `fitWidth` encolhe a fonte, o glow é ignorado.
          // Ver docs/deep-research/melhorias-layout-videos.md (P3).
          ...(glow > 0 && fitted >= 40 ? neonText(color, glow) : {}),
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
