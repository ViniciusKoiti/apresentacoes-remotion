import React from 'react';
import { fitTextOnNLines, type TextTransform } from '@remotion/layout-utils';

/** Stack de fonte padrão das apresentações (mesma usada nas cenas). */
const DEFAULT_FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';

interface FitTextProps {
  /** Texto a exibir (já traduzido — venha do dicionário i18n). */
  children: string;
  /** Largura máxima da caixa, em px. O texto encolhe para caber nela. */
  maxWidth: number;
  /**
   * Tamanho de fonte ALVO (o do design em PT). Nunca cresce além disso —
   * só encolhe quando a tradução é mais longa. Garante layout consistente
   * entre idiomas. Default: 52.
   */
  fontSize?: number;
  /** Número máximo de linhas antes de encolher a fonte. Default: 1. */
  maxLines?: number;
  /** Família de fonte usada para medir E renderizar (precisam bater). */
  fontFamily?: string;
  fontWeight?: number | string;
  letterSpacing?: string;
  textTransform?: TextTransform;
  lineHeight?: number;
  color?: string;
  align?: 'center' | 'left' | 'right';
  style?: React.CSSProperties;
}

/**
 * Texto que se auto-ajusta para caber numa caixa de largura fixa, encolhendo a
 * fonte (nunca além do `fontSize` alvo) quando a tradução é mais longa.
 *
 * Resolve o problema central do vídeo multi-idioma: o timing é travado na
 * trilha, então o texto não pode esticar a cena nem estourar o layout — EN/DE
 * mais longos simplesmente encolhem para o mesmo espaço do PT.
 *
 * Usa `fitTextOnNLines` (medição determinística — mesmo resultado em todo
 * frame, seguro no render). Mantém o copy curto: encolher demais fica ilegível.
 *
 * @example — título de cena que cabe em qualquer idioma
 * <FitText maxWidth={920} fontSize={52} fontWeight={700} maxLines={2}>
 *   {t.atomicity.title}
 * </FitText>
 */
export const FitText: React.FC<FitTextProps> = ({
  children,
  maxWidth,
  fontSize = 52,
  maxLines = 1,
  fontFamily = DEFAULT_FONT,
  fontWeight = 700,
  letterSpacing,
  textTransform,
  lineHeight = 1.2,
  color = '#f5f7fa',
  align = 'center',
  style,
}) => {
  const { fontSize: fittedSize } = fitTextOnNLines({
    text: children,
    maxLines,
    maxBoxWidth: maxWidth,
    fontFamily,
    fontWeight,
    letterSpacing,
    textTransform,
    maxFontSize: fontSize,
  });

  return (
    <div
      style={{
        width: maxWidth,
        fontFamily,
        fontWeight,
        fontSize: fittedSize,
        letterSpacing,
        textTransform,
        lineHeight,
        color,
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
