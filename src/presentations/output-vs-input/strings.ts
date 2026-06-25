/**
 * Strings PT-BR centralizadas.
 *
 * DEVIAÇÃO da regra 1 (i18n) do CLAUDE.md: esta série é LinkedIn-first PT-BR e o
 * dono não pediu multi-idioma. Em vez de `i18n.ts`/`defineStrings`, centralizamos
 * as strings PT aqui — zero texto hardcoded em cena — para que a migração futura
 * para `defineStrings({ pt, en, es })` seja mecânica (mover este objeto para o
 * dicionário `pt` e trocar `STRINGS.sceneN` por `useStrings()`).
 *
 * Termos crus (HNSW, $, Haiku/Sonnet/Opus, "5×", nomes de produto) ficariam fora
 * do dicionário traduzível mesmo no fluxo i18n.
 */
export const STRINGS = {
  scene1: {
    actor: '1 request',
    input: 'pergunta · input',
    output: 'resposta · output',
    multiplier: '5×',
    sub: 'mesmos tokens, preço diferente',
  },
  scene2: {
    title: 'Ler a sua pergunta',
    sub: '1 passe, tudo de uma vez (paralelo)',
    cheap: 'rápido e barato por token',
    // tokens de exemplo da pergunta (texto em cena → centralizado p/ i18n futuro)
    tokens: ['Qual', 'é', 'a', 'capital', 'do', 'Brasil', '?'],
  },
  scene3: {
    title: 'Escrever a resposta',
    label: '1 token por vez · sequencial · limitado por memória',
    // tokens gerados (a resposta "Brasília" saindo um pedaço por vez)
    tokens: ['Bra', 'sí', 'lia'],
  },
  scene4: {
    title: 'A tabela de preço confirma',
    haikuIn: 'Haiku in',
    haikuOut: 'Haiku out',
    sonnetIn: 'Sonnet in',
    sonnetOut: 'Sonnet out',
    opusIn: 'Opus in',
    opusOut: 'Opus out',
    inputTag: 'input',
    outputTag: 'output',
    seal: 'sempre 5× · tabela oficial',
  },
  scene5: {
    punch: 'A resposta é onde mora a conta.',
    cta: 'Corte a saída primeiro.',
  },

  /**
   * Carrossel-PDF (peça irmã do vídeo). MESMO conceito, ângulo deslocado para o
   * PRÁTICO/salvável: o slide 6 ("onde cortar") é o coração — quem viu o vídeo
   * ainda leva algo novo. 7 slides estáticos; reusa o mesmo ator (1 request) e
   * os logos OpenAI/Claude. Termos crus ($, 5×, Haiku/Sonnet/Opus) ficam fora de
   * tradução. Pergunta de 2 lados + hashtags vão na LEGENDA, não na tela.
   */
  carousel: {
    s1: {
      headline: 'Você paga ~5× mais pela RESPOSTA da IA do que pela PERGUNTA',
      actor: '1 request',
      inputLabel: 'pergunta',
      outputLabel: 'resposta',
      multiplier: '5×',
      sub: 'mesmos tokens, preço diferente',
    },
    s2: {
      belief: 'Eu achava que era margem do provedor.',
      punch: 'É física do hardware.',
      sub: 'de onde vem essa diferença?',
    },
    s3: {
      title: 'A pergunta: 1 passe paralelo',
      body: 'O modelo lê todos os tokens de uma vez, em paralelo. Rápido — e barato por token.',
      tag: 'input · barato',
    },
    s4: {
      title: 'A resposta: N passes sequenciais',
      body: 'Um token por vez. Cada palavra percorre a rede inteira de novo e depende da anterior. Não dá pra paralelizar, e o gargalo é a memória.',
      tag: 'output · caro',
      step: 'rede inteira',
    },
    s5: {
      title: 'A tabela de preço confirma',
      seal: 'sempre 5× · OpenAI segue a mesma lógica',
    },
    s6: {
      title: 'Onde cortar primeiro',
      rule: 'Cortar 100 tokens de resposta ≈ enxugar ~500 de prompt',
      actions: [
        'Peça concisão — resposta direta, sem encheção',
        'Baixe o esforço de raciocínio no que é rotina',
        'Limite o tamanho da saída (max tokens)',
      ],
      punch: 'Olhe a SAÍDA antes do prompt gigante.',
    },
    s7: {
      headline: 'A pergunta é barata. Quem pesa na conta é a resposta.',
      sub: 'salva pra quando for cortar custo de IA',
    },
  },
} as const;
