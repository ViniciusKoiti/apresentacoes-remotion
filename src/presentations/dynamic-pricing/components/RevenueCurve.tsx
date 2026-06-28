/**
 * Curva de preço — específica deste vídeo (não reusa <ComplexityChart>).
 *
 * Por que um componente novo, e não o ComplexityChart: o ComplexityChart só
 * desenha funções Big-O MONOTÔNICAS (sempre crescentes) com escala/colisão de
 * rótulos voltada a comparar algoritmos. Aqui o protagonista é um **U invertido
 * não-monotônico** (receita = P×Q: sobe, atinge o pico, desce) com um **marcador
 * que varre a curva e ASSENTA no pico** trocando de cor (âmbar→verde). São duas
 * primitivas que o ComplexityChart não tem.
 *
 * Mostra a FORMA, não a escala (risco 1 do roteiro): sem números nos eixos, sem
 * eixo log — só os rótulos i18n (≥24px) e a silhueta da relação.
 *
 * Técnica de draw-on: `pathLength={1}` + `strokeDasharray="1"` +
 * `strokeDashoffset` (mesmo padrão do ComplexityChart).
 */
import {
  Easing,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from 'remotion';

export interface RevenueCurveMarker {
  /** Marcador varre a curva (true) ou aparece estático no ponto (false). */
  sweep?: boolean;
  /** Parâmetro 0..1 ao longo da curva onde o marcador assenta (o pico). */
  settleX: number;
  /** Cor do marcador enquanto varre. */
  color: string;
  /** Cor ao assentar (troca no `settleAt`). Default: mantém `color`. */
  settleColor?: string;
  /** Frame (relativo à cena) em que o marcador começa a varrer. */
  sweepStart?: number;
  /** Frame em que assenta no pico + troca de cor. */
  settleAt?: number;
}

export interface RevenueCurveProps {
  /** `demand` = curva decrescente (P↑⇒Q↓); `revenue` = U invertido (P×Q). */
  mode: 'demand' | 'revenue';
  /** Rótulo do eixo X (i18n, ≥24px). */
  axisX: string;
  /** Rótulo do eixo Y (i18n, ≥24px). */
  axisY: string;
  /** Marcador opcional que varre/assenta (cena do payoff). */
  marker?: RevenueCurveMarker;
  /** Frame em que o draw-on da curva começa. Default: 0. */
  delay?: number;
  /** Duração do draw-on em frames. Default: 46. */
  drawDuration?: number;
  /** Cor da curva. */
  accent: string;
  width?: number;
  height?: number;
  /** ID base do clipPath/gradiente (único por cena). Default: 'rev-curve'. */
  id?: string;
}

const STEPS = 160;
const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const PAD = { top: 40, right: 56, bottom: 70, left: 78 };

/** y normalizado (0 = base, 1 = topo) ao longo do parâmetro t ∈ [0,1]. */
function shape(mode: 'demand' | 'revenue', t: number): number {
  if (mode === 'demand') {
    // Decrescente e convexa: cai forte no começo e achata (curva de demanda).
    return Math.pow(1 - t, 1.5) * 0.92 + 0.04;
  }
  // U invertido simétrico: receita = preço × quantidade. 0 nas pontas, pico no meio.
  return 4 * t * (1 - t);
}

export const RevenueCurve: React.FC<RevenueCurveProps> = ({
  mode,
  axisX,
  axisY,
  marker,
  delay = 0,
  drawDuration = 46,
  accent,
  width = 860,
  height = 560,
  id = 'rev-curve',
}) => {
  const frame = useCurrentFrame();

  const plotW = width - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;
  const ox = PAD.left;
  const oy = height - PAD.bottom; // base (y do eixo X)

  const toPx = (t: number) => ox + t * plotW;
  const toPy = (yNorm: number) => oy - yNorm * plotH;

  // Path da curva.
  const path = (() => {
    const parts: string[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const px = toPx(t);
      const py = toPy(shape(mode, t));
      parts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`);
    }
    return parts.join(' ');
  })();

  const drawProgress = interpolate(
    frame,
    [delay, delay + drawDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );

  // Eixos (draw-on rápido antes da curva).
  const axisP = interpolate(frame, [delay, delay + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const axisColor = 'rgba(255,255,255,0.32)';
  const labelOpacity = interpolate(axisP, [0.6, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const arrow = 8;

  // Marcador: varre a curva (ease-out) e assenta no pico, trocando de cor.
  let markerNode: React.ReactNode = null;
  if (marker) {
    const sweepStart = marker.sweepStart ?? delay + drawDuration;
    const settleAt = marker.settleAt ?? sweepStart + 40;
    const tm = marker.sweep
      ? interpolate(frame, [sweepStart, settleAt], [0, marker.settleX], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        })
      : marker.settleX;

    const appear = interpolate(frame, [sweepStart, sweepStart + 8], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    const settleColor = marker.settleColor ?? marker.color;
    const colorMix = interpolate(frame, [settleAt, settleAt + 8], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const mColor = interpolateColors(
      colorMix,
      [0, 1],
      [marker.color, settleColor],
    );

    // Pulso de chegada no instante do assentamento.
    const pop = interpolate(
      frame,
      [settleAt, settleAt + 6, settleAt + 16],
      [1, 1.35, 1],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
    );

    const mx = toPx(tm);
    const my = toPy(shape(mode, tm));
    // Linha-guia vertical até o eixo X, surge ao assentar.
    const guide = interpolate(frame, [settleAt, settleAt + 10], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    markerNode = (
      <g opacity={appear}>
        {guide > 0.02 && (
          <line
            x1={mx}
            y1={my}
            x2={mx}
            y2={oy}
            stroke={mColor}
            strokeWidth={2}
            strokeDasharray="5 6"
            opacity={guide * 0.6}
          />
        )}
        <circle
          cx={mx}
          cy={my}
          r={11 * pop}
          fill={mColor}
          style={{ filter: `drop-shadow(0 0 10px ${mColor})` }}
        />
      </g>
    );
  }

  const clipId = `${id}-clip`;

  return (
    <svg width={width} height={height}>
      <defs>
        <clipPath id={clipId}>
          <rect
            x={ox - 2}
            y={PAD.top - 2}
            width={plotW + 4}
            height={plotH + 4}
          />
        </clipPath>
      </defs>

      {/* Eixo Y */}
      <line
        x1={ox}
        y1={oy}
        x2={ox}
        y2={oy - plotH * axisP}
        stroke={axisColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {axisP > 0.95 && (
        <polygon
          points={[
            `${ox},${PAD.top - arrow}`,
            `${ox - arrow * 0.6},${PAD.top + arrow * 0.8}`,
            `${ox + arrow * 0.6},${PAD.top + arrow * 0.8}`,
          ].join(' ')}
          fill={axisColor}
          opacity={labelOpacity}
        />
      )}

      {/* Eixo X */}
      <line
        x1={ox}
        y1={oy}
        x2={ox + plotW * axisP}
        y2={oy}
        stroke={axisColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {axisP > 0.95 && (
        <polygon
          points={[
            `${ox + plotW + arrow},${oy}`,
            `${ox + plotW - arrow * 0.8},${oy - arrow * 0.6}`,
            `${ox + plotW - arrow * 0.8},${oy + arrow * 0.6}`,
          ].join(' ')}
          fill={axisColor}
          opacity={labelOpacity}
        />
      )}

      {/* Rótulos dos eixos (sem números — só a relação) */}
      <text
        x={ox + plotW / 2}
        y={oy + 48}
        textAnchor="middle"
        fontSize={28}
        fontWeight={600}
        fill="rgba(245,247,250,0.85)"
        fontFamily={FONT}
        opacity={labelOpacity}
      >
        {axisX}
      </text>
      <g transform={`rotate(-90, ${ox - 50}, ${PAD.top + plotH / 2})`}>
        <text
          x={ox - 50}
          y={PAD.top + plotH / 2}
          textAnchor="middle"
          fontSize={28}
          fontWeight={600}
          fill="rgba(245,247,250,0.85)"
          fontFamily={FONT}
          opacity={labelOpacity}
        >
          {axisY}
        </text>
      </g>

      {/* Curva com draw-on */}
      <path
        d={path}
        fill="none"
        stroke={accent}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - drawProgress}
        clipPath={`url(#${clipId})`}
        style={{ filter: `drop-shadow(0 0 7px ${accent}99)` }}
      />

      {markerNode}
    </svg>
  );
};
