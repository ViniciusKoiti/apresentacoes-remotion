/**
 * @reusable — sem dependências de tema ou projeto.
 * Gráfico de barras animado para comparações de valores discretos.
 *
 * Cada barra cresce do zero com spring escalonado e o valor "conta" até o
 * número final (`useCountUp`). Serve tanto para comparar ferramentas
 * (latência, throughput) quanto para rankings (fitness por indivíduo).
 *
 * Orientação vertical (default) para poucas categorias lado a lado;
 * horizontal para listas/rankings com rótulos longos.
 */
import { interpolate, useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { useCountUp } from '../hooks/useCountUp';

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';

export interface BarDef {
  /** Rótulo da categoria (eixo). */
  label: string;
  /** Valor numérico — define a altura/comprimento da barra. */
  value: number;
  /** Cor da barra (e do valor). */
  color: string;
}

export interface BarChartProps {
  bars: BarDef[];
  /** Largura do SVG em px. Default: 720. */
  width?: number;
  /** Altura do SVG em px. Default: 420. */
  height?: number;
  /** `'vertical'` (default) ou `'horizontal'`. */
  orientation?: 'vertical' | 'horizontal';
  /** Sufixo nos valores. Ex: `'ms'`, `'%'`, `'req/s'`. Default: vazio. */
  unit?: string;
  /** Casas decimais nos valores. Default: 0. */
  decimals?: number;
  /** Teto da escala. Default: maior valor × 1.15. */
  max?: number;
  /** Frame em que a primeira barra começa a crescer. Default: 0. */
  delay?: number;
  /** Frames entre o início de cada barra. Default: 8. */
  stagger?: number;
  /** Duração do crescimento de cada barra em frames. Default: 26. */
  growDuration?: number;
  /** Espessura máxima de cada barra em px. Default: 96. */
  maxBarThickness?: number;
  /** Mostra o valor numérico na ponta da barra. Default: true. */
  showValues?: boolean;
  /** Cor da linha de base / eixo. Default: rgba(255,255,255,0.25). */
  axisColor?: string;
  /** Cor dos rótulos de categoria. Default: #aab2c0. */
  labelColor?: string;
  /** Tamanho da fonte dos rótulos em px. Default: 20. */
  labelSize?: number;
  /** Raio dos cantos das barras em px. Default: 8. */
  radius?: number;
  /** Padding interno; sobrescreve os defaults por orientação. */
  padding?: { top?: number; right?: number; bottom?: number; left?: number };
}

function format(n: number, decimals: number, unit: string): string {
  const num =
    decimals > 0
      ? n.toLocaleString('pt-BR', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : Math.round(n).toLocaleString('pt-BR');
  return unit ? `${num} ${unit}` : num;
}

// ─── barra vertical (cresce de baixo para cima) ─────────────────────────────

interface VBarProps {
  x: number;
  barW: number;
  baselineY: number;
  topPad: number;
  value: number;
  max: number;
  color: string;
  label: string;
  delay: number;
  growDuration: number;
  unit: string;
  decimals: number;
  showValue: boolean;
  labelColor: string;
  labelSize: number;
  radius: number;
}

const VBar: React.FC<VBarProps> = ({
  x,
  barW,
  baselineY,
  topPad,
  value,
  max,
  color,
  label,
  delay,
  growDuration,
  unit,
  decimals,
  showValue,
  labelColor,
  labelSize,
  radius,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const grow = spring({
    fps,
    frame: Math.max(0, frame - delay),
    config: { damping: 22, stiffness: 110, mass: 0.9, overshootClamping: true },
    durationInFrames: growDuration,
  });

  const fullH = (value / max) * (baselineY - topPad);
  const h = fullH * grow;
  const y = baselineY - h;

  const counted = useCountUp(delay, growDuration, 0, value);
  const valueOpacity = interpolate(grow, [0.55, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={barW}
        height={Math.max(0, h)}
        rx={radius}
        fill={color}
        opacity={0.92}
        style={{ filter: `drop-shadow(0 0 8px ${color}66)` }}
      />
      {showValue && (
        <text
          x={x + barW / 2}
          y={y - 12}
          textAnchor="middle"
          fontSize={labelSize}
          fontWeight={700}
          fill={color}
          fontFamily={MONO}
          opacity={valueOpacity}
        >
          {format(counted, decimals, unit)}
        </text>
      )}
      <text
        x={x + barW / 2}
        y={baselineY + 30}
        textAnchor="middle"
        fontSize={labelSize}
        fontWeight={600}
        fill={labelColor}
        fontFamily={FONT}
        opacity={valueOpacity}
      >
        {label}
      </text>
    </g>
  );
};

// ─── barra horizontal (cresce da esquerda para a direita) ───────────────────

interface HBarProps {
  y: number;
  barH: number;
  baseX: number;
  plotW: number;
  value: number;
  max: number;
  color: string;
  label: string;
  delay: number;
  growDuration: number;
  unit: string;
  decimals: number;
  showValue: boolean;
  labelColor: string;
  labelSize: number;
  radius: number;
}

const HBar: React.FC<HBarProps> = ({
  y,
  barH,
  baseX,
  plotW,
  value,
  max,
  color,
  label,
  delay,
  growDuration,
  unit,
  decimals,
  showValue,
  labelColor,
  labelSize,
  radius,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const grow = spring({
    fps,
    frame: Math.max(0, frame - delay),
    config: { damping: 22, stiffness: 110, mass: 0.9, overshootClamping: true },
    durationInFrames: growDuration,
  });

  const fullW = (value / max) * plotW;
  const w = fullW * grow;

  const counted = useCountUp(delay, growDuration, 0, value);
  const valueOpacity = interpolate(grow, [0.55, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <g>
      {/* Rótulo à esquerda da base */}
      <text
        x={baseX - 14}
        y={y + barH / 2}
        textAnchor="end"
        dominantBaseline="middle"
        fontSize={labelSize}
        fontWeight={600}
        fill={labelColor}
        fontFamily={FONT}
        opacity={interpolate(grow, [0, 0.4], [0, 1], {
          extrapolateRight: 'clamp',
        })}
      >
        {label}
      </text>
      <rect
        x={baseX}
        y={y}
        width={Math.max(0, w)}
        height={barH}
        rx={radius}
        fill={color}
        opacity={0.92}
        style={{ filter: `drop-shadow(0 0 8px ${color}66)` }}
      />
      {showValue && (
        <text
          x={baseX + w + 12}
          y={y + barH / 2}
          dominantBaseline="middle"
          fontSize={labelSize}
          fontWeight={700}
          fill={color}
          fontFamily={MONO}
          opacity={valueOpacity}
        >
          {format(counted, decimals, unit)}
        </text>
      )}
    </g>
  );
};

// ─── BarChart ────────────────────────────────────────────────────────────────

export const BarChart: React.FC<BarChartProps> = ({
  bars,
  width = 720,
  height = 420,
  orientation = 'vertical',
  unit = '',
  decimals = 0,
  max,
  delay = 0,
  stagger = 8,
  growDuration = 26,
  maxBarThickness = 96,
  showValues = true,
  axisColor = 'rgba(255,255,255,0.25)',
  labelColor = '#aab2c0',
  labelSize = 20,
  radius = 8,
  padding,
}) => {
  const frame = useCurrentFrame();
  const peak = max ?? (Math.max(...bars.map((b) => b.value)) * 1.15 || 1);

  const axisP = interpolate(frame, [0, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (orientation === 'horizontal') {
    const pad = { top: 24, right: 96, bottom: 24, left: 150, ...padding };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const baseX = pad.left;
    const slot = plotH / bars.length;
    const barH = Math.min(slot * 0.62, maxBarThickness);

    return (
      <svg width={width} height={height}>
        {/* Eixo vertical (base das barras) */}
        <line
          x1={baseX}
          y1={pad.top}
          x2={baseX}
          y2={pad.top + plotH * axisP}
          stroke={axisColor}
          strokeWidth={2}
          strokeLinecap="round"
        />
        {bars.map((b, i) => (
          <HBar
            key={`${b.label}-${i}`}
            y={pad.top + slot * i + (slot - barH) / 2}
            barH={barH}
            baseX={baseX}
            plotW={plotW}
            value={b.value}
            max={peak}
            color={b.color}
            label={b.label}
            delay={delay + i * stagger}
            growDuration={growDuration}
            unit={unit}
            decimals={decimals}
            showValue={showValues}
            labelColor={labelColor}
            labelSize={labelSize}
            radius={radius}
          />
        ))}
      </svg>
    );
  }

  // Vertical
  const pad = { top: 56, right: 24, bottom: 52, left: 24, ...padding };
  const plotW = width - pad.left - pad.right;
  const baselineY = height - pad.bottom;
  const slot = plotW / bars.length;
  const barW = Math.min(slot * 0.62, maxBarThickness);

  return (
    <svg width={width} height={height}>
      {/* Linha de base (eixo X) */}
      <line
        x1={pad.left}
        y1={baselineY}
        x2={pad.left + plotW * axisP}
        y2={baselineY}
        stroke={axisColor}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {bars.map((b, i) => (
        <VBar
          key={`${b.label}-${i}`}
          x={pad.left + slot * i + (slot - barW) / 2}
          barW={barW}
          baselineY={baselineY}
          topPad={pad.top}
          value={b.value}
          max={peak}
          color={b.color}
          label={b.label}
          delay={delay + i * stagger}
          growDuration={growDuration}
          unit={unit}
          decimals={decimals}
          showValue={showValues}
          labelColor={labelColor}
          labelSize={labelSize}
          radius={radius}
        />
      ))}
    </svg>
  );
};
