/**
 * @reusable — funções puras sem dependências de Remotion, React ou tema.
 * Podem ser copiadas para qualquer projeto TypeScript que use sequências de frames.
 *
 * Resolve o problema de calcular `from` e `durationInFrames` manualmente
 * para cada `<Sequence>` quando se trabalha com duração em segundos.
 */

/** Define uma cena com duração em segundos. */
export interface SceneDef<TMeta = Record<string, unknown>> {
  id: string;
  durationSec: number;
  meta?: TMeta;
}

/** Cena com `from` e `durationInFrames` calculados. */
export interface ResolvedScene<
  TMeta = Record<string, unknown>,
> extends SceneDef<TMeta> {
  from: number;
  durationInFrames: number;
}

/**
 * Converte uma lista de cenas (em segundos) para objetos com `from` e
 * `durationInFrames` acumulados, prontos para usar em `<Sequence>`.
 *
 * @param scenes  Lista de cenas com `id` e `durationSec`.
 * @param fps     Frames por segundo. Default: 30.
 *
 * @example
 * const tl = buildTimeline([
 *   { id: 'intro',  durationSec: 4 },
 *   { id: 'meio',   durationSec: 6 },
 *   { id: 'final',  durationSec: 5 },
 * ]);
 * // tl[0] → { id:'intro',  from:0,   durationInFrames:120 }
 * // tl[1] → { id:'meio',   from:120, durationInFrames:180 }
 * // tl[2] → { id:'final',  from:300, durationInFrames:150 }
 *
 * // Usar na composição:
 * tl.map(s => (
 *   <Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames}>
 *     ...
 *   </Sequence>
 * ))
 */
export function buildTimeline<TMeta = Record<string, unknown>>(
  scenes: SceneDef<TMeta>[],
  fps = 30,
): ResolvedScene<TMeta>[] {
  let from = 0;
  return scenes.map((s) => {
    const durationInFrames = Math.round(s.durationSec * fps);
    const resolved: ResolvedScene<TMeta> = { ...s, from, durationInFrames };
    from += durationInFrames;
    return resolved;
  });
}

/**
 * Retorna o total de frames de uma timeline resolvida.
 * Use para definir `durationInFrames` na `<Composition>`.
 *
 * @example
 * const tl = buildTimeline(scenes);
 * // Na composição:
 * <Composition durationInFrames={totalFrames(tl)} ... />
 */
export function totalFrames(scenes: ResolvedScene[]): number {
  const last = scenes[scenes.length - 1];
  if (!last) return 0;
  return last.from + last.durationInFrames;
}
