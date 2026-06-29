import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { MONO } from '../../../lib';
import { theme } from '../theme';

/**
 * O log de escrita-adiante (WAL) como faixa append-only: registros entram um a
 * um, da esquerda pra direita (gravação SEQUENCIAL — o contraste técnico do
 * conceito). O último registro é o ator (a escrita confirmada): âmbar por
 * padrão, podendo acender verde quando o replay o ressuscita.
 *
 * Sem hooks por célula (pop puro via interpolate) — permite contagens variáveis
 * por cena sem violar as regras de hooks.
 */
const C = theme.colors;

function pop(frame: number, start: number, dur = 12) {
  const opacity = interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(frame, [start, start + dur], [0.6, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.back(1.5)),
  });
  return { opacity, scale };
}

export interface WalLogProps {
  /** Quantidade de registros no log. Default: 5. */
  records?: number;
  /** Frame em que a faixa entra. Default: 0. */
  delay?: number;
  /** Frame a partir do qual os registros fazem pop (stagger). Default: delay+8. */
  contentDelay?: number;
  /** Frames entre cada registro (append sequencial). Default: 10. */
  stagger?: number;
  /** Índice do registro-ator (0 = primeiro). Default: último. */
  heroIndex?: number;
  /** Acende o registro-ator em verde a partir deste frame (replay). */
  recoverAt?: number;
  /** Rótulo `WAL` no canto. Default: true. */
  showLabel?: boolean;
  width?: number;
}

export const WalLog: React.FC<WalLogProps> = ({
  records = 5,
  delay = 0,
  contentDelay,
  stagger = 10,
  heroIndex,
  recoverAt,
  showLabel = true,
  width = 720,
}) => {
  const frame = useCurrentFrame();
  const cStart = contentDelay ?? delay + 8;
  const hero = heroIndex ?? records - 1;
  const block = pop(frame, delay, 16);

  const recovered =
    recoverAt !== undefined
      ? interpolate(frame, [recoverAt, recoverAt + 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }) > 0.5
      : false;
  const heroColor = recovered ? C.recovered : C.hero;
  const pulse = 0.5 + 0.5 * Math.sin((frame - cStart) * 0.2);

  return (
    <div
      style={{
        position: 'relative',
        width,
        opacity: block.opacity,
        transform: `scale(${block.scale})`,
        background: C.card,
        border: `2px solid ${C.wal}`,
        borderRadius: 14,
        boxShadow: `0 0 50px ${C.wal}1f`,
        padding: 18,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      {showLabel && (
        <span
          style={{
            position: 'absolute',
            top: -16,
            left: -10,
            fontFamily: MONO,
            fontSize: 20,
            fontWeight: 700,
            color: C.wal,
            background: C.nodeBg,
            border: `1.5px solid ${C.wal}66`,
            borderRadius: 8,
            padding: '4px 12px',
            opacity: interpolate(frame, [delay + 6, delay + 18], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          WAL
        </span>
      )}

      {Array.from({ length: records }).map((_, i) => {
        const isHero = i === hero;
        const color = isHero ? heroColor : C.wal;
        const p = pop(frame, cStart + i * stagger, 10);
        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: 56,
              borderRadius: 8,
              background: `${color}24`,
              border: `1.5px solid ${color}`,
              opacity: p.opacity,
              transform: `scale(${p.scale})`,
              boxShadow: isHero ? `0 0 ${10 + pulse * 12}px ${color}` : 'none',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 6,
              padding: '0 12px',
            }}
          >
            <span
              style={{
                width: '70%',
                height: 8,
                borderRadius: 3,
                background: `${color}cc`,
              }}
            />
            <span
              style={{
                width: '45%',
                height: 8,
                borderRadius: 3,
                background: `${color}77`,
              }}
            />
          </div>
        );
      })}

      {/* seta de crescimento sequencial → */}
      <span
        style={{
          marginLeft: 4,
          fontFamily: MONO,
          fontSize: 28,
          fontWeight: 800,
          color: `${C.wal}aa`,
          opacity: interpolate(frame, [cStart, cStart + 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        →
      </span>
    </div>
  );
};
