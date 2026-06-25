import { defineStrings, type Locale } from '../../lib';

/**
 * Dicionário do conceito "página de 8 KB" — COMPARTILHADO entre o carrossel-PDF
 * do Dia 1 e o Reel D2 (`StoragePageVideo`). Um conceito → várias peças, sem
 * fork de strings (ver docs/carrosseis/dia-01-pagina-8kb.md, seção 5).
 *
 * Cada `sN` é um beat que aparece tanto como slide estático quanto como cena
 * animada. PT é a fonte canônica; EN/ES são traduções idiomáticas.
 *
 * Termos técnicos crus NÃO entram aqui (renderizados em mono via CodeBadge,
 * idênticos nas três línguas): `ctid`, `offset`, `heap`, `page header`,
 * `item pointer`, `VACUUM`, `autovacuum`, `fillfactor`, `UPDATE`, `8 KB`,
 * `8192 bytes`. A única parte híbrida é a fórmula `ctid = (página, offset)`,
 * onde só a palavra corrente "página/page/página" acompanha o idioma (s5.formula).
 *
 * Diretriz de tradução: manter ≤ comprimento do PT — headlines/badges encolhem
 * via <FitText>/`CaptionText fitWidth` para caber no mesmo espaço.
 */
export interface StoragePageStrings {
  s1: { headline: string; sub: string; strike: string };
  s2: { headline: string; sub: string; badge: string };
  s3: {
    headline: string;
    sub: string;
    label: { header: string; pointers: string; free: string; tuples: string };
    badge: string;
  };
  s4: { headline: string; sub: string; badge: string };
  s5: { headline: string; sub: string; formula: string };
  s6: { headline: string; sub: string; badge: string; indexLabel: string };
  s7: { headline: string; sub: string; next: string };
  /** CTA curto de dois lados (Reel) + legenda longa do post (carrossel). */
  cta: { question: string; cta: string; body: string };
  hashtags: string;
}

const dictionaries: Record<Locale, StoragePageStrings> = {
  pt: {
    s1: {
      headline: 'Seu dado não mora numa linha.',
      sub: 'Mora numa página de 8 KB.',
      strike: 'linha',
    },
    s2: {
      headline: 'O banco nunca lê uma linha.',
      sub: 'Ele lê o bloco inteiro. Sempre 8 KB de cada vez.',
      badge: '1 página = 1 unidade de I/O',
    },
    s3: {
      headline: 'Por dentro da página.',
      sub: 'Header, ponteiros e tuplas dividem os 8 KB.',
      label: {
        header: 'cabeçalho da página',
        pointers: 'ponteiros de item',
        free: 'espaço livre',
        tuples: 'tuplas',
      },
      badge: 'ponteiros descem ↓ · tuplas sobem ↑ · livre no meio',
    },
    s4: {
      headline: 'Suas linhas viram tuplas aqui.',
      sub: 'Várias tuplas convivem na mesma página de 8 KB.',
      badge: 'heap = pilha de páginas · tupla = sua linha gravada',
    },
    s5: {
      headline: 'Cada tupla tem um endereço.',
      sub: 'Número da página + posição no array.',
      formula: 'ctid = (página, offset)',
    },
    s6: {
      headline: 'Por isso o índice é tão rápido.',
      sub: 'Ele guarda só (página, item) — não a linha inteira.',
      badge: 'índice → (página, item) → 1 página lida, não a tabela toda',
      indexLabel: 'índice',
    },
    s7: {
      headline: 'Agora você sabe onde o dado mora.',
      sub: 'Semana que vem: como o banco acha esse dado tão rápido.',
      next: 'próximo andar',
    },
    cta: {
      question: 'Você confia no autovacuum ou ajusta o fillfactor na mão?',
      cta: 'Comenta aí 👇',
      body:
        'Você já tinha aberto a "caixa" da sua tabela — ou pensava em linhas e ' +
        'colunas como numa planilha? E na hora de otimizar: você confia no ' +
        'autovacuum pra arrumar as páginas, ou prefere VACUUM/fillfactor na mão ' +
        'quando a tabela sofre muito UPDATE? Comenta aí 👇 — semana que vem a ' +
        'gente sobe um andar: como o banco ACHA essa tupla sem varrer as 8 KB ' +
        'uma a uma.',
    },
    hashtags: '#bancodedados #postgresql #engenhariadesoftware #backend #sql',
  },

  en: {
    s1: {
      headline: "Your data doesn't live in a row.",
      sub: 'It lives inside an 8 KB page.',
      strike: 'row',
    },
    s2: {
      headline: 'The database never reads a single row.',
      sub: 'It reads the whole block. Always 8 KB at a time.',
      badge: '1 page = 1 unit of I/O',
    },
    s3: {
      headline: 'Inside the page.',
      sub: 'Header, pointers and tuples split the 8 KB.',
      label: {
        header: 'page header',
        pointers: 'item pointers',
        free: 'free space',
        tuples: 'tuples',
      },
      badge: 'pointers grow down ↓ · tuples grow up ↑ · free in the middle',
    },
    s4: {
      headline: 'Your rows become tuples here.',
      sub: 'Many tuples share the same 8 KB page.',
      badge: 'heap = stack of pages · tuple = your stored row',
    },
    s5: {
      headline: 'Every tuple has an address.',
      sub: 'Page number + slot in the array.',
      formula: 'ctid = (page, offset)',
    },
    s6: {
      headline: "That's why the index is so fast.",
      sub: 'It stores only (page, item) — not the whole row.',
      badge: 'index → (page, item) → 1 page read, not the whole table',
      indexLabel: 'index',
    },
    s7: {
      headline: 'Now you know where your data lives.',
      sub: 'Next week: how the database finds that data so fast.',
      next: 'next floor',
    },
    cta: {
      question: 'Trust autovacuum, or tune fillfactor by hand?',
      cta: 'Comment below 👇',
      body:
        'Had you already opened the "box" of your table — or did you picture ' +
        "rows and columns like a spreadsheet? And when it's time to tune: do " +
        'you trust autovacuum to keep the pages tidy, or do you reach for ' +
        'VACUUM/fillfactor by hand when the table takes a lot of UPDATEs? Drop ' +
        'a comment 👇 — next week we go up a floor: how the database FINDS that ' +
        'tuple without scanning the 8 KB one by one.',
    },
    hashtags: '#database #postgresql #softwareengineering #backend #sql',
  },

  es: {
    s1: {
      headline: 'Tu dato no vive en una fila.',
      sub: 'Vive dentro de una página de 8 KB.',
      strike: 'fila',
    },
    s2: {
      headline: 'La base de datos nunca lee una sola fila.',
      sub: 'Lee el bloque entero. Siempre 8 KB cada vez.',
      badge: '1 página = 1 unidad de I/O',
    },
    s3: {
      headline: 'Por dentro de la página.',
      sub: 'Header, punteros y tuplas reparten los 8 KB.',
      label: {
        header: 'encabezado de la página',
        pointers: 'punteros de ítem',
        free: 'espacio libre',
        tuples: 'tuplas',
      },
      badge: 'los punteros bajan ↓ · las tuplas suben ↑ · libre en medio',
    },
    s4: {
      headline: 'Tus filas se vuelven tuplas aquí.',
      sub: 'Varias tuplas conviven en la misma página de 8 KB.',
      badge: 'heap = pila de páginas · tupla = tu fila guardada',
    },
    s5: {
      headline: 'Cada tupla tiene una dirección.',
      sub: 'Número de página + posición en el array.',
      formula: 'ctid = (página, offset)',
    },
    s6: {
      headline: 'Por eso el índice es tan rápido.',
      sub: 'Solo guarda (página, item) — no la fila entera.',
      badge: 'índice → (página, item) → 1 página leída, no toda la tabla',
      indexLabel: 'índice',
    },
    s7: {
      headline: 'Ahora sabes dónde vive tu dato.',
      sub: 'La semana que viene: cómo la base encuentra ese dato tan rápido.',
      next: 'siguiente piso',
    },
    cta: {
      question: '¿Confías en autovacuum o ajustas el fillfactor a mano?',
      cta: 'Comenta abajo 👇',
      body:
        '¿Ya habías abierto la "caja" de tu tabla — o pensabas en filas y ' +
        'columnas como en una hoja de cálculo? Y a la hora de optimizar: ' +
        '¿confías en autovacuum para ordenar las páginas, o prefieres ' +
        'VACUUM/fillfactor a mano cuando la tabla sufre muchos UPDATE? ' +
        'Comenta 👇 — la semana que viene subimos un piso: cómo la base ' +
        'ENCUENTRA esa tupla sin recorrer los 8 KB uno por uno.',
    },
    hashtags: '#basededatos #postgresql #ingenieriadesoftware #backend #sql',
  },
};

export const { dictionaries: strings, useStrings } =
  defineStrings<StoragePageStrings>(dictionaries);

export { dictionaries };
