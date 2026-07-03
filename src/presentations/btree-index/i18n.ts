import { defineStrings, type Locale } from '../../lib';

/**
 * Dicionário do conceito "B-Tree / O(log n)" — Dia 9 da série "banco por
 * dentro" (Semana 2, "como o dado é achado"). Reel D9; COMPARTILHADO com o
 * carrossel-PDF irmão D11 (par:carrossel-irmao), que reusa os stills destas
 * cenas — sem fork de strings.
 *
 * Termos crus fora do dicionário (mono via CodeBadge): `B-Tree`, `O(n)`,
 * `O(log n)`, `ctid`, `id = 42`. Único número por Intl: 1.000.000
 * (scene1.scanLabel counter + scene3.payoff). O `3` é literal de contraste.
 * (`INSERT` saiu do vocabulário — a cena de trade-off foi removida na v2.)
 *
 * v2 (cortado, 2026-07-03): scene1 é a FUSÃO de hook+reframe; scene2 = descida
 * (era scene3); scene3 = payoff SEM `complexity` (era scene4); scene4 = CTA (era
 * scene6). A antiga scene5 (trade-off do INSERT) foi removida por inteiro.
 *
 * Diretriz de tradução: manter ≤ comprimento do PT — headlines/badges encolhem
 * via `CaptionText fitWidth`/`<FitText>` para caber no mesmo espaço/tempo.
 */
export interface BTreeStrings {
  /** Termo-protagonista (o ator: a chave buscada) reusado nas frases. */
  terms: { search: string };
  /** Prefixo do HUD de scan (o número sobe por Intl, não aqui). */
  scanLabel: string;
  /** Cena 1 FUNDIDA: dor (headline+question) → reframe (reframe+badge). */
  scene1: {
    headline: string;
    question: string;
    reframe: string;
    badge: string;
  };
  scene2: {
    headline: string;
    badge: string;
    node: { root: string; internal: string; leaf: string };
  };
  scene3: { headline: string; payoff: string };
  scene4: { question: string; cta: string; next: string };
}

const TERMS: Record<Locale, BTreeStrings['terms']> = {
  pt: { search: 'sua busca' },
  en: { search: 'your search' },
  es: { search: 'tu búsqueda' },
};

const build = (locale: Locale): BTreeStrings => {
  const t = TERMS[locale];
  const dict: Record<Locale, BTreeStrings> = {
    pt: {
      terms: t,
      scanLabel: 'conferidas: ', // + 1.000.000 [Intl]
      scene1: {
        headline: 'Achar 1 linha em 1 milhão.',
        question: 'E se desse pra achar quase sem olhar?',
        reframe: 'Mas o índice já está ordenado.',
        badge: 'B-Tree: comece pela raiz.',
      },
      scene2: {
        headline: 'A cada nível, um galho só.',
        badge: 'o espaço de busca despenca a cada salto',
        node: { root: 'raiz', internal: 'nós internos', leaf: 'folha' },
      },
      scene3: {
        headline: 'Achou. Em 3 saltos.',
        payoff: '1.000.000 → 3', // 1.000.000 [Intl]
      },
      scene4: {
        question: 'Índice por precaução, ou só quando a query dói?',
        cta: 'Comenta aí',
        next: 'A seguir: quando o B-Tree NÃO basta.',
      },
    },
    en: {
      terms: t,
      scanLabel: 'checked: ', // + 1,000,000 [Intl]
      scene1: {
        headline: 'Find 1 row in a million.',
        question: 'What if it barely looked at all?',
        reframe: 'But the index is already sorted.',
        badge: 'B-Tree: start at the root.',
      },
      scene2: {
        headline: 'One branch per level.',
        badge: 'the search space collapses each hop',
        node: { root: 'root', internal: 'inner nodes', leaf: 'leaf' },
      },
      scene3: {
        headline: 'Found it. In 3 hops.',
        payoff: '1,000,000 → 3', // 1,000,000 [Intl]
      },
      scene4: {
        question: 'Index ahead of time, or only when the query hurts?',
        cta: 'Comment below',
        next: "Next: when a B-Tree isn't enough.",
      },
    },
    es: {
      terms: t,
      scanLabel: 'revisadas: ', // + 1.000.000 [Intl]
      scene1: {
        headline: 'Hallar 1 fila en un millón.',
        question: '¿Y si casi no mirara nada?',
        reframe: 'Pero el índice ya está ordenado.',
        badge: 'B-Tree: empieza por la raíz.',
      },
      scene2: {
        headline: 'Una rama por nivel.',
        badge: 'el espacio de búsqueda se desploma por salto',
        node: { root: 'raíz', internal: 'nodos internos', leaf: 'hoja' },
      },
      scene3: {
        headline: 'Encontrado. En 3 saltos.',
        payoff: '1.000.000 → 3', // 1.000.000 [Intl]
      },
      scene4: {
        question: '¿Índice por si acaso, o solo cuando la query duele?',
        cta: 'Comenta abajo',
        next: 'A seguir: cuándo el B-Tree no basta.',
      },
    },
  };
  return dict[locale];
};

export const { dictionaries: strings, useStrings } =
  defineStrings<BTreeStrings>({
    pt: build('pt'),
    en: build('en'),
    es: build('es'),
  });
