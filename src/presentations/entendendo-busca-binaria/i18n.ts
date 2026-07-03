import { defineStrings, type Locale } from '../../lib';

/**
 * Strings traduzíveis do Short Cap 1 (Busca Binária + Big O).
 * Termos técnicos NÃO entram aqui: `O(n)`, `O(log n)`, `n` — não traduzem.
 * Números (1 bilhão, 30) são formatados por `Intl` nas cenas, não aqui.
 *
 * Diretriz de tradução: manter ≤ comprimento do PT (timing travado na trilha;
 * texto mais longo encolhe via <FitText>/`fitWidth`, não ganha tempo).
 */
export interface BuscaBinariaStrings {
  /** O alvo que o `root` procura — atravessa as cenas (ator/dado único). */
  target: string;
  hook: {
    title: string; // dor concreta no frame 0
    linear: string; // rótulo do contador linear (vermelho)
    question: string;
  };
  binary: {
    title: string; // a virada — "está ordenada"
    sub: string; // o mecanismo em uma linha
    steps: string; // rótulo "passos: "
    remaining: string; // rótulo "faltam: "
  };
  payoff: {
    title: string;
    note: string; // "1 bilhão cabe em 30 cortes"
    stepsAxis: string; // rótulo do eixo Y do gráfico
  };
  cta: { question: string; cta: string };
  /** Carrossel-PDF irmão (LinkedIn) — ângulo de ENGENHARIA, salvável. */
  carousel: {
    s1: { hook: string; sub: string };
    s2: { thesis: string; sub: string };
    s3: { title: string; step: string };
    s4: { title: string; sub: string };
    s5: { title: string; sub: string };
    s6: { title: string; g1: string; g2: string; g3: string };
    s7: { payoff: string; question: string };
  };
}

const build = (locale: Locale): BuscaBinariaStrings => {
  const dict: Record<Locale, BuscaBinariaStrings> = {
    pt: {
      target: 'MAYA',
      hook: {
        title: 'Achar UM nome em 1 bilhão.',
        linear: 'um por um →',
        question: 'Conferir de um em um? Leva uma vida.',
      },
      binary: {
        title: 'Mas a lista está ORDENADA.',
        sub: 'Olhe o meio. Jogue metade fora. Repita.',
        steps: 'passos: ',
        remaining: 'faltam: ',
      },
      payoff: {
        title: 'Cada passo corta a busca pela metade.',
        note: '1 bilhão cabe em 30 cortes.',
        stepsAxis: 'passos',
      },
      cta: {
        question: 'Busca binária ou força bruta?',
        cta: 'Comenta aí',
      },
      carousel: {
        s1: {
          hook: 'Achar UM nome em 1 bilhão.',
          sub: 'Conferir um por um? Leva uma vida.',
        },
        s2: {
          thesis: 'Mas a lista está ORDENADA.',
          sub: 'Então você não precisa olhar tudo.',
        },
        s3: {
          title: 'Olhe o meio. Descarte metade. Repita.',
          step: 'alvo > meio → sobe o "lo"; alvo < meio → desce o "hi".',
        },
        s4: {
          title: 'O alvo mora sempre entre lo e hi.',
          sub: 'A janela só encolhe — e nunca perde o alvo. Por isso termina.',
        },
        s5: {
          title: 'Cada passo dobra o alcance.',
          sub: '2³⁰ > 1 bilhão → 30 passos. Isso é O(log n).',
        },
        s6: {
          title: 'O que trava na prática',
          g1: 'mid = lo + (hi−lo)/2 — evita overflow de (lo+hi).',
          g2: 'Só funciona ORDENADO. O sort custa O(n log n) — amortiza se você busca muitas vezes.',
          g3: 'Bordas: lo <= hi e < vs <= causam loop infinito / off-by-one.',
        },
        s7: {
          payoff: '1 bilhão → 30 passos.',
          question: 'Busca binária ou índice/hash?',
        },
      },
    },
    en: {
      target: 'MAYA',
      hook: {
        title: 'Find ONE name in a billion.',
        linear: 'one by one →',
        question: 'Check them one by one? Takes a lifetime.',
      },
      binary: {
        title: 'But the list is SORTED.',
        sub: 'Look at the middle. Drop half. Repeat.',
        steps: 'steps: ',
        remaining: 'left: ',
      },
      payoff: {
        title: 'Each step halves the search.',
        note: 'A billion fits in 30 cuts.',
        stepsAxis: 'steps',
      },
      cta: {
        question: 'Binary search or brute force?',
        cta: 'Comment below',
      },
      carousel: {
        s1: {
          hook: 'Find ONE name in a billion.',
          sub: 'Check them one by one? Takes a lifetime.',
        },
        s2: {
          thesis: 'But the list is SORTED.',
          sub: 'So you don’t have to look at everything.',
        },
        s3: {
          title: 'Check the middle. Drop half. Repeat.',
          step: 'target > mid → raise "lo"; target < mid → lower "hi".',
        },
        s4: {
          title: 'The target always lives between lo and hi.',
          sub: 'The window only shrinks — and never loses the target. That’s why it ends.',
        },
        s5: {
          title: 'Each step doubles the reach.',
          sub: '2³⁰ > a billion → 30 steps. That’s O(log n).',
        },
        s6: {
          title: 'What bites in practice',
          g1: 'mid = lo + (hi−lo)/2 — avoids (lo+hi) overflow.',
          g2: 'Only works SORTED. Sorting costs O(n log n) — amortized over many searches.',
          g3: 'Edges: lo <= hi and < vs <= cause infinite loops / off-by-one.',
        },
        s7: {
          payoff: 'A billion → 30 steps.',
          question: 'Binary search or an index/hash?',
        },
      },
    },
    es: {
      target: 'MAYA',
      hook: {
        title: 'Hallar UN nombre en mil millones.',
        linear: 'uno por uno →',
        question: '¿Revisar uno por uno? Toma una vida.',
      },
      binary: {
        title: 'Pero la lista está ORDENADA.',
        sub: 'Mira el medio. Tira la mitad. Repite.',
        steps: 'pasos: ',
        remaining: 'faltan: ',
      },
      payoff: {
        title: 'Cada paso parte la búsqueda a la mitad.',
        note: 'Mil millones caben en 30 cortes.',
        stepsAxis: 'pasos',
      },
      cta: {
        question: '¿Búsqueda binaria o fuerza bruta?',
        cta: 'Comenta abajo',
      },
      carousel: {
        s1: {
          hook: 'Hallar UN nombre en mil millones.',
          sub: '¿Revisar uno por uno? Toma una vida.',
        },
        s2: {
          thesis: 'Pero la lista está ORDENADA.',
          sub: 'Así no tienes que mirar todo.',
        },
        s3: {
          title: 'Mira el medio. Descarta la mitad. Repite.',
          step: 'objetivo > medio → sube "lo"; objetivo < medio → baja "hi".',
        },
        s4: {
          title: 'El objetivo siempre vive entre lo y hi.',
          sub: 'La ventana solo se encoge — y nunca pierde el objetivo. Por eso termina.',
        },
        s5: {
          title: 'Cada paso duplica el alcance.',
          sub: '2³⁰ > mil millones → 30 pasos. Eso es O(log n).',
        },
        s6: {
          title: 'Lo que falla en la práctica',
          g1: 'mid = lo + (hi−lo)/2 — evita overflow de (lo+hi).',
          g2: 'Solo funciona ORDENADO. Ordenar cuesta O(n log n) — se amortiza en muchas búsquedas.',
          g3: 'Bordes: lo <= hi y < vs <= causan bucles infinitos / off-by-one.',
        },
        s7: {
          payoff: 'Mil millones → 30 pasos.',
          question: '¿Búsqueda binaria o un índice/hash?',
        },
      },
    },
  };
  return dict[locale];
};

export const { dictionaries, useStrings } = defineStrings<BuscaBinariaStrings>({
  pt: build('pt'),
  en: build('en'),
  es: build('es'),
});
