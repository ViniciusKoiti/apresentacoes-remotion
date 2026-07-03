/**
 * @reusable — a TABELA de programação dinâmica preenchendo célula a célula.
 *
 * O herói do Cap 9 (mochila): grade com rótulos de linha/coluna, células que
 * enchem em ordem (row-major) com count-up implícito, e beats de DESTAQUE —
 * acender a célula-dependência e a célula-resposta (o "olha de onde veio").
 *
 *   <DpGrid
 *     rowLabels={['—', 'violão', 'note', 'toca-discos']}
 *     colLabels={['1kg', '2kg', '3kg', '4kg']}
 *     values={[[0,0,0,0],[1500,1500,1500,1500],[1500,3000,3500,3500],[1500,3000,3500,4000]]}
 *     highlights={[{ r: 3, c: 3, at: 150, color: HUES.green }]}
 *   />
 */
import { Fragment, type CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { HUES, MONO, palette } from '../theme/palette';
import { neonBox } from '../fx/neon';

export interface DpHighlight {
  r: number;
  c: number;
  /** Frame do destaque. */
  at: number;
  /** Cor. Default: verde (resposta). Use âmbar p/ dependência. */
  color?: string;
}

export interface DpGridProps {
  /** Valores da tabela, `values[r][c]`. Vazio ('' / undefined) = célula vazia. */
  values: (string | number | undefined)[][];
  rowLabels?: string[];
  colLabels?: string[];
  /** Frame de entrada. Default: 0. */
  delay?: number;
  /** Frames entre o preenchimento de cada célula (ordem row-major). Default: 3. */
  fillGap?: number;
  /** Beats de destaque (dependência/resposta). */
  highlights?: DpHighlight[];
  /** Lado da célula em px. Default: 92. */
  cellSize?: number;
  fontSize?: number;
  /** Cor base da grade. Default: ciano. */
  accent?: string;
  style?: CSSProperties;
}

export const DpGrid: React.FC<DpGridProps> = ({
  values,
  rowLabels,
  colLabels,
  delay = 0,
  fillGap = 3,
  highlights = [],
  cellSize = 92,
  fontSize = 26,
  accent = palette.cyan,
  style,
}) => {
  const frame = useCurrentFrame();
  const rows = values.length;
  const cols = values[0]?.length ?? 0;
  const gap = 8;
  const labelW = rowLabels ? cellSize * 1.6 : 0;
  const labelH = colLabels ? 44 : 0;

  const highlightOf = (r: number, c: number) =>
    highlights.find((h) => h.r === r && h.c === c);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `${labelW ? `${labelW}px ` : ''}repeat(${cols}, ${cellSize}px)`,
        gridTemplateRows: `${labelH ? `${labelH}px ` : ''}repeat(${rows}, ${cellSize}px)`,
        gap,
        ...style,
      }}
    >
      {/* Canto vazio + rótulos de coluna */}
      {colLabels && (
        <>
          {rowLabels && <div />}
          {colLabels.map((label, c) => (
            <div
              key={`cl-${c}`}
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                fontFamily: MONO,
                fontSize: fontSize * 0.78,
                color: palette.textSecondary,
                opacity: interpolate(frame, [delay, delay + 10], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              {label}
            </div>
          ))}
        </>
      )}

      {/* Linhas: rótulo + células */}
      {values.map((row, r) => (
        <Fragment key={`row-${r}`}>
          {rowLabels && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingRight: 16,
                fontFamily: MONO,
                fontSize: fontSize * 0.78,
                color: palette.textSecondary,
                opacity: interpolate(
                  frame,
                  [delay + r * 4, delay + r * 4 + 10],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                ),
              }}
            >
              {rowLabels[r]}
            </div>
          )}
          {row.map((value, c) => {
            const fillAt = delay + 12 + (r * cols + c) * fillGap;
            const fill = interpolate(frame, [fillAt, fillAt + 8], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const hl = highlightOf(r, c);
            const hlIn = hl
              ? interpolate(frame, [hl.at, hl.at + 10], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : 0;
            const hlColor = hl?.color ?? HUES.green;
            const empty = value === undefined || value === '';
            return (
              <div
                key={`c-${r}-${c}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 10,
                  backgroundColor: empty ? 'rgba(8,10,16,0.35)' : `${accent}0d`,
                  border: `1.5px ${empty ? 'dashed' : 'solid'} ${
                    hlIn > 0 ? hlColor : `${accent}${empty ? '33' : '66'}`
                  }`,
                  ...(hlIn > 0 ? neonBox(hlColor, hlIn) : {}),
                  fontFamily: MONO,
                  fontSize,
                  fontWeight: 700,
                  color: hlIn > 0.5 ? hlColor : palette.textPrimary,
                  opacity: fill,
                  transform: `scale(${0.8 + 0.2 * fill + hlIn * 0.06})`,
                }}
              >
                {value ?? ''}
              </div>
            );
          })}
        </Fragment>
      ))}
    </div>
  );
};
