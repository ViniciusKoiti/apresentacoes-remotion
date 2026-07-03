/**
 * @reusable — "a prateleira da memória": uma fita de células que representa
 * como um dado mora na memória. Átomo de identidade visual da série
 * "Entendendo Algoritmos" (Cap 2 — array × lista e ordenação por seleção).
 *
 * Dois modos a partir das MESMAS células:
 *   mode="array" → células CONTÍGUAS, lado a lado, com endereços [0][1][2]…
 *                  (ler índice = pulo direto O(1); inserir = todo mundo desliza).
 *   mode="list"  → células ESPALHADAS ligadas por SETAS-ponteiro (O(n) p/ ler,
 *                  O(1) p/ religar). As setas têm glow e "desenham" na entrada.
 *
 * Extensões de ALGORITMO (opt-in, modo array):
 *   swaps    → pares de SLOTS que trocam de lugar em arco (FLIP — a célula
 *              VIAJA, não teleporta; pedagogia 3b1b). Os endereços ficam fixos.
 *   pointers → ponteiros nomeados (lo/mid/hi, i/j, min) sob a fita, que
 *              DESLIZAM entre índices por keyframes.
 *
 * É uma FORMA (caixas/SVG) → glow em box-shadow/drop-shadow permitido (a regra
 * de glow ≥40px vale só pra texto). Determinístico por frame (sem Math.random):
 * o "espalhar" da lista é uma função senoidal do índice.
 *
 *   <MemoryStrip
 *     mode="array"
 *     cells={[{ value: 320 }, { value: 540 }, { value: 110 }]}
 *     swaps={[{ a: 0, b: 2, at: 60 }]}
 *     pointers={[{ label: 'min', color: HUES.green,
 *       steps: [{ at: 20, index: 0 }, { at: 45, index: 2 }] }]}
 *     showAddresses
 *   />
 */
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from 'remotion';
import { HUES, MONO } from '../theme/palette';
import { neonBox, neonStroke, neonText } from '../fx/neon';

/** Estado visual de uma célula (cor semântica). */
export type MemoryCellState =
  | 'idle'
  | 'highlight'
  | 'sorted'
  | 'cost'
  | 'empty';

export interface MemoryCell {
  /** Conteúdo da célula (número ou rótulo curto). Vazio → célula só com contorno. */
  value?: string | number;
  /** Rótulo de endereço sob a célula (ex.: '[0]', '0x00'). Default: índice. */
  label?: string;
  /** Cor semântica. Default: 'idle' (usa o accent do modo). */
  state?: MemoryCellState;
  /** Sobrescreve a cor de acento desta célula. */
  color?: string;
}

/** Troca de SLOTS a×b: as células que os ocupam viajam em arco. */
export interface MemorySwap {
  a: number;
  b: number;
  /** Frame (relativo à cena) em que a troca começa. */
  at: number;
  /** Duração do voo em frames. Default: 14. */
  duration?: number;
}

/** Ponteiro nomeado sob a fita, com posição por keyframes. */
export interface MemoryPointer {
  /** Rótulo mono (ex.: 'lo', 'mid', 'min'). */
  label: string;
  /** Cor do ponteiro. Default: âmbar. */
  color?: string;
  /** Keyframes: no frame `at`, desliza para o índice `index` (8 frames). */
  steps: { at: number; index: number }[];
}

export interface MemoryStripProps {
  /** Células da fita, em ordem. */
  cells: MemoryCell[];
  /** Contíguo (array) ou espalhado-com-setas (list). Default: 'array'. */
  mode?: 'array' | 'list';
  /** Cor de acento base. Default: ciano (array) / roxo (list). */
  accent?: string;
  /** Largura/altura da célula em px. Default: 96. */
  size?: number;
  /** Mostra a linha de endereços sob as células. Default: false. */
  showAddresses?: boolean;
  /** Liga o glow neon nas bordas/setas. Default: true. */
  neon?: boolean;
  /** Frame de entrada (spring). Default: 0. */
  delay?: number;
  /** Frames entre a entrada de cada célula. Default: 5. */
  stagger?: number;
  /** Trocas de posição (modo array): as células viajam em arco. */
  swaps?: MemorySwap[];
  /** Ponteiros nomeados sob a fita (lo/mid/hi, i/j, min…). */
  pointers?: MemoryPointer[];
}

const STATE_HUE: Record<Exclude<MemoryCellState, 'empty'>, string> = {
  idle: '', // resolvido p/ accent em runtime
  highlight: HUES.amber,
  sorted: HUES.green,
  cost: HUES.red,
};

const SWAP_FRAMES = 14;
const POINTER_SLIDE = 8;

export const MemoryStrip: React.FC<MemoryStripProps> = ({
  cells,
  mode = 'array',
  accent,
  size = 96,
  showAddresses = false,
  neon = true,
  delay = 0,
  stagger = 5,
  swaps = [],
  pointers = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const baseAccent = accent ?? (mode === 'array' ? HUES.cyan : HUES.purple);
  const neonI = neon ? 1 : 0;

  // Geometria — array é contíguo (gap pequeno); lista respira (gap largo).
  const gap = mode === 'array' ? 6 : size * 0.85;
  const step = size + gap;
  // Lista "espalha" verticalmente de forma determinística (senoide do índice).
  const offAmp = mode === 'list' ? size * 0.34 : 0;
  const offsetOf = (i: number) =>
    mode === 'list' ? Math.sin(i * 1.7) * offAmp : 0;

  const totalW = cells.length * size + (cells.length - 1) * gap;
  const bandH = size + offAmp * 2;
  const labelH = showAddresses ? 30 : 0;
  const pointerH = pointers.length > 0 ? 52 : 0;

  // Spring de entrada por célula (escalonado).
  const enterOf = (i: number) =>
    spring({
      fps,
      frame: frame - delay - i * stagger,
      config: { damping: 22, stiffness: 120, mass: 0.8 },
      durationInFrames: 28,
    });

  const cellColor = (cell: MemoryCell): string => {
    if (cell.color) return cell.color;
    const st = cell.state ?? 'idle';
    if (st === 'empty' || st === 'idle') return baseAccent;
    return STATE_HUE[st] || baseAccent;
  };

  const slotLeft = (slot: number) => slot * step;
  const slotTop = (slot: number) => offAmp + offsetOf(slot);

  /**
   * Posição de cada CÉLULA considerando os swaps (modo array): processa as
   * trocas em ordem; a concluída permuta a ocupação, a em-voo interpola com
   * arco (uma célula sobe, a outra desce).
   */
  const cellPos = (): { x: number; y: number }[] => {
    const occupant = cells.map((_, i) => i); // slot → célula
    const pos = cells.map((_, i) => ({ x: slotLeft(i), y: slotTop(i) }));
    const ordered = [...swaps].sort((s1, s2) => s1.at - s2.at);
    for (const s of ordered) {
      const dur = s.duration ?? SWAP_FRAMES;
      if (frame < s.at) continue;
      const cellA = occupant[s.a];
      const cellB = occupant[s.b];
      const p = interpolate(frame, [s.at, s.at + dur], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
      });
      const arc = Math.sin(p * Math.PI) * size * 0.62;
      const xa = slotLeft(s.a);
      const xb = slotLeft(s.b);
      pos[cellA] = { x: xa + (xb - xa) * p, y: slotTop(s.a) - arc };
      pos[cellB] = { x: xb + (xa - xb) * p, y: slotTop(s.b) + arc };
      if (p >= 1) {
        occupant[s.a] = cellB;
        occupant[s.b] = cellA;
      }
    }
    return pos;
  };
  const positions = mode === 'array' && swaps.length > 0 ? cellPos() : null;

  return (
    <div
      style={{
        position: 'relative',
        width: totalW,
        height: bandH + labelH + pointerH,
      }}
    >
      {/* Setas-ponteiro (lista) — sob as células, ligando i → i+1. */}
      {mode === 'list' && (
        <svg
          width={totalW}
          height={bandH}
          style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
        >
          <defs>
            <marker
              id="mem-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill={baseAccent} />
            </marker>
          </defs>
          {cells.slice(0, -1).map((_, i) => {
            const next = i + 1;
            const x1 = slotLeft(i) + size;
            const y1 = slotTop(i) + size / 2;
            const x2 = slotLeft(next);
            const y2 = slotTop(next) + size / 2;
            const midX = (x1 + x2) / 2;
            // Desenha depois que a célula-origem já entrou.
            const drawn = interpolate(
              frame - delay - i * stagger,
              [10, 26],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
            );
            const len = Math.hypot(x2 - x1, y2 - y1) + 40;
            return (
              <path
                key={i}
                d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={baseAccent}
                strokeWidth={2.5}
                strokeLinecap="round"
                markerEnd="url(#mem-arrow)"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - drawn)}
                style={{
                  filter: neonI ? neonStroke(baseAccent, 0.8) : 'none',
                  opacity: drawn,
                }}
              />
            );
          })}
        </svg>
      )}

      {/* Células — com swaps, a posição vem de cellPos() (voo em arco). */}
      {cells.map((cell, i) => {
        const enter = enterOf(i);
        const color = cellColor(cell);
        const isEmpty = cell.state === 'empty' || cell.value === undefined;
        const left = positions ? positions[i].x : slotLeft(i);
        const top = positions ? positions[i].y : slotTop(i);
        const flying =
          positions !== null && Math.abs(positions[i].y - slotTop(i)) > 1;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left,
              top,
              zIndex: flying ? 2 : 1,
            }}
          >
            <div
              style={{
                width: size,
                height: size,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isEmpty
                  ? 'rgba(8,10,16,0.35)'
                  : 'linear-gradient(160deg, #161a24, #0b0d12)',
                ...(isEmpty
                  ? { border: `1.6px dashed ${color}66` }
                  : neonI
                    ? neonBox(color, flying ? 1 : 0.85)
                    : { border: `1.6px solid ${color}` }),
                opacity: enter,
                transform: `scale(${(0.7 + 0.3 * enter) * (flying ? 1.06 : 1)})`,
                fontFamily: MONO,
                fontSize: size * 0.34,
                fontWeight: 700,
                color: isEmpty ? `${color}66` : color,
              }}
            >
              {cell.value ?? ''}
            </div>
          </div>
        );
      })}

      {/* Endereços — fixos aos SLOTS (não viajam com as células). */}
      {showAddresses &&
        cells.map((cell, i) => (
          <div
            key={`addr-${i}`}
            style={{
              position: 'absolute',
              top: slotTop(i) + size + 6,
              left: slotLeft(i),
              width: size,
              textAlign: 'center',
              fontFamily: MONO,
              fontSize: 17,
              color: 'rgba(170,178,192,0.7)',
              opacity: enterOf(i),
            }}
          >
            {cell.label ?? `[${i}]`}
          </div>
        ))}

      {/* Ponteiros nomeados — deslizam entre índices por keyframes. */}
      {pointers.map((ptr, pi) => {
        const color = ptr.color ?? HUES.amber;
        const steps = [...ptr.steps].sort((a, b) => a.at - b.at);
        if (steps.length === 0 || frame < steps[0].at) return null;
        const curIdx = steps.reduce(
          (acc, s, i) => (frame >= s.at ? i : acc),
          0,
        );
        const cur = steps[curIdx];
        const prev = curIdx > 0 ? steps[curIdx - 1] : cur;
        const slide = interpolate(
          frame,
          [cur.at, cur.at + POINTER_SLIDE],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          },
        );
        const x =
          slotLeft(prev.index) +
          (slotLeft(cur.index) - slotLeft(prev.index)) * slide +
          size / 2;
        const appear = interpolate(
          frame,
          [steps[0].at, steps[0].at + 8],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        return (
          <div
            key={`ptr-${pi}`}
            style={{
              position: 'absolute',
              left: x,
              top: bandH + labelH + 8,
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              opacity: appear,
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderBottom: `10px solid ${color}`,
              }}
            />
            <span
              style={{
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 700,
                color,
                ...neonText(color, 0.4),
              }}
            >
              {ptr.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
