/**
 * @reusable — tokens de LLM aparecendo, um por vez ou todos juntos.
 *
 * Promovido do `output-vs-input` (Scene3Output): é O visual das séries de
 * custo de token. Dois modos que contam a história do preço:
 *
 *   mode="sequential" → DECODE (output): um token por vez, gap fixo — caro,
 *                       não paraleliza (é por isso que output custa 5×).
 *   mode="parallel"   → PREFILL (input): todos os tokens acendem JUNTOS num
 *                       passe só — barato.
 *
 *   <TokenStream tokens={['O', 'banco', 'lê', 'a', 'página']} gap={12} />
 *   <TokenStream tokens={...} mode="parallel" variant="chip" />
 */
import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { MONO, palette } from '../theme/palette';

export interface TokenStreamProps {
  tokens: string[];
  /** 'sequential' (decode, um por vez) ou 'parallel' (prefill, todos juntos). Default: 'sequential'. */
  mode?: 'sequential' | 'parallel';
  /** Frame (relativo à cena) do primeiro token. Default: 0. */
  delay?: number;
  /** Frames entre tokens no modo sequential. Default: 12. */
  gap?: number;
  /** Cor dos tokens. Default: vermelho (output/caro) — use ciano p/ input. */
  color?: string;
  /** Texto puro com glow ('text') ou chip com borda ('chip'). Default: 'text'. */
  variant?: 'text' | 'chip';
  fontSize?: number;
  /** Largura máxima antes de quebrar linha. Default: 860. */
  maxWidth?: number;
  style?: CSSProperties;
}

export const TokenStream: React.FC<TokenStreamProps> = ({
  tokens,
  mode = 'sequential',
  delay = 0,
  gap = 12,
  color = palette.red,
  variant = 'text',
  fontSize = 40,
  maxWidth = 860,
  style,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: variant === 'chip' ? 12 : 14,
        maxWidth,
        minHeight: fontSize * 1.6,
        ...style,
      }}
    >
      {tokens.map((tok, i) => {
        const start = mode === 'sequential' ? delay + i * gap : delay + i * 1;
        const local = frame - start;
        if (local < 0) return null;
        const op = interpolate(local, [0, 8], [0, 1], {
          extrapolateRight: 'clamp',
        });
        const scale = interpolate(local, [0, 8], [0.6, 1], {
          extrapolateRight: 'clamp',
        });
        return (
          <span
            key={i}
            style={{
              fontFamily: MONO,
              fontSize,
              fontWeight: 800,
              color,
              opacity: op,
              transform: `scale(${scale})`,
              ...(variant === 'chip'
                ? {
                    padding: '4px 14px',
                    borderRadius: 10,
                    border: `1.5px solid ${color}88`,
                    backgroundColor: `${color}14`,
                  }
                : {
                    textShadow: `0 0 16px ${color}88`,
                  }),
            }}
          >
            {tok}
          </span>
        );
      })}
    </div>
  );
};
