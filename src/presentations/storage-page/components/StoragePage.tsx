import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { MONO, FitText } from '../../../lib';
import { theme } from '../theme';

/**
 * O ATOR da apresentação: uma página de disco de 8 KB.
 *
 * O mesmo bloco atravessa o carrossel (Dia 1) e o Reel D2, mudando só o que
 * está dentro: nasce vazio → ganha header + array de item pointers (topo) +
 * tuplas (base) com o espaço livre encolhendo no meio → uma tupla é endereçada
 * (`ctid`) e iluminada em verde (o acerto do índice).
 *
 * Layout em coluna: [header] · [item pointers ↓] · [espaço livre (flex)] ·
 * [tuplas ↑ ancoradas na base]. O espaço livre usa `flex: 1`, então encolhe
 * sozinho conforme ponteiros e tuplas crescem — o mesmo movimento que a cena
 * anima e que o slide congela.
 *
 * Sem hooks por célula (pop puro via interpolate) para permitir contagens
 * variáveis por cena sem violar as regras de hooks.
 */

/** Pop de entrada (scale + opacity) determinístico — seguro no render. */
function pop(frame: number, start: number, dur = 14) {
  const opacity = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, [start, start + dur], [0.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.6)),
  });
  return { opacity, scale };
}

export interface StoragePageProps {
  width?: number;
  height?: number;
  /** Frame em que o bloco entra. Default: 0. */
  delay?: number;
  /** Mostra o cabeçalho da página (faixa ciano). Default: true. */
  showHeader?: boolean;
  /** Quantidade de item pointers no topo. Default: 0. */
  pointers?: number;
  /** Quantidade de tuplas na base. Default: 0. */
  tuples?: number;
  /** Índice (0 = base) da tupla destacada em verde (acerto do índice/ctid). */
  highlight?: number | null;
  /** Badge `ctid (0, N)` flutuando ao lado da tupla destacada. */
  ctidLabel?: string;
  /** Rótulos de anatomia (i18n) ao lado das camadas. */
  labels?: { header: string; pointers: string; free: string; tuples: string };
  /** Chip mono "8 KB" no canto superior direito. Default: true. */
  showSize?: boolean;
  /** Frame a partir do qual as células fazem pop (stagger). Default: delay+8. */
  contentDelay?: number;
}

const C = theme.colors;
const POINTER_STAGGER = 3;
const TUPLE_STAGGER = 5;

export const StoragePage: React.FC<StoragePageProps> = ({
  width = 440,
  height = 640,
  delay = 0,
  showHeader = true,
  pointers = 0,
  tuples = 0,
  highlight = null,
  ctidLabel,
  labels,
  showSize = true,
  contentDelay,
}) => {
  const frame = useCurrentFrame();
  const cStart = contentDelay ?? delay + 8;

  // Entrada do bloco inteiro.
  const block = pop(frame, delay, 18);

  const pad = 18;
  const pulse = 0.5 + 0.5 * Math.sin((frame - cStart) * 0.18);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        opacity: block.opacity,
        transform: `scale(${block.scale})`,
      }}
    >
      {/* Chip de tamanho — "8 KB" */}
      {showSize && (
        <div
          style={{
            position: 'absolute',
            top: -16,
            right: -14,
            zIndex: 3,
            fontFamily: MONO,
            fontSize: 20,
            fontWeight: 700,
            color: C.page,
            background: C.nodeBg,
            border: `1.5px solid ${C.page}66`,
            borderRadius: 8,
            padding: '4px 12px',
            opacity: interpolate(frame, [delay + 6, delay + 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          8 KB
        </div>
      )}

      <div
        style={{
          width: '100%',
          height: '100%',
          boxSizing: 'border-box',
          background: C.card,
          border: `2px solid ${C.page}`,
          borderRadius: 16,
          boxShadow: `0 0 60px ${C.page}1f`,
          padding: pad,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* page header */}
        {showHeader && (
          <Layer label={labels?.header} side="left" frame={frame} at={cStart}>
            <div
              style={{
                height: 40,
                borderRadius: 8,
                background: `${C.page}24`,
                border: `1px solid ${C.page}55`,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '0 12px',
                opacity: pop(frame, cStart, 12).opacity,
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: `${C.page}aa`,
                  }}
                />
              ))}
              <span
                style={{
                  marginLeft: 'auto',
                  width: 56,
                  height: 8,
                  borderRadius: 4,
                  background: `${C.page}55`,
                }}
              />
            </div>
          </Layer>
        )}

        {/* item pointers — array crescendo pra baixo */}
        {pointers > 0 && (
          <Layer label={labels?.pointers} side="left" frame={frame} at={cStart}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {Array.from({ length: pointers }).map((_, i) => {
                const isHit = highlight !== null && i === highlight;
                const p = pop(frame, cStart + i * POINTER_STAGGER, 10);
                const color = isHit ? C.hit : C.pointer;
                return (
                  <span
                    key={i}
                    style={{
                      width: 34,
                      height: 18,
                      borderRadius: 4,
                      background: `${color}2e`,
                      border: `1.5px solid ${color}`,
                      opacity: p.opacity,
                      transform: `scale(${p.scale})`,
                      boxShadow: isHit
                        ? `0 0 ${10 + pulse * 10}px ${C.hit}`
                        : 'none',
                    }}
                  />
                );
              })}
            </div>
          </Layer>
        )}

        {/* espaço livre — encolhe sozinho (flex:1) */}
        <Layer label={labels?.free} side="right" frame={frame} at={cStart} grow>
          <div
            style={{
              flex: 1,
              minHeight: 24,
              borderRadius: 8,
              border: `1.5px dashed ${C.textSecondary}44`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: `${C.textSecondary}99`,
              fontSize: 15,
              fontStyle: 'italic',
            }}
          />
        </Layer>

        {/* tuplas — ancoradas na base, crescendo pra cima */}
        {tuples > 0 && (
          <Layer label={labels?.tuples} side="right" frame={frame} at={cStart}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column-reverse',
                gap: 9,
              }}
            >
              {Array.from({ length: tuples }).map((_, i) => {
                const isHit = highlight !== null && i === highlight;
                const p = pop(frame, cStart + 4 + i * TUPLE_STAGGER, 12);
                const color = isHit ? C.hit : C.tuple;
                return (
                  <div
                    key={i}
                    style={{
                      position: 'relative',
                      height: 46,
                      borderRadius: 8,
                      background: `${color}24`,
                      border: `1.5px solid ${color}`,
                      opacity: p.opacity,
                      transform: `scale(${p.scale})`,
                      boxShadow: isHit
                        ? `0 0 ${14 + pulse * 14}px ${C.hit}`
                        : 'none',
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 14px',
                      gap: 10,
                    }}
                  >
                    {/* mini "colunas" da tupla */}
                    <span
                      style={{
                        width: 44,
                        height: 10,
                        borderRadius: 3,
                        background: `${color}cc`,
                      }}
                    />
                    <span
                      style={{
                        width: 80,
                        height: 10,
                        borderRadius: 3,
                        background: `${color}77`,
                      }}
                    />
                    {/* ctid badge na tupla destacada */}
                    {isHit && ctidLabel && (
                      <span
                        style={{
                          position: 'absolute',
                          left: '100%',
                          marginLeft: 16,
                          whiteSpace: 'nowrap',
                          fontFamily: MONO,
                          fontSize: 19,
                          fontWeight: 700,
                          color: C.hit,
                          background: C.nodeBg,
                          border: `1.5px solid ${C.hit}88`,
                          borderRadius: 8,
                          padding: '6px 12px',
                          opacity: interpolate(
                            frame,
                            [cStart + 10, cStart + 24],
                            [0, 1],
                            {
                              extrapolateLeft: 'clamp',
                              extrapolateRight: 'clamp',
                            },
                          ),
                        }}
                      >
                        {ctidLabel}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </Layer>
        )}
      </div>
    </div>
  );
};

/**
 * Envolve uma camada da página e, opcionalmente, escreve um rótulo de anatomia
 * ao lado (esquerda/direita) — usado só no beat de anatomia (s3). Sem rótulo,
 * é um passthrough transparente.
 */
const Layer: React.FC<{
  children: React.ReactNode;
  label?: string;
  side: 'left' | 'right';
  frame: number;
  at: number;
  grow?: boolean;
}> = ({ children, label, side, frame, at, grow }) => {
  if (!label) {
    return <>{children}</>;
  }
  const opacity = interpolate(frame, [at + 6, at + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flex: grow ? 1 : undefined,
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {children}
      {/* Rótulo na margem lateral. <FitText> encolhe a fonte para caber na
          largura do vão (nunca cresce) — traduções longas (ES) não estouram
          nem são clipadas na borda do canvas. */}
      <FitText
        maxWidth={236}
        fontSize={18}
        fontWeight={600}
        maxLines={1}
        align={side === 'left' ? 'right' : 'left'}
        color={C.textSecondary}
        style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          [side === 'left' ? 'right' : 'left']: '100%',
          [side === 'left' ? 'marginRight' : 'marginLeft']: 18,
          opacity,
        }}
      >
        {label}
      </FitText>
    </div>
  );
};
