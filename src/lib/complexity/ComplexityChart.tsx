/**
 * @reusable — sem dependências de tema ou projeto.
 * Gráfico animado de comparação de complexidade Big-O.
 *
 * Curvas desenhadas left-to-right (pathLength + strokeDashoffset),
 * labels com spring de entrada e resolução automática de colisão.
 * Curvas que excedem o eixo Y são cortadas por clipPath SVG.
 */
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export type ComplexityKey =
  | 'O(1)'
  | 'O(log n)'
  | 'O(n)'
  | 'O(n log n)'
  | 'O(n²)'
  | 'O(2^n)';

const CURVE_FNS: Record<ComplexityKey, (n: number) => number> = {
  'O(1)': () => 1,
  'O(log n)': (n) => Math.log2(n),
  'O(n)': (n) => n,
  'O(n log n)': (n) => n * Math.log2(n),
  'O(n²)': (n) => n * n,
  'O(2^n)': (n) => Math.pow(2, n),
};

// Ordem crescente de custo — usada para escolher yRef automático.
const COMPLEXITY_ORDER: ComplexityKey[] = [
  'O(1)',
  'O(log n)',
  'O(n)',
  'O(n log n)',
  'O(n²)',
  'O(2^n)',
];

export interface CurveDef {
  /** Complexidade a desenhar. */
  fn: ComplexityKey;
  /** Cor da linha e do rótulo. */
  color: string;
  /** Frame (relativo à cena) em que o draw-on começa. Default: 0. */
  delay?: number;
  /** Duração do draw-on em frames. Default: 40. */
  drawDuration?: number;
  /** Sobrescreve o texto do rótulo. Default: usa `fn`. */
  label?: string;
}

export interface ComplexityChartProps {
  curves: CurveDef[];
  /** Largura do SVG em px. Default: 860. */
  width?: number;
  /** Altura do SVG em px. Default: 480. */
  height?: number;
  /**
   * Valor de n no extremo direito do eixo X. Default: 10.
   * Controla o "zoom" horizontal — valores menores revelam diferenças mais cedo.
   */
  nMax?: number;
  /**
   * Complexidade que preenche exatamente o topo do eixo Y.
   * Default automático: O(n log n) se estiver na lista, senão O(n), senão a mais lenta.
   */
  yRef?: ComplexityKey;
  /** Espaçamento interno entre bordas e área do gráfico (px). */
  padding?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Cor dos eixos e rótulos de eixo. Default: rgba(255,255,255,0.3). */
  axisColor?: string;
  /** Frame em que os eixos começam a desenhar. Default: 0. */
  axisDelay?: number;
  /** Duração do draw-on dos eixos em frames. Default: 18. */
  axisDrawDuration?: number;
  /** Tamanho da fonte dos rótulos em px. Default: 22. */
  labelSize?: number;
  /** Espessura das linhas de complexidade em px. Default: 3. */
  strokeWidth?: number;
  /** Rótulo do eixo X. Default: 'n'. */
  xLabel?: string;
  /** Rótulo do eixo Y. Default: 'operações'. */
  yLabel?: string;
  /**
   * ID base para o clipPath SVG.
   * Deve ser único se houver múltiplos gráficos na mesma cena. Default: 'cmp-chart'.
   */
  id?: string;
}

// ─── constantes internas ────────────────────────────────────────────────────

const STEPS = 160;
const FONT = '"SF Mono", "Fira Code", "Cascadia Code", monospace';
const DEFAULT_PAD = { top: 56, right: 164, bottom: 72, left: 72 };
const LABEL_MIN_GAP = 1.55; // múltiplo de labelSize

// ─── utilitários ────────────────────────────────────────────────────────────

function buildPath(
  fn: (n: number) => number,
  nMax: number,
  yScale: number,
  plotW: number,
  ox: number,
  oy: number,
): string {
  const parts: string[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const n = 1 + t * (nMax - 1); // n ∈ [1, nMax]
    const px = ox + t * plotW;
    const py = oy - fn(n) * yScale;
    parts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`);
  }
  return parts.join(' ');
}

/** Empurra labels para baixo para evitar sobreposição, preservando a ordem. */
function resolveCollisions(ys: number[], gap: number): number[] {
  const indexed = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y);
  for (let k = 1; k < indexed.length; k++) {
    if (indexed[k].y - indexed[k - 1].y < gap) {
      indexed[k].y = indexed[k - 1].y + gap;
    }
  }
  const result = new Array<number>(ys.length).fill(0);
  indexed.forEach(({ y, i }) => {
    result[i] = y;
  });
  return result;
}

// ─── CurveLayer (componente interno) ────────────────────────────────────────

interface CurveLayerProps {
  curveDef: CurveDef;
  path: string;
  dotY: number; // y do ponto final visível da curva (borda direita do plot)
  labelY: number; // y do rótulo (pós-resolução de colisão)
  labelX: number; // x do início dos rótulos (borda direita)
  labelSize: number;
  strokeWidth: number;
  clipId: string;
}

const CurveLayer: React.FC<CurveLayerProps> = ({
  curveDef,
  path,
  dotY,
  labelY,
  labelX,
  labelSize,
  strokeWidth,
  clipId,
}) => {
  const { delay = 0, drawDuration = 40, color, label, fn } = curveDef;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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

  // Label aparece ligeiramente antes do fim do draw para parecer simultâneo
  const labelP = spring({
    fps,
    frame: Math.max(0, frame - (delay + drawDuration - 6)),
    config: {
      damping: 20,
      stiffness: 100,
      mass: 0.9,
      overshootClamping: false,
    },
    durationInFrames: 30,
  });

  const labelText = label ?? fn;
  const dotX = labelX;
  const hasSeparation = Math.abs(dotY - labelY) > labelSize * 0.6;

  return (
    <g>
      {/* Linha da curva com draw-on */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - drawProgress}
        clipPath={`url(#${clipId})`}
        style={{ filter: `drop-shadow(0 0 5px ${color}88)` }}
      />

      {/* Ponto no extremo visível da curva */}
      <circle
        cx={dotX}
        cy={dotY}
        r={5}
        fill={color}
        opacity={drawProgress}
        style={{ filter: `drop-shadow(0 0 5px ${color})` }}
      />

      {/* Conector pontilhado (só quando label está deslocado por colisão) */}
      {labelP > 0.02 && hasSeparation && (
        <line
          x1={dotX + 7}
          y1={dotY}
          x2={dotX + 9}
          y2={labelY + labelSize * 0.3}
          stroke={color}
          strokeWidth={1}
          strokeDasharray="3 3"
          opacity={labelP * 0.45}
        />
      )}

      {/* Rótulo com slide-in da direita */}
      {labelP > 0.01 && (
        <g
          transform={`translate(${dotX + 14 + (1 - labelP) * 18}, ${labelY + labelSize * 0.35})`}
          opacity={labelP}
        >
          <text
            x={0}
            y={0}
            fontSize={labelSize}
            fontWeight={700}
            fill={color}
            fontFamily={FONT}
          >
            {labelText}
          </text>
        </g>
      )}
    </g>
  );
};

// ─── ComplexityChart ─────────────────────────────────────────────────────────

export const ComplexityChart: React.FC<ComplexityChartProps> = ({
  curves,
  width = 860,
  height = 480,
  nMax = 10,
  yRef,
  padding,
  axisColor = 'rgba(255,255,255,0.3)',
  axisDelay = 0,
  axisDrawDuration = 18,
  labelSize = 22,
  strokeWidth = 3,
  xLabel = 'n',
  yLabel = 'operações',
  id = 'cmp-chart',
}) => {
  const frame = useCurrentFrame();
  const pad = { ...DEFAULT_PAD, ...padding };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const ox = pad.left; // x da origem
  const oy = height - pad.bottom; // y da origem (bottom do plot)

  // Escolhe yRef: O(n log n) → O(n) → mais lenta presente
  const keys = curves.map((c) => c.fn);
  const refKey: ComplexityKey =
    yRef ??
    (['O(n log n)', 'O(n)'] as ComplexityKey[]).find((k) => keys.includes(k)) ??
    ([...COMPLEXITY_ORDER]
      .reverse()
      .find((k) => keys.includes(k)) as ComplexityKey);

  const yScale = plotH / CURVE_FNS[refKey](nMax);

  // Prepara dados de cada curva
  const curveData = curves.map((c) => {
    const fn = CURVE_FNS[c.fn];
    const path = buildPath(fn, nMax, yScale, plotW, ox, oy);
    const rawY = oy - fn(nMax) * yScale;
    const dotY = Math.max(pad.top, Math.min(oy - 2, rawY));
    return { path, dotY };
  });

  // Resolve colisões nos rótulos
  const labelYs = resolveCollisions(
    curveData.map((d) => d.dotY),
    labelSize * LABEL_MIN_GAP,
  );

  // Animação dos eixos
  const axisP = interpolate(
    frame,
    [axisDelay, axisDelay + axisDrawDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    },
  );

  const axisLabelOpacity = interpolate(axisP, [0.65, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const arrowSize = 7;
  const clipId = `${id}-clip`;

  return (
    <svg width={width} height={height}>
      <defs>
        {/* Curvas que excedem o topo são cortadas aqui */}
        <clipPath id={clipId}>
          <rect
            x={ox - 1}
            y={pad.top - 1}
            width={plotW + 2}
            height={plotH + 2}
          />
        </clipPath>
      </defs>

      {/* ── Eixo Y ── */}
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
            `${ox},${pad.top - arrowSize}`,
            `${ox - arrowSize * 0.6},${pad.top + arrowSize * 0.8}`,
            `${ox + arrowSize * 0.6},${pad.top + arrowSize * 0.8}`,
          ].join(' ')}
          fill={axisColor}
          opacity={axisLabelOpacity}
        />
      )}

      {/* ── Eixo X ── */}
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
            `${ox + plotW + arrowSize},${oy}`,
            `${ox + plotW - arrowSize * 0.8},${oy - arrowSize * 0.6}`,
            `${ox + plotW - arrowSize * 0.8},${oy + arrowSize * 0.6}`,
          ].join(' ')}
          fill={axisColor}
          opacity={axisLabelOpacity}
        />
      )}

      {/* ── Rótulos de eixo ── */}
      <text
        x={ox + plotW / 2}
        y={oy + 46}
        textAnchor="middle"
        fontSize={labelSize * 0.78}
        fill={axisColor}
        fontFamily={FONT}
        opacity={axisLabelOpacity}
      >
        {xLabel}
      </text>

      <g
        transform={`rotate(-90, ${ox - 46}, ${pad.top + plotH / 2})`}
        opacity={axisLabelOpacity}
      >
        <text
          x={ox - 46}
          y={pad.top + plotH / 2}
          textAnchor="middle"
          fontSize={labelSize * 0.78}
          fill={axisColor}
          fontFamily={FONT}
        >
          {yLabel}
        </text>
      </g>

      {/* 0 na origem */}
      <text
        x={ox - 14}
        y={oy + 18}
        textAnchor="middle"
        fontSize={labelSize * 0.72}
        fill={axisColor}
        fontFamily={FONT}
        opacity={axisLabelOpacity}
      >
        0
      </text>

      {/* ── Curvas ── */}
      {curves.map((c, i) => (
        <CurveLayer
          key={`${c.fn}-${i}`}
          curveDef={c}
          path={curveData[i].path}
          dotY={curveData[i].dotY}
          labelY={labelYs[i]}
          labelX={ox + plotW}
          labelSize={labelSize}
          strokeWidth={strokeWidth}
          clipId={clipId}
        />
      ))}
    </svg>
  );
};
