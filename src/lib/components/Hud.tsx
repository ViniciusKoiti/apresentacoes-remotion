/**
 * @reusable — depende só do tema base e do kit neon da lib.
 *
 * Chip de HUD: rótulo pequeno + valor grande e luminoso. É o padrão
 * "contador que conta a história" da diretriz 6 — o mesmo par label/valor
 * que vinha sendo reescrito à mão em cada apresentação (busca-binária,
 * selection-sort, pgvector, vector-db).
 *
 * O componente é presentacional: quem anima o número é o chamador
 * (`useCountUp` + `toLocaleString(INTL_LOCALE[locale])`), preservando o
 * controle de i18n e de sincronização por frame.
 */
import type { CSSProperties } from 'react';
import { useAnimateIn } from '../hooks/useAnimateIn';
import { neonText, neonIntensity } from '../fx/neon';
import { palette, FONT, MONO } from '../theme/palette';

export interface HudProps {
  /** Rótulo pequeno ao lado do valor (ex.: "passos", "comparações"). */
  label?: string;
  /** Valor já formatado (número via `toLocaleString(INTL_LOCALE[locale])`). */
  value: string | number;
  /** Cor do valor (e do glow). Default: âmbar do tema. */
  color?: string;
  /** Cor do rótulo. Default: texto secundário do tema. */
  labelColor?: string;
  /** Tamanho da fonte do valor em px. Default: 58. */
  size?: number;
  /** Tamanho da fonte do rótulo em px. Default: 34 (nunca abaixo de 24). */
  labelSize?: number;
  /** Valor em fonte mono (literais/contadores técnicos). Default: false. */
  mono?: boolean;
  /** Glow neon no valor: boolean ou intensidade 0–1. Default: true. */
  neon?: boolean | number;
  /** Frame (relativo à cena) em que o chip entra com fade+slide. Default: 0. */
  delay?: number;
  /** Rótulo depois do valor em vez de antes (ex.: "3 comparações"). */
  labelAfter?: boolean;
  style?: CSSProperties;
}

/**
 * @example — contador de passos sincronizado
 * const steps = useCountUp(30, 90, 0, 30);
 * <Hud label={t.hud.steps} value={steps} color={theme.colors.fast} />
 */
export const Hud: React.FC<HudProps> = ({
  label,
  value,
  color = palette.amber,
  labelColor = palette.textSecondary,
  size = 58,
  labelSize = 34,
  mono = false,
  neon = true,
  delay = 0,
  labelAfter = false,
  style,
}) => {
  const anim = useAnimateIn(delay, 14, 14);
  const glow = neonIntensity(neon);

  const labelEl = label ? (
    <span style={{ fontSize: labelSize, fontFamily: FONT, color: labelColor }}>
      {label}
    </span>
  ) : null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 12,
        ...anim.style,
        ...style,
      }}
    >
      {!labelAfter && labelEl}
      <span
        style={{
          fontSize: size,
          fontWeight: 800,
          fontFamily: mono ? MONO : FONT,
          fontVariantNumeric: 'tabular-nums',
          color,
          ...(glow > 0 ? neonText(color, glow * 0.6) : {}),
        }}
      >
        {value}
      </span>
      {labelAfter && labelEl}
    </div>
  );
};
