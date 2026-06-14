import { defineStrings, type Locale } from '../../lib';

/**
 * Strings traduzíveis do vídeo. Termos técnicos (HNSW, ANN, O(N), O(log N),
 * pgvector/Pinecone/Qdrant/Milvus) NÃO entram aqui — não traduzem.
 *
 * Os "termos-protagonistas" (a query e seus vizinhos) ficam em `terms` e são
 * compostos nas frases que os reusam, para a busca atravessar as cenas
 * coerente em qualquer idioma (ver narrativa no CLAUDE.md).
 *
 * Diretriz de tradução: manter ≤ comprimento do PT. O timing é travado na
 * trilha — texto mais longo encolhe (via <FitText>), mas não ganha tempo de
 * leitura.
 */
export interface VectorDbStrings {
  terms: {
    query: string;
    neighbor: string;
    distant: string;
    yourSearch: string;
  };
  /** Prefixo do HUD de contagem (o número é formatado por `Intl`, não aqui). */
  comparisons: string;
  scene1: { like: string; notFound: string; question: string };
  scene2: { title: string; sub: string; closing: string };
  scene3: { title: string; complexity: string };
  scene4: { title: string; complexity: string };
  scene5: { title: string };
  scene6: { question: string; cta: string };
  cards: {
    speedTitle: string;
    speedLines: string[];
    recallTitle: string;
    recallLines: string[];
  };
}

const TERMS: Record<Locale, VectorDbStrings['terms']> = {
  pt: {
    query: '"tênis de corrida"',
    neighbor: '"sapato esportivo"',
    distant: '"notebook gamer"',
    yourSearch: 'sua busca',
  },
  en: {
    query: '"running shoes"',
    neighbor: '"athletic shoe"',
    distant: '"gaming laptop"',
    yourSearch: 'your search',
  },
  es: {
    query: '"zapatillas para correr"',
    neighbor: '"zapato deportivo"',
    distant: '"laptop gamer"',
    yourSearch: 'tu búsqueda',
  },
};

const build = (
  locale: Locale,
  t: VectorDbStrings['terms'],
): VectorDbStrings => {
  const dict: Record<Locale, VectorDbStrings> = {
    pt: {
      terms: t,
      comparisons: 'comparações: ',
      scene1: {
        like: `WHERE nome LIKE '%tênis%'`,
        notFound: `não encontra ${t.neighbor}`,
        question: 'E se o banco buscasse por significado?',
      },
      scene2: {
        title: 'Todo dado vira um embedding.',
        sub: 'Um ponto num espaço de milhares de dimensões.',
        closing: 'Vetores próximos = significados parecidos.',
      },
      scene3: {
        title: 'Sem índice, buscar = comparar com todos.',
        complexity: 'O(N) — a latência cresce com a base',
      },
      scene4: {
        title: 'Vector DB indexa em grafo (HNSW).',
        complexity: 'O(log N) — latência quase constante',
      },
      scene5: { title: 'Desempenho não é mágica. É índice + trade-off.' },
      scene6: {
        question: 'Rodaria isso no Postgres ou num banco dedicado?',
        cta: 'Comenta aí 👇',
      },
      cards: {
        speedTitle: 'Velocidade',
        speedLines: [
          'Busca aproximada (ANN)',
          'milissegundos, mesmo com bilhões de vetores',
        ],
        recallTitle: 'Precisão (recall)',
        recallLines: ['~95–99% dos vizinhos certos'],
      },
    },
    en: {
      terms: t,
      comparisons: 'comparisons: ',
      scene1: {
        like: `WHERE name LIKE '%shoes%'`,
        notFound: `doesn't match ${t.neighbor}`,
        question: 'What if the database searched by meaning?',
      },
      scene2: {
        title: 'Every piece of data becomes an embedding.',
        sub: 'A point in a space of thousands of dimensions.',
        closing: 'Nearby vectors = similar meanings.',
      },
      scene3: {
        title: 'No index? Search = compare with all.',
        complexity: 'O(N) — latency grows with the dataset',
      },
      scene4: {
        title: 'A vector DB indexes as a graph (HNSW).',
        complexity: 'O(log N) — near-constant latency',
      },
      scene5: { title: "Performance isn't magic. It's index + trade-off." },
      scene6: {
        question: 'Run this on Postgres or a dedicated database?',
        cta: 'Comment below 👇',
      },
      cards: {
        speedTitle: 'Speed',
        speedLines: [
          'Approximate search (ANN)',
          'milliseconds, even with billions of vectors',
        ],
        recallTitle: 'Precision (recall)',
        recallLines: ['~95–99% of the right neighbors'],
      },
    },
    es: {
      terms: t,
      comparisons: 'comparaciones: ',
      scene1: {
        like: `WHERE nombre LIKE '%tenis%'`,
        notFound: `no encuentra ${t.neighbor}`,
        question: '¿Y si la base buscara por significado?',
      },
      scene2: {
        title: 'Todo dato se vuelve un embedding.',
        sub: 'Un punto en un espacio de miles de dimensiones.',
        closing: 'Vectores cercanos = significados parecidos.',
      },
      scene3: {
        title: 'Sin índice, buscar = comparar con todos.',
        complexity: 'O(N) — la latencia crece con la base',
      },
      scene4: {
        title: 'Un vector DB indexa en grafo (HNSW).',
        complexity: 'O(log N) — latencia casi constante',
      },
      scene5: { title: 'El rendimiento no es magia. Es índice + trade-off.' },
      scene6: {
        question: '¿Lo correrías en Postgres o en una base dedicada?',
        cta: 'Comenta abajo 👇',
      },
      cards: {
        speedTitle: 'Velocidad',
        speedLines: [
          'Búsqueda aproximada (ANN)',
          'milisegundos, incluso con miles de millones de vectores',
        ],
        recallTitle: 'Precisión (recall)',
        recallLines: ['~95–99% de los vecinos correctos'],
      },
    },
  };
  return dict[locale];
};

export const { dictionaries, useStrings } = defineStrings<VectorDbStrings>({
  pt: build('pt', TERMS.pt),
  en: build('en', TERMS.en),
  es: build('es', TERMS.es),
});
