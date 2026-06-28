# Carrossel-PDF LinkedIn — Venda de ingressos da Copa (série Copa)

## "Como se constrói a venda de ingressos de alta demanda" (build sheet do dev)

**Série Copa · peça irmã do `TicketSalesVideo`.**
Plataforma: LinkedIn · Formato: Carrossel-PDF · **7 slides** · multi-idioma (pt/en/es).
Composição dirigida por prop `slide` (0–6) + `locale` (schema Zod → dropdowns no
Studio), nos moldes de `OutputVsInputCarousel` / `StoragePageCarousel` /
`DynamicPricingCarousel`.
**Dicionário compartilhado, sem fork:** reusa o `i18n.ts` do vídeo
(`src/presentations/ticket-sales/i18n.ts`); as strings novas entram lá num bloco
`carousel`. **Publicar staggered** — alguns dias depois do Reel, não no mesmo feed.

---

## Ângulo deslocado (justificativa — técnico, não de consumidor)

O **vídeo** conta a **narrativa do que acontece** com 1 pedido no fluxo de alta
demanda: o enxame esmaga o servidor (`503`) → a fila virtual na borda entrega o
token-herói → o sorteio aleatório anti-bot derruba o FIFO → o lock distribuído por
assento (`10.000 → 1`) → a reserva com TTL → o QR. É a *história* do pedido
atravessando o sistema.

O **carrossel vira a câmera para o engenheiro**: *como você CONSTRÓI esse sistema?*
Mesmo domínio (venda de ingresso da Copa, mesmo ator-token âmbar→verde), mas o eixo
deixa de ser "o que acontece com o pedido" e passa a ser **os mecanismos concretos
de engenharia** — o *build sheet* salvável:

- a **regra de ouro de arquitetura**: nunca deixar a multidão bater direto no
  banco/checkout; pôr uma **borda** entre demanda e estoque;
- a fila virtual como **token bucket / waiting room** com admissão controlada por
  taxa (e *por que* isso protege o core, não só "tem fila");
- **por que** sorteio uniforme vence o bot e o FIFO não (mecanismo de incentivo,
  não "seja esperto comprando");
- a **seção crítica** de comprar 1 assento como código:
  `acquire lock → reserva com TTL → confirma → libera` — e o que cada peça previne
  (overselling, carrinho abandonado);
- o **pipeline ponta a ponta** com **idempotência no pagamento** (retry seguro) —
  o slide que o dev salva pra consultar quando for desenhar um sistema desses.

É claramente deslocado: o vídeo é "veja o que acontece"; o carrossel é "construa".
E permanece **100% técnico/engenharia** — arquitetura, algoritmo e trade-offs —
sem pivotar para psicologia do comprador/lifestyle. É **salvável pra dev**: um
diagrama de pipeline + a seção crítica em pseudocódigo + o "o que cada peça
previne" é exatamente o que um engenheiro guarda pra reusar.

---

## Ator / protagonista visual e arco

**O ator é o MESMO do vídeo: 1 pedido de ingresso** = `<HeroToken>` âmbar (glifo
`PiTicketFill` via `react-icons`, nunca emoji), que **trava em verde** quando crava
o lock do assento. O mesmo token atravessa os 7 slides, mudando de estado conforme
a *construção* do sistema:

1. é **esmagado** no enxame que derruba o servidor (hook — `503`);
2. é mostrado como **a coisa que precisa de uma BORDA** antes de tocar o estoque (tese);
3. é **admitido por taxa** a partir da fila virtual (token bucket na borda);
4. é **sorteado** num pool uniforme — o bot ao lado não tem vantagem;
5. **crava o lock** do assento (âmbar→**verde**) dentro da seção crítica + TTL;
6. **percorre o pipeline inteiro** e sai como **QR** após pagamento idempotente;
7. fecha: FIFO × sorteio (a decisão de design).

Números-herói idênticos ao vídeo: **`500.000` pedidos × `20.000` lugares** (escala
do problema) e **`10.000 → 1`** (payoff do lock); `TTL = 5 min`. Números formatados
por `INTL_LOCALE`; termos crus (`503`, `FIFO`, `Lock`, `TTL`, `QR`) em mono.
Âncora BR: Copa / **Brasil × Argentina** (via `terms`/contexto), consistente com o vídeo.

### Identidade visual (dark/mono neon — tokens do tema do vídeo)

| Token | Hex | Uso no carrossel |
|-------|-----|------------------|
| `bg` | `#111318` | fundo de todos os slides (`SceneBackground variant="grid"`) |
| `danger` | `#f87171` | vermelho — `503` / sobrecarga / overselling / preço do FIFO |
| `queue` | `#38bdf8` | ciano — fila virtual / borda / token bucket / admissão |
| `hero` | `#fbbf24` | âmbar — o **pedido-herói** (`<HeroToken>`) em disputa |
| `lock` | `#34d399` | verde — assento travado via lock / sucesso / QR emitido |
| `bot` | `#a78bfa` | roxo — bots / pool do sorteio / serviços internos |

Mono (`CodeBadge`/`CodeBlock`) para `503`, `FIFO`, `Lock`, `TTL`, `QR`,
`token bucket`, `rate`, `500.000`/`20.000`/`10.000` (via `INTL_LOCALE`), e o
pseudocódigo da seção crítica / pipeline do slide 6.

---

## Roteiro slide a slide (7 slides)

| # | Papel | Conteúdo / texto na tela | Visual + ator | Acento |
|---|-------|--------------------------|---------------|--------|
| **1** | **HOOK** (dor técnica) | `hook503` "ERRO 503: site travou" (reusada) → `c1.question` "Todo mundo chega no mesmo segundo. Como o sistema não cai?" | Enxame de tokens roxos esmagando um nó-servidor; arestas quebrando (`breakColor` vermelho); o `<HeroToken>` âmbar prensado no meio. Badge mono `503`. Fundo grid. | `danger` + `hero` |
| **2** | **Tese** (reenquadra p/ arquitetura) | `c2.title` "Regra de ouro: a multidão nunca toca o estoque." `c2.sub` "Ponha uma BORDA entre a demanda e o checkout." | Diagrama 2 colunas: massa de requests → **parede/borda ciano** → 1 banco/estoque atrás, calmo. A borda é a protagonista. | `queue` + `danger` |
| **3** | Ideia 1 — fila virtual (waiting room) | `c3.title` "Fila virtual: admissão controlada por taxa." `c3.sub` "Um token bucket na borda libera N por segundo — o core nunca vê a multidão." Chips mono: `token bucket` · `rate` · `503`→`fila`. | Borda ciano com um *token bucket* pingando tokens; o herói âmbar sai admitido enquanto o resto espera. Reusa o `edgeShield`/`queueName` do vídeo como rótulo. | `queue` → `hero` |
| **4** | Ideia 2 — sorteio vs FIFO (mecanismo) | `c4.title` "Por que sorteio vence o bot." `c4.sub` "FIFO premia quem automatiza a chegada; sorteio uniforme zera a vantagem de chegar primeiro." Badge mono `FIFO` riscado → `random()`. | Dois pools: FIFO (fila ordenada, bot roxo na frente, marcado) × sorteio (pool embaralhado, herói âmbar e bot com a MESMA probabilidade `p = 1/N`). | `bot` + `hero` |
| **5** | Ideia 3 — lock distribuído + TTL | `c5.title` "Comprar 1 assento é uma seção crítica." `c5.sub` "acquire lock → reserva com TTL → confirma → libera." Badge `c5.badge` "sem lock = overselling · TTL solta o assento de carrinho abandonado". | `10.000 → 1` (NeonText âmbar→verde, igual à Scene5Lock); o herói crava o `Lock` (`FiLock` verde) sobre o assento; relógio `TTL = 5 min` ao lado. Reusa `seatWord/ownerWord`. | `hero` → `lock` |
| **6** | **CORAÇÃO** (pipeline — salvável pro dev) | `c6.title` "O caminho de 1 compra, ponta a ponta." Pipeline (`c6.steps[]`): fila virtual → admissão (rate) → sorteio → lock(assento) + reserva(TTL) → **pagamento idempotente** → `QR`. Badge `c6.note` "idempotência: o retry não cobra nem reserva duas vezes". | `<AnimatedGraph>` dark/mono, 6 nós, arestas glow + packets; o herói âmbar percorre e é **carimbado verde** no nó de pagamento, saindo como `QR`. Destaque no nó **idempotente** (chave de idempotência). | `bot`/`queue` (serviços) → `lock` (QR) |
| **7** | Fecho (pergunta na legenda) | `cta` "Ordem de chegada ou sorteio na fila?" (reusada) `c7.sub` "FIFO é simples e auditável; sorteio é justo sob bot — e muito mais máquina de estado pra operar." | Herói âmbar→verde estável + recap minúsculo do pipeline. **A pergunta de 2 lados + hashtags vão na LEGENDA**, não no slide. | `lock` + `hero` |

> Uma ideia legível por slide (diretriz 6): título OU sub OU badge dominante. No
> slide 6 o **diagrama de pipeline** é o conteúdo; o título é curto e cada nó tem 1
> rótulo. Alternativa em pseudocódigo (`<CodeBlock>`) nas notas, se o grafo apertar.

---

## Strings i18n (pt/en/es) — bloco a ADICIONAR ao `i18n.ts` do vídeo

Adicionar um bloco `carousel` à interface `TicketSalesStrings` e ao `DICT` de cada
locale. **Sem fork:** o carrossel importa o mesmo `useStrings`/`dictionaries`.
Termos crus em mono (`CodeBadge`/`CodeBlock`), FORA do dicionário: `503`, `FIFO`,
`Lock`, `TTL`, `QR`, `token bucket`, `rate`, `p = 1/N`, `random()`, números (via
`INTL_LOCALE`), `Maracanã`/Copa. Jargão de engenharia mantido cru e idêntico nas 3
línguas (renderizado em mono): `token bucket`, `rate-limit`, `overselling`,
`idempotente`/`idempotency` (a palavra fica crua; o conectivo traduz).

### Reusadas (já existem no `i18n.ts` do vídeo — NÃO recriar)

| Slide | Chave reusada | Valor PT |
|-------|---------------|----------|
| 1 | `hook503` | "ERRO 503: site travou" |
| 2, 6 | `seatLabel` / `reqLabel` | lugares · pedidos |
| 3 | `queueName` / `edgeShield` | Fila Virtual · Escudo na borda: Fila Virtual |
| 4 | `draw` | "Bots derrubam FIFO. Sorteio aleatório salva." (frase-âncora do tema) |
| 5 | `seatWord` / `reqWord` / `ownerWord` / `checkout` | assento · requisições · dono · "Checkout: TTL de 5 minutos" |
| 7 (slide) | `cta` | "Ordem de chegada ou sorteio na fila?" (vira a headline do fecho) |
| 7 (legenda) | `comment` | Comenta aí |
| todos | `actor` | seu pedido |

> O slide 7 **reusa `cta`** como headline (a pergunta de 2 lados já existe no
> dicionário do vídeo) e só adiciona `c7.sub`. Sem string duplicada.

### Novas (estrutura do bloco `carousel` a criar)

```ts
// dentro de TicketSalesStrings:
carousel: {
  c1: { question: string };                          // hook (após hook503)
  c2: { title: string; sub: string };                // tese: a borda
  c3: { title: string; sub: string };                // fila virtual / token bucket
  c4: { title: string; sub: string };                // sorteio vs FIFO (mecanismo)
  c5: { title: string; sub: string; badge: string }; // lock + TTL (seção crítica)
  c6: { title: string; steps: string[]; note: string }; // CORAÇÃO — pipeline
  c7: { sub: string };                               // fecho (headline = `cta`)
  hashtags: string;                                  // legenda
};
```

```ts
// pt
carousel: {
  c1: { question: 'Todo mundo chega no mesmo segundo. Como o sistema não cai?' },
  c2: { title: 'Regra de ouro: a multidão nunca toca o estoque.', sub: 'Ponha uma borda entre a demanda e o checkout.' },
  c3: { title: 'Fila virtual: admissão controlada por taxa.', sub: 'Um token bucket na borda libera N por segundo — o core nunca vê a multidão.' },
  c4: { title: 'Por que o sorteio vence o bot.', sub: 'FIFO premia quem automatiza a chegada; o sorteio uniforme zera a vantagem de chegar primeiro.' },
  c5: { title: 'Comprar 1 assento é uma seção crítica.', sub: 'acquire lock → reserva com TTL → confirma → libera.', badge: 'sem lock = overselling · o TTL solta o assento de carrinho abandonado' },
  c6: { title: 'O caminho de 1 compra, ponta a ponta.', steps: [
    'fila virtual',
    'admissão (rate)',
    'sorteio',
    'lock + reserva (TTL)',
    'pagamento idempotente',
    'QR',
  ], note: 'idempotência: o retry não cobra nem reserva duas vezes.' },
  c7: { sub: 'FIFO é simples e auditável; o sorteio é justo sob bot — e muito mais máquina de estado pra operar.' },
  hashtags: '#engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo',
},

// en
carousel: {
  c1: { question: 'Everyone arrives in the same second. How does the system not collapse?' },
  c2: { title: 'Golden rule: the crowd never touches the stock.', sub: 'Put an edge between demand and checkout.' },
  c3: { title: 'Virtual queue: rate-controlled admission.', sub: 'A token bucket at the edge releases N per second — the core never sees the crowd.' },
  c4: { title: 'Why the random draw beats the bot.', sub: 'FIFO rewards whoever automates arrival; a uniform draw zeroes out the advantage of getting there first.' },
  c5: { title: 'Buying one seat is a critical section.', sub: 'acquire lock → reserve with TTL → confirm → release.', badge: 'no lock = overselling · the TTL frees the seat from an abandoned cart' },
  c6: { title: 'One purchase, end to end.', steps: [
    'virtual queue',
    'admission (rate)',
    'random draw',
    'lock + reservation (TTL)',
    'idempotent payment',
    'QR',
  ], note: 'idempotency: a retry never charges or reserves twice.' },
  c7: { sub: 'FIFO is simple and auditable; the draw is fair under bots — and far more state machine to operate.' },
  hashtags: '#softwareengineering #distributedsystems #backend #architecture #worldcup',
},

// es
carousel: {
  c1: { question: 'Todos llegan en el mismo segundo. ¿Cómo no se cae el sistema?' },
  c2: { title: 'Regla de oro: la multitud nunca toca el stock.', sub: 'Pon un borde entre la demanda y el checkout.' },
  c3: { title: 'Cola virtual: admisión controlada por tasa.', sub: 'Un token bucket en el borde libera N por segundo — el core nunca ve a la multitud.' },
  c4: { title: 'Por qué el sorteo vence al bot.', sub: 'FIFO premia a quien automatiza la llegada; el sorteo uniforme anula la ventaja de llegar primero.' },
  c5: { title: 'Comprar un asiento es una sección crítica.', sub: 'acquire lock → reserva con TTL → confirma → libera.', badge: 'sin lock = overselling · el TTL libera el asiento de un carrito abandonado' },
  c6: { title: 'Una compra, de punta a punta.', steps: [
    'cola virtual',
    'admisión (rate)',
    'sorteo',
    'lock + reserva (TTL)',
    'pago idempotente',
    'QR',
  ], note: 'idempotencia: el retry no cobra ni reserva dos veces.' },
  c7: { sub: 'FIFO es simple y auditable; el sorteo es justo bajo bots — y mucha más máquina de estados para operar.' },
  hashtags: '#ingenieriadesoftware #sistemasdistribuidos #backend #arquitectura #mundial',
},
```

> Tradução ≤ comprimento do PT (diretriz do `i18n.ts`): headlines/badges nos slots
> de largura crítica usam `CaptionText fitWidth` / `<FitText>`. Slots críticos:
> `c2.sub`, `c3.sub`, `c4.sub`, `c5.sub`, `c5.badge`, `c6.steps[*]` (6 rótulos
> curtos de nó), `c6.note`, todos os `*.title`, `c7.sub`. ES/EN são mais longos.

### Termos crus / mono (fora do dicionário)

`503`, `FIFO`, `Lock`, `TTL`, `QR`, `token bucket`, `rate`, `p = 1/N`, `random()`,
`acquire`/`release` (palavras do pseudocódigo), `500.000`/`20.000`/`10.000`/`N`
(via `INTL_LOCALE`), `Maracanã`/Copa. Jargão de engenharia mantido cru e idêntico
nas 3 línguas: `token bucket`, `rate-limit`, `overselling`, `idempotente`/
`idempotency` (a palavra fica crua; só o conectivo traduz).

---

## Legenda do post (vai na LEGENDA, não no slide)

> Quando abriu a venda de ingresso da **Brasil × Argentina**, 500 mil pessoas
> chegaram no mesmo segundo. No vídeo eu mostrei o *fluxo* — o que acontece com o
> seu pedido. Aqui é o **build sheet**: como se constrói esse sistema pra ele não
> cair.
>
> A regra de ouro: a multidão nunca toca o estoque. Você põe uma **borda** —
> uma fila virtual com `token bucket` admitindo N por segundo, então o core nunca
> vê o pico. Na disputa por assento, **sorteio uniforme** em vez de `FIFO`
> (`FIFO` premia quem automatiza a chegada; o sorteio zera a vantagem do bot).
> Comprar 1 assento é uma seção crítica: `acquire lock → reserva com TTL →
> confirma → libera` — sem `Lock` vira overselling, e o `TTL` solta o assento de
> carrinho abandonado. O pagamento é **idempotente** (retry não cobra nem reserva
> duas vezes) e sai como `QR`. É o mesmo `Lock`+`TTL` do outro vídeo da série Copa.
>
> **Você implementaria `FIFO` (simples, auditável, sem mágica) ou sorteio na fila
> (justo sob bot, mas muito mais máquina de estado pra operar)?** Comenta aí 👇
>
> #engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo

(Dois lados defensáveis e técnicos: "`FIFO` é simples, determinístico, auditável e
não vira incidente às 2h da manhã" × "sorteio mata a vantagem do bot e é mais
justo, mas exige pool, semente aleatória, observabilidade e mais estados". Pergunta
+ hashtags ficam na legenda — slide 7 não as mostra.)

---

## Notas pro engenheiro-remotion (gotchas)

1. **Empilhamento sobre `<SceneBackground>` (gotcha conhecido da série):**
   `<SceneBackground>` é um `AbsoluteFill` posicionado → cobre conteúdo de
   bloco/inline **não-posicionado** desenhado depois: o `<AnimatedGraph>` (slides 1
   e 6), a parede/borda e as colunas (slide 2), os chips de `token bucket`/`rate`
   (slide 3), os dois pools do sorteio (slide 4), o relógio TTL e badges com
   `background` (slides 5/7). Embrulhar o primeiro plano de cada slide em
   `position:relative; zIndex:1`. Texto puro (`CaptionText`/`NeonText`) não sofre.
   Mesmo bug do `BarChart`/chips do vídeo e do `OutputVsInputCarousel`.
2. **Nada de emoji on-screen (WSL2 headless = tofu):** ícones via `react-icons` —
   `PiTicketFill` (o `<HeroToken>`, igual ao vídeo), `FiLock` (lock do assento,
   slide 5/6), `FiClock` (TTL), `FiShield`/`FiServer` (borda/core do slide 2),
   `FiShuffle` (sorteio do slide 4), `FiCheckSquare` (idempotência do slide 6),
   `FiUsers` (enxame do slide 1). O 👇 da legenda é texto do post, não da tela —
   pode. Setas `↑ ↓ → ↻ ×` e `≈` são Unicode comum, renderizam.
3. **Ator e número-herói:** reusar o `<HeroToken>` âmbar do kit (`src/lib/`,
   glifo `PiTicketFill`) — âmbar em disputa → **verde** quando crava o lock
   (`state="lock" lockAt={…}`), idêntico à `Scene5Lock`. Reusar `INTL_LOCALE` para
   `500.000`/`20.000`/`10.000 → 1`. Não recriar token nem refazer cor. O grafo do
   slide 1 (enxame→servidor) e do slide 6 (pipeline) pode reusar `AnimatedGraph` +
   `ringLayout`/`columnsLayout` como a `Scene5Lock`.
4. **Slide 6 — diagrama OU pseudocódigo:** o default é o **pipeline** com
   `<AnimatedGraph>` (6 nós, arestas glow + packets, herói carimbado verde no
   pagamento). Alternativa equivalente, se o diagrama apertar: um `<CodeBlock>` mono
   curto da seção crítica, ex.:
   ```
   admit = bucket.take()                 # token bucket na borda
   if not admit: return 503
   winner = draw(pool)                   # sorteio uniforme (anti-bot)
   with lock(seat):                      # seção crítica
       reserve(seat, ttl=5min)           # libera se expirar
       pay(idempotency_key)              # retry seguro
       emit(QR)
   ```
   Em ambos, manter `Lock`+`TTL` e **idempotência** em destaque (gancho com o vídeo).
5. **Slide estático assentado:** cada slide capturado num frame parado (legível sem
   movimento). Render:
   `npm run render:carousel -- TicketSalesCarousel carrossel-ticket-sales 7 pt en es`.
