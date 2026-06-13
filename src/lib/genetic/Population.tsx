/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Macro do kit genético: uma população de cromossomos animada com stagger,
 * ordenável por fitness e com destaque automático da "elite" (top-N).
 *
 * Para animar geração-a-geração, renderize uma `<Population>` por geração em
 * `<Sequence>`s consecutivas (padrão do projeto) — cada uma com seus
 * `individuals` já recombinados/mutados.
 */
import { Chromosome } from './Chromosome';
import type { GeneInput } from './Chromosome';
import { useStagger } from '../hooks/useStagger';

export interface Individual {
  /** Genes do indivíduo (mesmo formato de `<Chromosome>`). */
  genes: GeneInput[];
  /** Fitness 0→1 — usado para ordenar e escolher a elite. */
  fitness?: number;
  /** Rótulo à esquerda (ex: `'#1'`). */
  label?: string;
  /** Accent manual — tem prioridade sobre o destaque automático de elite. */
  accent?: string;
}

export interface PopulationProps {
  individuals: Individual[];
  /** Frame em que o primeiro indivíduo aparece. Default: 0. */
  delay?: number;
  /** Frames entre a entrada de cada indivíduo. Default: 8. */
  rowStagger?: number;
  /** Número de colunas. Default: 1 (lista vertical). */
  columns?: number;
  /** Espaço entre indivíduos em px. Default: 18. */
  gap?: number;
  /** Ordena por fitness decrescente antes de renderizar. Default: false. */
  sortByFitness?: boolean;
  /** Dá glow de elite aos N maiores fitness. Default: 0 (nenhum). */
  highlightTop?: number;
  /** Cor do destaque de elite. Default: #34d399. */
  eliteColor?: string;
  /** Esmaece os indivíduos fora da elite (quando `highlightTop` > 0). Default: 1. */
  dimOthers?: number;
  /** Lado de cada célula de gene em px. Default: 34. */
  cellSize?: number;
  /** Mostra a barra de fitness em cada indivíduo. Default: true se houver fitness. */
  showFitness?: boolean;
}

export const Population: React.FC<PopulationProps> = ({
  individuals,
  delay = 0,
  rowStagger = 8,
  columns = 1,
  gap = 18,
  sortByFitness = false,
  highlightTop = 0,
  eliteColor = '#34d399',
  dimOthers = 1,
  cellSize = 34,
  showFitness,
}) => {
  // Ordena (cópia) se pedido; senão mantém a ordem recebida.
  const ordered = sortByFitness
    ? [...individuals].sort((a, b) => (b.fitness ?? 0) - (a.fitness ?? 0))
    : individuals;

  // Conjunto de índices da elite, calculado sobre o ranking de fitness.
  const eliteIds = new Set<number>();
  if (highlightTop > 0) {
    [...individuals]
      .map((ind, i) => ({ i, f: ind.fitness ?? 0 }))
      .sort((a, b) => b.f - a.f)
      .slice(0, highlightTop)
      .forEach(({ i }) => eliteIds.add(i));
  }

  const delays = useStagger(ordered.length, rowStagger, delay);
  const anyFitness = individuals.some((ind) => ind.fitness !== undefined);
  const renderFitness = showFitness ?? anyFitness;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, max-content)`,
        gap,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {ordered.map((ind, renderIndex) => {
        // Índice original, para casar com eliteIds (que usa a ordem de entrada).
        const originalIndex = sortByFitness
          ? individuals.indexOf(ind)
          : renderIndex;
        const isElite = eliteIds.has(originalIndex);
        const accent = ind.accent ?? (isElite ? eliteColor : undefined);
        const dim =
          highlightTop > 0 && !isElite && ind.accent === undefined
            ? dimOthers
            : 1;

        return (
          <Chromosome
            key={renderIndex}
            genes={ind.genes}
            label={ind.label}
            fitness={renderFitness ? ind.fitness : undefined}
            fitnessColor={accent ?? eliteColor}
            accent={accent}
            dim={dim}
            cellSize={cellSize}
            delay={delays[renderIndex]}
          />
        );
      })}
    </div>
  );
};
