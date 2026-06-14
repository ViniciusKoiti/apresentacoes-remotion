/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Átomo do kit genético: uma fita de genes (células coloridas) com
 * rótulo opcional e barra de fitness. É o bloco que reaparece em toda
 * visualização de algoritmo genético — sozinho como "protagonista visual"
 * de uma cena, ou em série dentro de `<Population>`.
 */
import { interpolate, useCurrentFrame, useVideoConfig, spring } from 'remotion';

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';

/** Um gene: só a cor, ou cor + rótulo (ex: bit `'1'`, alelo `'A'`). */
export type GeneInput = string | { color?: string; label?: string };

export interface ChromosomeProps {
  /** Genes da fita. `'#38bdf8'` ou `{ color, label }`. */
  genes: GeneInput[];
  /** Frame (relativo à cena) em que a fita começa a aparecer. Default: 0. */
  delay?: number;
  /** Frames entre o "pop" de cada gene. Default: 2. (0 = todos juntos.) */
  geneStagger?: number;
  /** Lado de cada célula em px. Default: 40. */
  cellSize?: number;
  /** Espaço entre células em px. Default: 6. */
  gap?: number;
  /** Raio dos cantos das células em px. Default: 8. */
  radius?: number;
  /** Cor de fundo de genes sem cor própria. Default: #1e2535. */
  defaultGeneColor?: string;
  /** Rótulo à esquerda da fita (ex: `'#1'`, `'Pai A'`). */
  label?: string;
  /** Cor do rótulo. Default: #aab2c0. */
  labelColor?: string;
  /** Fitness 0→1. Mostra uma barra fina sob a fita. */
  fitness?: number;
  /** Cor da barra de fitness. Default: #34d399. */
  fitnessColor?: string;
  /** Texto do fitness (ex: `'0.87'`). Default: porcentagem do `fitness`. */
  fitnessLabel?: string;
  /** Cor de destaque: borda + glow ao redor da fita (elite/selecionado). */
  accent?: string;
  /** Usa fonte monoespaçada nos rótulos dos genes. Default: true. */
  mono?: boolean;
  /** Esmaece a fita inteira (ex: indivíduo eliminado). Default: 1. */
  dim?: number;
}

export const Chromosome: React.FC<ChromosomeProps> = ({
  genes,
  delay = 0,
  geneStagger = 2,
  cellSize = 40,
  gap = 6,
  radius = 8,
  defaultGeneColor = '#1e2535',
  label,
  labelColor = '#aab2c0',
  fitness,
  fitnessColor = '#34d399',
  fitnessLabel,
  accent,
  mono = true,
  dim = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrada da fita como um todo (rótulo, borda de accent, barra de fitness)
  const stripIn = interpolate(frame, [delay, delay + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stripWidth = genes.length * cellSize + (genes.length - 1) * gap;
  const hasFitness = fitness !== undefined;
  const fitnessText =
    fitnessLabel ?? (hasFitness ? `${Math.round(fitness * 100)}%` : '');

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 14,
        opacity: dim,
      }}
    >
      {label && (
        <div
          style={{
            minWidth: 48,
            textAlign: 'right',
            fontFamily: MONO,
            fontSize: cellSize * 0.42,
            fontWeight: 700,
            color: labelColor,
            opacity: stripIn,
          }}
        >
          {label}
        </div>
      )}

      <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 7 }}>
        {/* Fita de genes — borda/glow de accent envolvendo as células */}
        <div
          style={{
            display: 'inline-flex',
            gap,
            padding: accent ? 5 : 0,
            borderRadius: radius + 4,
            border: accent ? `2px solid ${accent}` : '2px solid transparent',
            boxShadow: accent ? `0 0 16px ${accent}66` : 'none',
          }}
        >
          {genes.map((g, i) => {
            const color =
              typeof g === 'string' ? g : (g.color ?? defaultGeneColor);
            const geneLabel = typeof g === 'string' ? undefined : g.label;
            const geneDelay = delay + i * geneStagger;
            const pop = spring({
              fps,
              frame: Math.max(0, frame - geneDelay),
              config: { damping: 18, stiffness: 140, mass: 0.7 },
              durationInFrames: 18,
            });
            return (
              <div
                key={i}
                style={{
                  width: cellSize,
                  height: cellSize,
                  borderRadius: radius,
                  backgroundColor: color,
                  transform: `scale(${pop})`,
                  opacity: pop,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: mono ? MONO : FONT,
                  fontSize: cellSize * 0.42,
                  fontWeight: 800,
                  color: '#0b0d12',
                  boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.12)`,
                }}
              >
                {geneLabel}
              </div>
            );
          })}
        </div>

        {/* Barra de fitness */}
        {hasFitness && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              opacity: stripIn,
            }}
          >
            <div
              style={{
                position: 'relative',
                width: stripWidth,
                height: 6,
                borderRadius: 3,
                backgroundColor: 'rgba(255,255,255,0.08)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${Math.max(0, Math.min(1, fitness)) * 100 * stripIn}%`,
                  backgroundColor: fitnessColor,
                  borderRadius: 3,
                }}
              />
            </div>
            <div
              style={{
                fontFamily: MONO,
                fontSize: cellSize * 0.34,
                fontWeight: 700,
                color: fitnessColor,
                minWidth: 44,
              }}
            >
              {fitnessText}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
