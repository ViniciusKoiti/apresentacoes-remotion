/**
 * @reusable — anotações "de caneta" sobre qualquer elemento: círculo rabiscado,
 * sublinhado, riscado e seta desenhada, com DRAW-ON (via `evolvePath`) e jitter
 * de mão (via `warpPath`) — determinístico, sem RNG.
 *
 * É o gesto HUMANO no momento da ênfase: o canal inteiro é neon polido, e um
 * traço imperfeito circulando o número certo chama o olho justamente pelo
 * contraste. Usar como tempero (1–2 por vídeo), não como identidade.
 *
 * Posicione sobre o alvo com um wrapper `position:relative`; o Marker é um
 * overlay `absolute` que cobre o pai — passe `width`/`height` do alvo (medida
 * explícita: determinístico > medir DOM).
 *
 *   <span style={{ position: 'relative' }}>
 *     5×
 *     <Marker kind="circle" at={40} width={180} height={110} color={HUES.pink} />
 *   </span>
 */
import type { CSSProperties } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { evolvePath, warpPath } from '@remotion/paths';
import { HUES } from '../theme/palette';

export type MarkerKind = 'circle' | 'underline' | 'strike' | 'arrow';

export interface MarkerProps {
  /** Forma do traço. */
  kind: MarkerKind;
  /** Frame (relativo à cena) em que o traço começa a desenhar. */
  at: number;
  /** Largura da área do alvo em px. */
  width: number;
  /** Altura da área do alvo em px. Default: 60. */
  height?: number;
  /** Duração do draw-on em frames. Default: 14. */
  duration?: number;
  /** Cor do traço. Default: rosa-choque (o marcador do canal). */
  color?: string;
  /** Espessura do traço. Default: 5. */
  strokeWidth?: number;
  /** Amplitude do jitter "de mão" em px. 0 = traço perfeito. Default: 5. */
  jitter?: number;
  /** Varia o rabisco entre markers irmãos. Default: 0. */
  seed?: number;
  style?: CSSProperties;
}

/** Path base de cada forma, em coordenadas do alvo (com folga de margem). */
function basePath(kind: MarkerKind, w: number, h: number): string {
  const mx = w * 0.1; // folga horizontal
  switch (kind) {
    case 'circle': {
      // Elipse "de caneta": começa no topo, dá a volta e PASSA do início
      // (overshoot de ~1/8 de volta — como se circula de verdade).
      const cx = w / 2;
      const cy = h / 2;
      const rx = w * 0.58;
      const ry = h * 0.72;
      const pt = (deg: number) =>
        `${cx + rx * Math.cos((deg * Math.PI) / 180)} ${
          cy + ry * Math.sin((deg * Math.PI) / 180)
        }`;
      // Quatro arcos cúbicos aproximando a elipse + overshoot
      const k = 0.5523;
      return [
        `M ${pt(-80)}`,
        `C ${cx + rx * k} ${cy - ry}, ${cx + rx} ${cy - ry * k}, ${pt(0)}`,
        `C ${cx + rx} ${cy + ry * k}, ${cx + rx * k} ${cy + ry}, ${pt(90)}`,
        `C ${cx - rx * k} ${cy + ry}, ${cx - rx} ${cy + ry * k}, ${pt(180)}`,
        `C ${cx - rx} ${cy - ry * k}, ${cx - rx * k} ${cy - ry}, ${pt(270)}`,
        `C ${cx + rx * 0.5} ${cy - ry * 1.04}, ${cx + rx * 0.8} ${
          cy - ry * 0.9
        }, ${pt(-55)}`,
      ].join(' ');
    }
    case 'underline':
      // Traço duplo: vai e volta (o segundo mais curto, como reforço).
      return [
        `M ${mx} ${h + 10}`,
        `C ${w * 0.35} ${h + 4}, ${w * 0.7} ${h + 14}, ${w - mx} ${h + 8}`,
        `M ${w * 0.82} ${h + 18}`,
        `C ${w * 0.55} ${h + 22}, ${w * 0.35} ${h + 16}, ${w * 0.16} ${h + 20}`,
      ].join(' ');
    case 'strike':
      return `M ${mx} ${h * 0.62} C ${w * 0.4} ${h * 0.48}, ${w * 0.65} ${
        h * 0.58
      }, ${w - mx} ${h * 0.42}`;
    case 'arrow': {
      // Seta curva vindo de baixo-esquerda até a borda do alvo + cabeça.
      const tipX = w * 0.08;
      const tipY = h * 0.55;
      return [
        `M ${-w * 0.55} ${h * 1.7}`,
        `C ${-w * 0.45} ${h * 1.1}, ${-w * 0.25} ${h * 0.75}, ${tipX} ${tipY}`,
        `M ${tipX - 26} ${tipY + 22} L ${tipX} ${tipY}`,
        `L ${tipX - 8} ${tipY + 30}`,
      ].join(' ');
    }
  }
}

export const Marker: React.FC<MarkerProps> = ({
  kind,
  at,
  width,
  height = 60,
  duration = 14,
  color = HUES.pink,
  strokeWidth = 5,
  jitter = 5,
  seed = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [at, at + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  if (progress <= 0) return null;

  // Jitter "de mão": deforma o path com senos não harmônicos (determinístico).
  const warped =
    jitter > 0
      ? warpPath(basePath(kind, width, height), ({ x, y }) => ({
          x: x + Math.sin(y * 0.11 + seed * 3.1) * jitter,
          y: y + Math.sin(x * 0.09 + seed * 1.7) * jitter,
        }))
      : basePath(kind, width, height);

  const evolution = evolvePath(progress, warped);

  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'visible',
        pointerEvents: 'none',
        ...style,
      }}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
    >
      <path
        d={warped}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={evolution.strokeDasharray}
        strokeDashoffset={evolution.strokeDashoffset}
        style={{ filter: `drop-shadow(0 0 6px ${color}aa)` }}
      />
    </svg>
  );
};
