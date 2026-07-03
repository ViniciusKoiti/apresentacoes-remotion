// Vocabulário de TAGS DE FORMATO — o contrato compartilhado entre o `roteirista`
// (que as declara no roteiro) e as fases de validação (que as consomem para
// rodar só os checks que valem para aquela peça). Ver docs/fluxo-validacao-videos.md.
//
// Tags são namespaced (`dimensão:valor`) para não virar sopa de strings. Cada
// apresentação carrega as suas em `meta.tags` (index.ts), e o validador torna o
// rubric CONDICIONAL a elas (ex.: `estrutura:loop` liga o check de fade+frame-match;
// sem ele, não roda — nada de falso negativo).
//
// Nota: a dimensão de ÁUDIO (duas-faixas × faixa-única) NÃO é tag — o validador
// detecta o modo lendo o AudioTrack.tsx direto (importa dois arquivos? tem
// `startFrom`?). Decisão editorial: manter o vocabulário enxuto.

export const FORMAT_TAGS = {
  // Container/formato de publicação.
  formato: ['reel', 'carrossel', 'feed'],
  // Arco narrativo — dispara checks estruturais específicos.
  estrutura: ['loop', 'hook-invertido', 'payoff-concentrado'],
  // Cobertura de idiomas — condiciona o gate de tradução / overflow.
  i18n: ['i18n', 'pt-only'],
  // Série a que a peça pertence (rastreabilidade + ângulo deslocado do par).
  serie: ['copa', 'cli-ia', 'banco-por-dentro'],
  // Peça irmã no padrão "duas peças, um conceito".
  par: ['video-irmao', 'carrossel-irmao'],
  // Nível do funil que a peça alveja — informacional (não liga check de
  // rubric), serve para rastrear o mix de produção do canal ao longo do
  // tempo. Ver docs/fluxo-validacao-videos.md.
  funil: ['topo', 'meio', 'fundo'],
} as const;

export type TagDimension = keyof typeof FORMAT_TAGS;

// União de todas as tags válidas: 'formato:reel' | 'estrutura:loop' | …
export type FormatTag = {
  [D in TagDimension]: `${D}:${(typeof FORMAT_TAGS)[D][number]}`;
}[TagDimension];

const ALL_TAGS: ReadonlySet<string> = new Set(
  (Object.entries(FORMAT_TAGS) as [TagDimension, readonly string[]][]).flatMap(
    ([dim, values]) => values.map((v) => `${dim}:${v}`),
  ),
);

/** True se `s` é uma tag conhecida do vocabulário (uso em runtime/validador). */
export function isFormatTag(s: string): s is FormatTag {
  return ALL_TAGS.has(s);
}

/** Valor da dimensão `dim` presente em `tags`, ou undefined. Ex.: dimensionOf(tags,'formato') → 'reel'. */
export function dimensionOf(
  tags: readonly FormatTag[],
  dim: TagDimension,
): string | undefined {
  const hit = tags.find((t) => t.startsWith(`${dim}:`));
  return hit?.slice(dim.length + 1);
}

/** True se a peça tem a tag exata (açúcar para o validador). */
export function hasTag(tags: readonly FormatTag[], tag: FormatTag): boolean {
  return tags.includes(tag);
}
