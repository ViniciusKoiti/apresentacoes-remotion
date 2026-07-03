/**
 * @reusable — a JANELA DE CONTEXTO enchendo: barra segmentada onde cada
 * segmento é um pedaço do prompt (system, histórico, arquivos, pergunta…).
 *
 * O visual recorrente das séries de custo de token: prefixo CACHEADO em verde
 * (0,1× do preço), tokens NOVOS em âmbar, e o beat de INVALIDAÇÃO — um
 * segmento que muda vira vermelho e derruba o cache de tudo que vem depois
 * (prefix matching: 1 byte mudado = cache perdido dali em diante).
 *
 *   <ContextWindow
 *     capacity={200_000}
 *     segments={[
 *       { tokens: 60_000, kind: 'cached', label: 'system + repo' },
 *       { tokens: 30_000, kind: 'cached', label: 'histórico' },
 *       { tokens: 15_000, kind: 'new',    label: 'pergunta' },
 *     ]}
 *     invalidateFrom={1} invalidateAt={90}   // histórico mudou → cai tudo dali
 *   />
 */
import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { HUES, MONO, palette } from '../theme/palette';

export type ContextSegmentKind = 'cached' | 'new';

export interface ContextSegment {
  /** Tamanho do segmento em tokens (proporcional à largura). */
  tokens: number;
  /** cached = verde (0,1×) · new = âmbar (preço cheio). Default: 'new'. */
  kind?: ContextSegmentKind;
  /** Rótulo curto sob o segmento. */
  label?: string;
  /** Frame em que o segmento enche. Default: staggered a partir do `delay`. */
  at?: number;
}

export interface ContextWindowProps {
  /** Capacidade total da janela (ex.: 200_000). */
  capacity: number;
  segments: ContextSegment[];
  /** Frame de entrada. Default: 0. */
  delay?: number;
  /** Frames entre o preenchimento de cada segmento. Default: 14. */
  stagger?: number;
  /**
   * Beat de INVALIDAÇÃO: a partir do segmento `invalidateFrom` (inclusive),
   * tudo vira vermelho no frame `invalidateAt` — o prefixo até ali sobrevive.
   */
  invalidateFrom?: number;
  invalidateAt?: number;
  /** Largura da barra em px. Default: 880. */
  width?: number;
  /** Altura da barra em px. Default: 62. */
  height?: number;
  /** Rótulo da capacidade na ponta (ex.: '200k'). Default: derivado. */
  capacityLabel?: string;
  style?: CSSProperties;
}

const KIND_COLOR: Record<ContextSegmentKind, string> = {
  cached: HUES.green,
  new: HUES.amber,
};

const fmtK = (n: number) =>
  n >= 1000 ? `${Math.round(n / 1000)}k` : String(n);

export const ContextWindow: React.FC<ContextWindowProps> = ({
  capacity,
  segments,
  delay = 0,
  stagger = 14,
  invalidateFrom,
  invalidateAt,
  width = 880,
  height = 62,
  capacityLabel,
  style,
}) => {
  const frame = useCurrentFrame();

  const invalidated = (i: number): number =>
    invalidateFrom !== undefined &&
    invalidateAt !== undefined &&
    i >= invalidateFrom
      ? interpolate(frame, [invalidateAt, invalidateAt + 10], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Posição inicial de cada segmento em tokens (soma dos anteriores — puro).
  const starts = segments.map((_, i) =>
    segments.slice(0, i).reduce((acc, s) => acc + s.tokens, 0),
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        width,
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width,
          height,
          borderRadius: 12,
          border: `1.5px solid ${palette.cardBorder}`,
          backgroundColor: 'rgba(8,10,16,0.5)',
          overflow: 'hidden',
        }}
      >
        {segments.map((seg, i) => {
          const at = seg.at ?? delay + i * stagger;
          const fill = interpolate(frame, [at, at + 12], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const inv = invalidated(i);
          const kind = seg.kind ?? 'new';
          const baseColor = KIND_COLOR[kind];
          const color = inv > 0.5 ? HUES.red : baseColor;
          const left = (starts[i] / capacity) * width;
          const w = (seg.tokens / capacity) * width * fill;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left,
                top: 0,
                width: w,
                height: '100%',
                backgroundColor: `${color}33`,
                borderRight: `2px solid ${color}`,
                boxShadow: `inset 0 0 18px ${color}22`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                // flash na invalidação
                opacity: inv > 0 ? 1 - 0.25 * Math.sin(inv * Math.PI) : 1,
              }}
            >
              {w > 90 && (
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 20,
                    fontWeight: 700,
                    color,
                  }}
                >
                  {fmtK(seg.tokens)}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Rótulos: segmentos à esquerda, capacidade na ponta direita */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: MONO,
          fontSize: 19,
          color: palette.textSecondary,
        }}
      >
        <span>
          {segments
            .map((s) => s.label)
            .filter(Boolean)
            .join(' · ')}
        </span>
        <span>de {capacityLabel ?? fmtK(capacity)}</span>
      </div>
    </div>
  );
};
