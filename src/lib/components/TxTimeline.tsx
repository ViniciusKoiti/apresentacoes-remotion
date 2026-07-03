/**
 * @reusable — transações PARALELAS intercaladas no tempo (isolamento).
 *
 * Duas (ou N) faixas horizontais, uma por transação, com operações como chips
 * posicionados no eixo do tempo. A ANOMALIA (dirty read, phantom, lost update)
 * pulsa em vermelho e liga com linha tracejada a operação da outra transação
 * que a causou — o beat do "viu o que não devia".
 *
 *   <TxTimeline
 *     lanes={[
 *       { name: 'T1', color: HUES.cyan, ops: [
 *         { t: 0.1, at: 20, label: 'BEGIN' },
 *         { t: 0.7, at: 80, label: 'SELECT', kind: 'anomaly',
 *           linkTo: { lane: 1, t: 0.45 } },
 *       ]},
 *       { name: 'T2', color: HUES.purple, ops: [
 *         { t: 0.45, at: 50, label: 'UPDATE' },
 *       ]},
 *     ]}
 *   />
 */
import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { FONT, HUES, MONO, palette } from '../theme/palette';
import { neonBox } from '../fx/neon';

export type TxOpKind = 'op' | 'commit' | 'anomaly';

export interface TxOp {
  /** Posição no eixo do tempo, 0 (início) a 1 (fim). */
  t: number;
  /** Frame (relativo à cena) em que a operação aparece. */
  at: number;
  /** Rótulo mono curto (ex.: 'BEGIN', 'UPDATE x=2', 'COMMIT'). */
  label: string;
  /** 'op' (neutro) · 'commit' (verde) · 'anomaly' (vermelho pulsando). Default: 'op'. */
  kind?: TxOpKind;
  /** Liga esta operação a um ponto de OUTRA lane (a causa da anomalia). */
  linkTo?: { lane: number; t: number };
}

export interface TxLane {
  /** Nome da transação (ex.: 'T1'). */
  name: string;
  color?: string;
  ops: TxOp[];
}

export interface TxTimelineProps {
  lanes: TxLane[];
  /** Frame de entrada das faixas. Default: 0. */
  delay?: number;
  /** Largura total em px. Default: 900. */
  width?: number;
  /** Altura de cada faixa em px. Default: 120. */
  laneHeight?: number;
  fontSize?: number;
  style?: CSSProperties;
}

const LANE_LABEL_W = 76;

export const TxTimeline: React.FC<TxTimelineProps> = ({
  lanes,
  delay = 0,
  width = 900,
  laneHeight = 120,
  fontSize = 22,
  style,
}) => {
  const frame = useCurrentFrame();
  const axisW = width - LANE_LABEL_W;
  const laneY = (i: number) => i * laneHeight + laneHeight / 2;

  const opX = (t: number) => LANE_LABEL_W + t * (axisW - 60);

  return (
    <div
      style={{
        position: 'relative',
        width,
        height: lanes.length * laneHeight,
        ...style,
      }}
    >
      {/* Linhas de anomalia (tracejadas, entre lanes) — sob os chips */}
      <svg
        width={width}
        height={lanes.length * laneHeight}
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        {lanes.flatMap((lane, li) =>
          lane.ops
            .filter((op) => op.linkTo)
            .map((op, oi) => {
              const show = interpolate(frame, [op.at + 6, op.at + 18], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              if (show <= 0) return null;
              const x1 = opX(op.t);
              const y1 = laneY(li);
              const x2 = opX(op.linkTo!.t);
              const y2 = laneY(op.linkTo!.lane);
              return (
                <line
                  key={`${li}-${oi}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={HUES.red}
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  opacity={show * 0.8}
                />
              );
            }),
        )}
      </svg>

      {lanes.map((lane, li) => {
        const color = lane.color ?? palette.cyan;
        const laneIn = interpolate(
          frame,
          [delay + li * 8, delay + li * 8 + 12],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        return (
          <div
            key={li}
            style={{
              position: 'absolute',
              left: 0,
              top: li * laneHeight,
              width,
              height: laneHeight,
              opacity: laneIn,
            }}
          >
            {/* Nome da transação */}
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: laneHeight / 2 - fontSize,
                width: LANE_LABEL_W - 16,
                textAlign: 'right',
                fontFamily: FONT,
                fontSize: fontSize * 1.3,
                fontWeight: 800,
                color,
                lineHeight: `${fontSize * 2}px`,
              }}
            >
              {lane.name}
            </span>

            {/* Trilho do tempo */}
            <div
              style={{
                position: 'absolute',
                left: LANE_LABEL_W,
                right: 0,
                top: laneHeight / 2 - 1,
                height: 2,
                backgroundColor: `${color}55`,
              }}
            />

            {/* Operações */}
            {lane.ops.map((op, oi) => {
              const show = interpolate(frame, [op.at, op.at + 8], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              if (show <= 0) return null;
              const kind = op.kind ?? 'op';
              const opColor =
                kind === 'anomaly'
                  ? HUES.red
                  : kind === 'commit'
                    ? HUES.green
                    : color;
              // anomalia pulsa (respiração de 24 frames após aparecer)
              const pulse =
                kind === 'anomaly'
                  ? 0.75 + 0.25 * Math.sin((frame - op.at) / 3.8)
                  : 1;
              return (
                <div
                  key={oi}
                  style={{
                    position: 'absolute',
                    left: opX(op.t),
                    top: laneHeight / 2,
                    transform: `translate(-50%, -50%) scale(${
                      0.7 + 0.3 * show
                    })`,
                    padding: '8px 16px',
                    borderRadius: 10,
                    backgroundColor: palette.card,
                    border: `1.5px solid ${opColor}`,
                    ...neonBox(opColor, kind === 'anomaly' ? pulse : 0.4),
                    fontFamily: MONO,
                    fontSize,
                    fontWeight: 700,
                    color: opColor,
                    whiteSpace: 'nowrap',
                    opacity: show,
                    zIndex: 1,
                  }}
                >
                  {op.label}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
