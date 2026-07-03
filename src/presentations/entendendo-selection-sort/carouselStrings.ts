/**
 * Strings PT-BR do carrossel-PDF irmão do Cap 2 (Selection Sort).
 *
 * ARQUIVO SEPARADO do `strings.ts` (esse é do Short, em INGLÊS — decisão do dono,
 * não mexer). O carrossel é uma peça de LinkedIn, logo PT-BR. Mesmo padrão flat
 * do bloco `carousel` de `output-vs-input/strings.ts`: `CAROUSEL_STRINGS.s1…s7`,
 * um objeto por slide. Sem i18n (série LinkedIn-first PT-BR; migração futura para
 * `defineStrings` seria mecânica). Termos crus (`O(n²)`, `O(log n)`, `sort()`,
 * números) ficam nas próprias frases.
 *
 * Ângulo do carrossel = deslocado para ENGENHARIA (salvável pra dev): o vídeo dá
 * a intuição do custo; o carrossel entrega os gotchas de implementação (slide 5 =
 * coração). A pergunta-CTA e as hashtags vão na LEGENDA do post
 * (`docs/carrosseis/cap02-selection-sort-linkedin.txt`), não no slide.
 */
export const CAROUSEL_STRINGS = {
  s1: {
    title: 'Ordena essa playlist por número de plays.',
    question: 'Por onde você começa?',
  },
  s2: {
    thesis:
      'Selection Sort é o algoritmo de ordenação mais ingênuo que existe.',
    punch: 'E é exatamente por isso que ele é o melhor professor de O(n²).',
    sub: 'Reconhecer O(n²) escondido no seu código vale mais que decorar o sort ótimo.',
  },
  s3: {
    title: 'Varre tudo. Acha o menor. Repete.',
    sub: 'cada elemento olha todos os outros',
  },
  s4: {
    law: 'O(n²)',
    small: '5 músicas → 10 comparações',
    big: '1.000 músicas → ~500.000 comparações',
    caption: 'dobrar a lista quadruplica o trabalho',
  },
  s5: {
    title: '3 detalhes que pegam gente boa:',
    g1: 'Faz O(n²) comparações SEMPRE, mesmo com o array já ordenado (não existe atalho pro melhor caso).',
    g2: 'Faz no máximo n-1 trocas: quando ESCREVER é caro (memória flash), poucas trocas compensam.',
    g3: 'Não é estável por padrão: pode inverter a ordem relativa de elementos de mesmo valor.',
  },
  s6: {
    title:
      'Numa entrevista: reimplementar o sort na mão, ou confiar no sort() da linguagem?',
    left: 'Escrever na mão prova que você entende o mecanismo.',
    right:
      'Em produção, a lib já é otimizada e testada. Reescrever é tiro no pé.',
    leftTag: 'na mão',
    rightTag: 'sort() da lib',
  },
  s7: {
    headline:
      'Cap 1 foi busca binária, O(log n). Cap 2 é o extremo oposto: o sort mais ingênuo, O(n²).',
    close: 'Depois vem quicksort e mergesort: O(n log n).',
  },
} as const;
