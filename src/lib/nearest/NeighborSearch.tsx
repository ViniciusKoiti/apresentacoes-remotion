/**
 * @reusable — espaço vetorial 2D + busca por vizinho mais próximo (k-NN).
 *
 * O visual definitivo de vector search: pontos espalhados num "espaço
 * semântico" (proximidade = similaridade), a query brilhando no meio e um
 * anel de sonar expandindo até capturar os k vizinhos mais próximos — que
 * dão pop pra verde com a linha de distância sendo desenhada. Os não-vizinhos
 * piscam de leve quando o anel passa (foram "checados") e seguem esmaecidos.
 *
 * Coordenadas em [0,1] (mapeadas pra dentro do box com padding), então o
 * layout é agnóstico de tamanho. Sem dependências de projeto.
 */
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { HUES, MONO, FONT } from '../theme/palette';

export interface NeighborPoint {
  /** Coordenada horizontal normalizada (0 = esquerda, 1 = direita). */
  x: number;
  /** Coordenada vertical normalizada (0 = topo, 1 = base). */
  y: number;
  /** Rótulo opcional (mostrado nos vizinhos capturados). */
  label?: string;
}

export interface NeighborSearchProps {
  /** Vetores no espaço (coordenadas normalizadas 0..1). */
  points: NeighborPoint[];
  /** A consulta — o ponto a partir do qual a busca irradia. */
  query: { x: number; y: number; label?: string };
  /** Quantos vizinhos mais próximos destacar. Default: 3. */
  k?: number;
  width?: number;
  height?: number;
  /** Margem interna em px. Default: 70. */
  padding?: number;
  /** Frame em que os pontos surgem (com stagger). Default: 0. */
  pointsDelay?: number;
  /** Frame em que o sonar começa a expandir. Default: 30. */
  scanStart?: number;
  /** Duração da expansão do sonar em frames. Default: 50. */
  scanDuration?: number;
  /** Cor da query. Default: ciano. */
  queryColor?: string;
  /** Cor dos vizinhos capturados. Default: verde. */
  neighborColor?: string;
  /** Cor dos pontos comuns. Default: cinza-azulado. */
  pointColor?: string;
  /** Desenha as linhas de distância até os vizinhos. Default: true. */
  showDistances?: boolean;
}

/**
 * @example — query no centro encontra os 3 vizinhos mais próximos
 * <NeighborSearch
 *   query={{ x: 0.5, y: 0.5, label: '"tênis de corrida"' }}
 *   points={[
 *     { x: 0.55, y: 0.46, label: '"sapato esportivo"' },
 *     { x: 0.2, y: 0.8 }, { x: 0.85, y: 0.3 }, …
 *   ]}
 *   k={3}
 *   scanStart={30}
 * />
 */
export const NeighborSearch: React.FC<NeighborSearchProps> = ({
  points,
  query,
  k = 3,
  width = 860,
  height = 600,
  padding = 70,
  pointsDelay = 0,
  scanStart = 30,
  scanDuration = 50,
  queryColor = HUES.cyan,
  neighborColor = HUES.green,
  pointColor = '#5b6678',
  showDistances = true,
}) => {
  const frame = useCurrentFrame();

  const innerW = width - 2 * padding;
  const innerH = height - 2 * padding;
  const toPx = (p: { x: number; y: number }) => ({
    px: padding + p.x * innerW,
    py: padding + p.y * innerH,
  });

  const q = toPx(query);

  // Distância de cada ponto à query (em px = proximidade visual real).
  const withDist = points.map((p, i) => {
    const { px, py } = toPx(p);
    const dist = Math.hypot(px - q.px, py - q.py);
    return { ...p, i, px, py, dist };
  });

  // Os k mais próximos são os "vizinhos"; o resto fica esmaecido.
  const sorted = [...withDist].sort((a, b) => a.dist - b.dist);
  const winners = new Set(sorted.slice(0, k).map((p) => p.i));
  const kthDist = sorted[Math.min(k, sorted.length) - 1]?.dist ?? 0;
  // O anel para logo depois de capturar o k-ésimo vizinho.
  const finalR = kthDist * 1.1;

  // Raio do sonar nesse frame.
  const ringR = interpolate(
    frame,
    [scanStart, scanStart + scanDuration],
    [0, finalR],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    },
  );
  const ringOpacity =
    interpolate(frame, [scanStart, scanStart + 8], [0, 0.5], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    interpolate(
      frame,
      [scanStart + scanDuration, scanStart + scanDuration + 20],
      [1, 0.45],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
    );

  // Frame em que o anel alcança um dado raio (px) — usado pra ativar vizinhos.
  const reachFrame = (dist: number) =>
    finalR > 0 ? scanStart + (dist / finalR) * scanDuration : scanStart;

  const qPulse = 1 + Math.sin(frame * 0.12) * 0.04;

  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      <defs>
        <filter id="ns-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Linhas de distância até os vizinhos capturados (draw-on) */}
      {showDistances &&
        withDist
          .filter((p) => winners.has(p.i))
          .map((p) => {
            const act = reachFrame(p.dist);
            const draw = interpolate(frame, [act, act + 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            return (
              <line
                key={`line-${p.i}`}
                x1={q.px}
                y1={q.py}
                x2={q.px + (p.px - q.px) * draw}
                y2={q.py + (p.py - q.py) * draw}
                stroke={neighborColor}
                strokeWidth={2}
                strokeOpacity={0.55 * draw}
                strokeDasharray="2 6"
              />
            );
          })}

      {/* Anel de sonar */}
      {ringR > 0 && (
        <circle
          cx={q.px}
          cy={q.py}
          r={ringR}
          fill={queryColor}
          fillOpacity={0.05 * ringOpacity}
          stroke={queryColor}
          strokeWidth={2}
          strokeOpacity={ringOpacity}
        />
      )}

      {/* Pontos */}
      {withDist.map((p) => {
        const isWinner = winners.has(p.i);
        const appear = interpolate(
          frame,
          [pointsDelay + p.i * 2, pointsDelay + p.i * 2 + 12],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        const act = reachFrame(p.dist);

        // Vizinho: pop pra verde quando o anel o alcança.
        const win = isWinner
          ? interpolate(frame, [act, act + 6, act + 12], [0, 1.6, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : 0;
        // Não-vizinho: blip rápido quando o anel passa por ele.
        const touched = !isWinner ? Math.abs(ringR - p.dist) < 7 : false;

        const color = win > 0 ? neighborColor : pointColor;
        const baseR = 9;
        const r = baseR * (0.6 + 0.4 * appear) * (1 + 0.7 * win);
        const dotOpacity =
          appear * (isWinner ? 1 : touched ? 0.95 : 0.5 + 0.2 * win);

        return (
          <g key={`pt-${p.i}`}>
            {(win > 0 || touched) && (
              <circle
                cx={p.px}
                cy={p.py}
                r={r * 2.4}
                fill={color}
                fillOpacity={0.22 * (win > 0 ? win : 0.6)}
                filter="url(#ns-glow)"
              />
            )}
            <circle
              cx={p.px}
              cy={p.py}
              r={r}
              fill={color}
              fillOpacity={dotOpacity}
            />
            {isWinner && p.label && win > 0.4 && (
              <text
                x={p.px}
                y={p.py - r - 12}
                fill={neighborColor}
                fontSize={20}
                fontFamily={MONO}
                fontWeight={700}
                textAnchor="middle"
                opacity={interpolate(win, [0.4, 1], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })}
              >
                {p.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Query — halo + ponto + rótulo */}
      <g transform={`translate(${q.px}, ${q.py})`}>
        <circle
          r={26 * qPulse}
          fill={queryColor}
          fillOpacity={0.25}
          filter="url(#ns-glow)"
        />
        <circle r={13} fill={queryColor} />
        <circle
          r={13}
          fill="none"
          stroke="#fff"
          strokeOpacity={0.6}
          strokeWidth={2}
        />
        {query.label && (
          <text
            x={0}
            y={40}
            fill={queryColor}
            fontSize={22}
            fontFamily={FONT}
            fontWeight={700}
            textAnchor="middle"
          >
            {query.label}
          </text>
        )}
      </g>
    </svg>
  );
};
