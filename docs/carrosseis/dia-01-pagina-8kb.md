# Carrossel-PDF LinkedIn — Dia 1

## "Seu dado não mora numa 'linha' — mora numa página de 8 KB"

**Semana 1 — Onde o dado mora · Porta de entrada do mês.**
Plataforma: LinkedIn · Formato: Carrossel-PDF · 7 slides.
**Multi-idioma (pt/en/es)** desde o início — um único template/layout gera o PDF
nas três línguas via `defineStrings`/`LocaleProvider`, sem mexer no design nem na
posição/escala da página de 8 KB (regra obrigatória nº 1, ver `CLAUDE.md`). O
dicionário de strings é o mesmo do conceito "página" reusado pelo Reel D2/`StoragePageVideo`.
Pareamento: aprofunda o conceito de página/heap; o Reel D2 ("Seu SELECT não lê o
disco inteiro. Entenda a página.") explica o mesmo conceito no IG.

---

## 1. Ator / protagonista visual e arco

**O ator é UMA página de 8 KB** — o mesmo bloco retangular atravessa o carrossel
inteiro, sempre na mesma posição/escala, mudando só o que está dentro dele:

1. nasce **vazio** (o anzol: "não é uma linha"),
2. ganha **estrutura** (header + array de ponteiros no topo, tuplas crescendo de
   baixo pra cima, espaço livre no meio),
3. **enche de tuplas** (o banco leu o bloco inteiro, não a linha),
4. recebe o **ponteiro `ctid = (página, offset)`** que acha a tupla exata,
5. e por fim é **endereçado por um índice** que aponta para `(página, item)`.

Como nos vídeos, o leitor segue um único objeto se transformando — não slides
soltos. O arco é hook invertido (quebra de modelo mental) → estrutura → leitura →
endereço → índice → CTA, sempre apontando para o "andar" da semana que vem
(como o banco **acha** esse dado rápido).

**Identidade visual (dark/mono, alinhada aos vídeos):**

| Token | Hex | Uso no carrossel |
|-------|-----|------------------|
| `bg` | `#111318` | fundo de todos os slides |
| `card` | `#1b1f2a` | o bloco da página de 8 KB |
| `cardBorder` | `rgba(255,255,255,0.08)` | borda do bloco e divisórias |
| `textPrimary` | `#f5f7fa` | headlines |
| `textSecondary` | `#aab2c0` | subs / labels |
| `cyan` `#38bdf8` | acento principal — a **página** e o header |
| `amber` `#fbbf24` | os **item pointers** (array de ponteiros no topo) |
| `purple` `#a78bfa` | as **tuplas** (dados crescendo de baixo) |
| `green` `#34d399` | o **acerto** — tupla encontrada / payoff |

Tipografia mono para `ctid`, `(página, offset)`, `8 KB`, `8192 bytes` — coerente
com os `CodeBadge`/`CodeBlock` dos vídeos.

---

## 2. Roteiro slide a slide (7 slides)

### Slide 1 — Hook invertido (o anzol)

- **Headline:** "Seu dado **não** mora numa linha."
- **Sub:** (linha curta, abaixo) "Mora numa página de 8 KB."
- **Visual:** modelo mental antigo **riscado** — uma "linha" de tabela estilo
  planilha com um `~~tachado~~` em `red #f87171`; ao lado, o **bloco vazio de
  8 KB** (card `#1b1f2a`, borda ciano) surgindo. Rótulo mono `8 KB` no canto.
- **Acento:** `cyan #38bdf8` (página) + `red #f87171` (a quebra de modelo).
- **Dado-chave:** `8 KB` (8192 bytes) — a unidade real onde o dado vive.

### Slide 2 — A pergunta / promessa

- **Headline:** "O banco nunca lê *uma* linha."
- **Sub:** "Ele lê o bloco inteiro. Sempre 8 KB de cada vez."
- **Visual:** o mesmo bloco do slide 1, agora com uma seta de **I/O do disco →
  página** entrando inteira na memória (um único movimento, não linha a linha).
  Disco em `textSecondary`, página em ciano.
- **Acento:** `cyan #38bdf8`.
- **Dado-chave:** "1 página = 1 unidade de I/O".

### Slide 3 — Anatomia da página (a estrutura)

- **Headline:** "Por dentro da página."
- **Sub:** "Header, ponteiros e tuplas dividem os 8 KB."
- **Visual (protagonista no auge):** o bloco aberto em camadas, de cima pra baixo:
  - **page header** (faixa fina, `cyan`),
  - **array de item pointers / line pointers** crescendo **pra baixo** (`amber`),
  - **espaço livre** no meio (vazio, `textSecondary` pontilhado),
  - **tuplas** crescendo **de baixo pra cima** (`purple`).
  As duas pontas se aproximam; o espaço livre encolhe entre elas.
- **Acento:** `cyan` (header) · `amber` (ponteiros) · `purple` (tuplas).
- **Dado-chave:** "ponteiros descem ↓ · tuplas sobem ↑ · livre no meio".

### Slide 4 — A página enche (o dado mora aqui)

- **Headline:** "Suas linhas viram **tuplas** aqui."
- **Sub:** "Várias tuplas convivem na mesma página de 8 KB."
- **Visual:** o bloco do slide 3 **preenchido** — 4–6 tuplas roxas empilhadas de
  baixo pra cima, cada uma com seu item pointer âmbar correspondente no topo. O
  espaço livre quase fechou. Esse é o **heap**: a pilha de páginas da tabela.
- **Acento:** `purple #a78bfa` (tuplas) + `amber #fbbf24` (ponteiros).
- **Dado-chave:** "heap = pilha de páginas · tupla = sua linha gravada".

### Slide 5 — O endereço da tupla (`ctid`)

- **Headline:** "Cada tupla tem um **endereço**."
- **Sub:** "`ctid = (página, offset)` — número da página + posição no array."
- **Visual:** zoom no bloco: um **item pointer âmbar** apontando para uma tupla
  roxa específica; flutuando ao lado, badge mono `ctid (0, 3)` em `green`. Uma
  seta liga `(página, offset)` → a tupla exata.
- **Acento:** `amber` (o ponteiro) → `green #34d399` (o acerto / endereço).
- **Dado-chave:** `ctid = (página, offset)`.

### Slide 6 — Por que isso importa (o índice)

- **Headline:** "Por isso o índice é tão rápido."
- **Sub:** "Ele guarda só `(página, item)` — não a linha inteira."
- **Visual:** à esquerda, um pequeno nó de **índice** (`cyan`) com a entrada mono
  `→ (página 0, item 3)`; uma seta atravessa para a **mesma página** dos slides
  anteriores e ilumina em `green` a tupla certa. Fecha o loop do protagonista:
  índice aponta para página+item, não varre o heap.
- **Acento:** `cyan` (índice) → `green` (tupla achada).
- **Dado-chave:** "índice → `(página, item)` → 1 página lida, não a tabela toda".

### Slide 7 — CTA + fio condutor da série

- **Headline:** "Agora você sabe **onde** o dado mora."
- **Sub:** "Semana que vem: como o banco **acha** esse dado tão rápido."
- **Visual:** o bloco de 8 KB completo (header ciano + ponteiros âmbar + tuplas
  roxas + tupla verde achada) em miniatura, com uma **seta apontando pra cima**
  ("próximo andar"). Embaixo, o CTA em `textPrimary`. Marca/handle discreto no
  rodapé, estilo carimbo (`StampMark` dos vídeos).
- **Acento:** `green #34d399` (resolução) + `cyan` (próximo andar).
- **Dado-chave:** o fechamento da série — sobe do "onde mora" para o "como acha".

---

## 3. CTA final + hashtags

**Texto do CTA (slide 7 / legenda do post):**

> Você já tinha aberto a "caixa" da sua tabela — ou pensava em linhas e colunas
> como numa planilha?
>
> E na hora de otimizar: você confia no **autovacuum** pra arrumar as páginas, ou
> prefere **VACUUM/`fillfactor` na mão** quando a tabela sofre muito UPDATE?
>
> Comenta aí 👇 — semana que vem a gente sobe um andar: **como o banco ACHA essa
> tupla sem varrer as 8 KB uma a uma.**

(Dois lados defensáveis: "deixa o autovacuum cuidar" × "ajusto fillfactor/VACUUM
manualmente" — debate real de quem opera Postgres, não "concordo".)

**Hashtags LinkedIn (3–5):**
`#bancodedados` · `#postgresql` · `#engenhariadesoftware` · `#backend` · `#sql`

---

## 4. Nota de produção — sinergia com `StoragePageVideo` (D2)

Este roteiro foi desenhado para **antecipar e alimentar** a composição inédita
`StoragePageVideo` sugerida no plano (Reel D2/D5: página de 8 KB, heap, tuplas,
ponteiro de linha, WAL). Recomendações para manter a sinergia "um conceito →
3–4 peças":

- **Reaproveitamento direto de visual:** o protagonista deste carrossel (o bloco
  de 8 KB com header/ponteiros/tuplas/espaço livre) já é o **storyboard** do
  ator do vídeo. Os slides 3→4 (estrutura → preenchimento) e 5→6 (ctid → índice)
  são literalmente os *beats* estáticos que a cena Remotion deve animar:
  ponteiros descendo, tuplas subindo, espaço livre encolhendo, seta do índice
  iluminando a tupla em verde.
- **Tokens compartilhados:** usar exatamente a paleta de `src/lib/theme/palette.ts`
  (`bg #111318`, `card #1b1f2a`, `cyan/amber/purple/green`) garante que, quando o
  `StoragePageVideo` existir, dá pra **exportar os stills** dele com
  `remotion still` e regenerar este carrossel em IG (Carrossel D4 da semana) sem
  retrabalho de cor — o PDF e o Reel ficam visualmente idênticos.
- **Componentes a candidatar para o kit:** o bloco de página pede um primitivo
  novo tipo `<StoragePage header items tuples freeSpace>` em `src/lib/` (análogo
  ao `<Chromosome>`/`<Population>` do kit genético), reutilizável por D2/D4/D5.
  O `CodeBadge` mono já cobre `ctid (0, 3)` e `8 KB`; o `StampMark` cobre o
  rodapé do slide 7.
- **Fio condutor:** o slide 7 ("como o banco ACHA") faz o gancho para a Semana 2
  (B-Tree / `BTreeIndexVideo`, D8/D9), preservando a escada de andares do plano.

---

## 5. i18n — strings traduzíveis (pt/en/es)

Mesmo padrão dos vídeos: **só o texto na tela muda** — layout, posição/escala da
página de 8 KB e a paleta são idênticos nas três línguas. Chaves semânticas
estáveis por slide (`s<N>.<slot>`), prontas para virar o `defineStrings({ pt, en,
es })` do kit `src/lib/i18n/`. PT é a fonte canônica (`DEFAULT_LOCALE`); EN e ES
são traduções idiomáticas (não literais), no mesmo tom dev/curioso.

### 5.1 Dicionário completo (objeto pronto pra `defineStrings`)

```ts
// src/presentations/storage-page/i18n.ts (compartilhado carrossel + Reel D2)
import { defineStrings } from '../../lib/i18n';

const dictionaries = {
  pt: {
    // Slide 1 — hook invertido
    's1.headline': 'Seu dado não mora numa linha.',
    's1.sub': 'Mora numa página de 8 KB.',
    's1.strike': 'linha', // o termo riscado em vermelho

    // Slide 2 — a promessa
    's2.headline': 'O banco nunca lê uma linha.',
    's2.sub': 'Ele lê o bloco inteiro. Sempre 8 KB de cada vez.',
    's2.badge': '1 página = 1 unidade de I/O',

    // Slide 3 — anatomia
    's3.headline': 'Por dentro da página.',
    's3.sub': 'Header, ponteiros e tuplas dividem os 8 KB.',
    's3.label.header': 'cabeçalho da página',
    's3.label.pointers': 'ponteiros de item',
    's3.label.free': 'espaço livre',
    's3.label.tuples': 'tuplas',
    's3.badge': 'ponteiros descem ↓ · tuplas sobem ↑ · livre no meio',

    // Slide 4 — a página enche
    's4.headline': 'Suas linhas viram tuplas aqui.',
    's4.sub': 'Várias tuplas convivem na mesma página de 8 KB.',
    's4.badge': 'heap = pilha de páginas · tupla = sua linha gravada',

    // Slide 5 — o endereço (ctid)
    's5.headline': 'Cada tupla tem um endereço.',
    's5.sub': 'Número da página + posição no array.',
    's5.formula': 'ctid = (página, offset)', // jargão: ver 5.2

    // Slide 6 — por que importa (índice)
    's6.headline': 'Por isso o índice é tão rápido.',
    's6.sub': 'Ele guarda só (página, item) — não a linha inteira.',
    's6.badge': 'índice → (página, item) → 1 página lida, não a tabela toda',

    // Slide 7 — CTA + fio condutor
    's7.headline': 'Agora você sabe onde o dado mora.',
    's7.sub': 'Semana que vem: como o banco acha esse dado tão rápido.',
    's7.next': 'próximo andar',

    // CTA longo (legenda do post) + hashtags
    'cta.body':
      'Você já tinha aberto a "caixa" da sua tabela — ou pensava em linhas e ' +
      'colunas como numa planilha? E na hora de otimizar: você confia no ' +
      'autovacuum pra arrumar as páginas, ou prefere VACUUM/fillfactor na mão ' +
      'quando a tabela sofre muito UPDATE? Comenta aí 👇 — semana que vem a ' +
      'gente sobe um andar: como o banco ACHA essa tupla sem varrer as 8 KB ' +
      'uma a uma.',
    hashtags: '#bancodedados #postgresql #engenhariadesoftware #backend #sql',
  },

  en: {
    's1.headline': 'Your data doesn\'t live in a row.',
    's1.sub': 'It lives inside an 8 KB page.',
    's1.strike': 'row',

    's2.headline': 'The database never reads a single row.',
    's2.sub': 'It reads the whole block. Always 8 KB at a time.',
    's2.badge': '1 page = 1 unit of I/O',

    's3.headline': 'Inside the page.',
    's3.sub': 'Header, pointers and tuples split the 8 KB.',
    's3.label.header': 'page header',
    's3.label.pointers': 'item pointers',
    's3.label.free': 'free space',
    's3.label.tuples': 'tuples',
    's3.badge': 'pointers grow down ↓ · tuples grow up ↑ · free in the middle',

    's4.headline': 'Your rows become tuples here.',
    's4.sub': 'Many tuples share the same 8 KB page.',
    's4.badge': 'heap = stack of pages · tuple = your stored row',

    's5.headline': 'Every tuple has an address.',
    's5.sub': 'Page number + slot in the array.',
    's5.formula': 'ctid = (page, offset)',

    's6.headline': 'That\'s why the index is so fast.',
    's6.sub': 'It stores only (page, item) — not the whole row.',
    's6.badge': 'index → (page, item) → 1 page read, not the whole table',

    's7.headline': 'Now you know where your data lives.',
    's7.sub': 'Next week: how the database finds that data so fast.',
    's7.next': 'next floor',

    'cta.body':
      'Had you already opened the "box" of your table — or did you picture ' +
      'rows and columns like a spreadsheet? And when it\'s time to tune: do ' +
      'you trust autovacuum to keep the pages tidy, or do you reach for ' +
      'VACUUM/fillfactor by hand when the table takes a lot of UPDATEs? Drop ' +
      'a comment 👇 — next week we go up a floor: how the database FINDS that ' +
      'tuple without scanning the 8 KB one by one.',
    hashtags: '#database #postgresql #softwareengineering #backend #sql',
  },

  es: {
    's1.headline': 'Tu dato no vive en una fila.',
    's1.sub': 'Vive dentro de una página de 8 KB.',
    's1.strike': 'fila',

    's2.headline': 'La base de datos nunca lee una sola fila.',
    's2.sub': 'Lee el bloque entero. Siempre 8 KB cada vez.',
    's2.badge': '1 página = 1 unidad de I/O',

    's3.headline': 'Por dentro de la página.',
    's3.sub': 'Header, punteros y tuplas reparten los 8 KB.',
    's3.label.header': 'encabezado de la página',
    's3.label.pointers': 'punteros de ítem',
    's3.label.free': 'espacio libre',
    's3.label.tuples': 'tuplas',
    's3.badge': 'los punteros bajan ↓ · las tuplas suben ↑ · libre en medio',

    's4.headline': 'Tus filas se vuelven tuplas aquí.',
    's4.sub': 'Varias tuplas conviven en la misma página de 8 KB.',
    's4.badge': 'heap = pila de páginas · tupla = tu fila guardada',

    's5.headline': 'Cada tupla tiene una dirección.',
    's5.sub': 'Número de página + posición en el array.',
    's5.formula': 'ctid = (página, offset)',

    's6.headline': 'Por eso el índice es tan rápido.',
    's6.sub': 'Solo guarda (página, item) — no la fila entera.',
    's6.badge': 'índice → (página, item) → 1 página leída, no toda la tabla',

    's7.headline': 'Ahora sabes dónde vive tu dato.',
    's7.sub': 'La semana que viene: cómo la base encuentra ese dato tan rápido.',
    's7.next': 'siguiente piso',

    'cta.body':
      '¿Ya habías abierto la "caja" de tu tabla — o pensabas en filas y ' +
      'columnas como en una hoja de cálculo? Y a la hora de optimizar: ' +
      '¿confías en autovacuum para ordenar las páginas, o prefieres ' +
      'VACUUM/fillfactor a mano cuando la tabla sufre muchos UPDATE? ' +
      'Comenta 👇 — la semana que viene subimos un piso: cómo la base ' +
      'ENCUENTRA esa tupla sin recorrer los 8 KB uno por uno.',
    hashtags: '#basededatos #postgresql #ingenieriadesoftware #backend #sql',
  },
} as const;

export const { dictionaries: strings, useStrings } = defineStrings(dictionaries);
```

> Observação editorial: nas headlines EN/ES a palavra corrente "page/página",
> "row/fila", "tuple/tupla" e "index/índice" **é traduzida** (texto normal). Já o
> jargão cru de identificador/comando fica fixo — ver 5.2.

### 5.2 Termos técnicos que NÃO traduzem (ficam fora do dicionário)

São renderizados sempre em **mono** (`CodeBadge`/`CodeBlock`), idênticos nas três
línguas — não entram no dicionário como string traduzível (ou entram com o mesmo
valor nas 3 chaves, como em `s5.formula`, só pro `(página/page/página, offset)`
seguir a língua na palavra "página", mantendo `ctid`/`offset` crus):

- **Identificadores/colunas de sistema:** `ctid`, `offset`, `item` (no par
  `(page, item)`).
- **Estruturas internas (jargão Postgres):** `heap`, `page header`,
  `item pointer` / `line pointer`, `tuple` quando aparece como termo cru de
  catálogo (a palavra corrente "tupla/tuple/tupla" pode traduzir nas headlines).
- **Comandos / parâmetros:** `VACUUM`, `autovacuum`, `fillfactor`, `UPDATE`.
  (Aparecem no `cta.body` — mantidos crus em qualquer idioma.)
- **Quantidades fixas:** `8 KB`, `8192 bytes` — a unidade `KB`/`bytes` e o número
  não mudam de forma; só o separador de milhar muda (ver 5.3).

A única parte "híbrida" é a fórmula `ctid = (página, offset)`: o rótulo da
posição (`página`→`page`→`página`) acompanha a língua, mas `ctid` e `offset`
permanecem crus. Por isso ela vive em `s5.formula` (traduzível na palavra
"página"), e não como literal hardcoded.

### 5.3 Largura fixa / fit-to-width e números

Como nos vídeos, headlines e badges devem **caber na mesma caixa** nas três
línguas — EN e (principalmente) ES alongam o texto. Renderizar esses slots com o
equivalente ao `CaptionText fitWidth` / `<FitText>` (encolhe a fonte para caber,
**nunca cresce**), preservando a composição do slide.

**Slots de largura crítica (usar `fitWidth`/`<FitText>` obrigatoriamente):**

| Slot | Por quê |
|------|---------|
| `s2.badge`, `s4.badge`, `s6.badge` | badges longas; ES estoura a caixa do badge |
| `s3.badge`, `s3.label.*` | rótulos dentro/ao lado da página — espaço apertado |
| `s1.headline` … `s7.headline` | headline ocupa a faixa superior fixa do slide |
| `s7.sub` | frase mais longa em ES ("la semana que viene…") |
| `cta.body` | corpo longo — caixa de altura fixa no slide 7; auto-shrink |

Headlines mais curtas (`s1.sub`, `s5.headline`) ainda passam por `<FitText>` por
segurança, mas raramente disparam o shrink.

**Números/locale:** `8192` e qualquer separador de milhar via
`INTL_LOCALE[locale]` (`8,192` em `en-US`; `8.192` em `pt-BR`/`es-ES`) —
`(8192).toLocaleString(INTL_LOCALE[locale])`. O literal `8 KB` é fixo (não
formatado). Coerente com `1.000.000` vs `1,000,000` dos vídeos.

---

## 6. Nota de produção de i18n — como o template consome `locale`

O template do carrossel (o futuro `StoragePageVideo`/still 4:5 ou o gerador de
PDF) espelha o padrão dos vídeos, para que **carrossel e Reel D2 compartilhem o
mesmo dicionário** do conceito "página":

1. **`locale` é prop** da composição (`localeSchema` + `defaultProps: { locale:
   'pt' }`), igual às composições i18n existentes (`VectorDbPerformanceVideo` de
   referência). Troca ao vivo no Studio via dropdown.
2. **`<LocaleProvider locale dictionaries={strings}>`** embrulha os 7 slides;
   cada slide faz `const t = useStrings()` e lê `t['s3.headline']` etc. — zero
   texto hardcoded em slide.
3. **Mesmo dicionário, duas peças:** `src/presentations/storage-page/i18n.ts` é
   importado tanto pelo gerador do carrossel-PDF quanto pelo `StoragePageVideo`
   (Reel D2). O conceito "página" atravessa carrossel e vídeo coerente em
   qualquer idioma, sem fork de strings.
4. **Render multi-idioma → 1 saída por idioma**, espelhando
   `scripts/render-i18n.sh`:
   - **Carrossel-PDF:** `out/<locale>/carrossel-dia-01.pdf` (um PDF por língua).
   - **Stills IG (quando exportar da cena Remotion):**
     `out/<locale>/carrossel/slide-N.png` — ou `slide-N.<locale>.png` se ficarem
     na mesma pasta. ID e saída **posicionais**, `--browser-executable`:
     ```bash
     npx remotion still src/index.ts StoragePageVideo \
       out/en/carrossel/slide-3.png \
       --frame=<frame> --props='{"locale":"en"}' \
       --browser-executable=/usr/bin/chromium-browser
     ```
   - Sem argumento de idioma, o script itera os três de `LOCALES` (`pt`, `en`,
     `es`) — mesmo layout, três saídas.
5. **Áudio agnóstico** (no Reel): o `StoragePageVideo` herda a regra dos vídeos —
   trilha + SFX por frame, sem narração, então o sync é preservado nas três
   línguas; só o texto da página muda. O carrossel-PDF não tem áudio.
