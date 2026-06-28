# Carrossel-PDF LinkedIn — Preço dinâmico (série Copa)

## "Como se constrói um motor de precificação dinâmica"

**Série Copa · peça irmã do `DynamicPricingVideo`.**
Plataforma: LinkedIn · Formato: Carrossel-PDF · **7 slides** · multi-idioma (pt/en/es).
Composição dirigida por prop `slide` (0–6) + `locale` (schema Zod → dropdowns no
Studio), nos moldes de `OutputVsInputCarousel` / `StoragePageCarousel`.
**Dicionário compartilhado, sem fork:** reusa o `i18n.ts` do vídeo
(`src/presentations/dynamic-pricing/i18n.ts`); as strings novas entram lá num bloco
`carousel`. **Publicar staggered** — alguns dias depois do Reel, não no mesmo feed.

---

## Ângulo deslocado (justificativa)

O **vídeo** dá a **intuição / o porquê** (lado de quem compra/observa): o preço se
move, é puxado por sinais de demanda, existe um pico de receita `P×Q` (U invertido),
preço fixo deixa dinheiro na mesa, a sobra vira lucro do cambista. É didático,
conceitual.

O **carrossel vira a câmera para o engenheiro**: *como você CONSTRÓI esse motor?*
Mesmo conceito (preço dinâmico, mesmo ator-preço âmbar→verde, mesmas âncoras BR),
mas o eixo deixa de ser "por que o preço sobe" e passa a ser **arquitetura e
algoritmo**: `preço = f(sinais)` rodando por request, sinais virando *features* numa
janela deslizante, o loop de otimização que persegue `dR/dP = 0`, os **guardrails**
que evitam preço maluco, e a **arquitetura de serviço** (feature store com TTL →
pricing service cacheado → preço servido → **lock de preço no checkout com TTL**).

É claramente deslocado: o vídeo é "entenda"; o carrossel é "construa". E é
**salvável pra dev** — um diagrama de pipeline + o checklist de guardrails é
exatamente o tipo de peça que um engenheiro salva pra consultar quando for desenhar
um sistema desses. Conecta ainda com o **`TicketSalesVideo`** irmão da série (lock
distribuído + TTL na reserva), fechando a engenharia da venda de ingresso da Copa.

---

## Ator / protagonista visual e arco

**O ator é o MESMO do vídeo: o preço de 1 ingresso** = `<HeroToken>` âmbar (glifo
`$` via `FiDollarSign` — `react-icons`, nunca emoji), que **trava em verde** quando
chega ao ótimo. O mesmo token atravessa os 7 slides, mudando de estado conforme a
construção do motor:

1. **salta sozinho** `R$ 350 → R$ 620` no refresh (hook — "isto é um sistema
   decidindo em tempo real");
2. é revelado como **saída de uma função** `preço = f(sinais)`, não coluna fixa;
3. é calculado a partir de um **vetor de features** em tempo real;
4. é **otimizado** por um loop que assenta o token no **pico verde** `R$ 890`
   (`dR/dP = 0`);
5. é **contido por guardrails** (piso/teto, passo máximo, rate-limit) — sem eles o
   token dispararia pro vermelho;
6. é **servido por uma arquitetura** (feature store → pricing service → checkout
   com lock+TTL) — o token âmbar é "carimbado" verde e travado no checkout;
7. fecha: regra fixa × motor adaptativo.

Número-herói idêntico ao vídeo: **350 → 620 → 890** (símbolo locale-aware via
`CURRENCY`; número formatado por `INTL_LOCALE`). Âncoras BR: **Maracanã**
(`78.838 lugares`), **Brasil × Argentina**.

### Identidade visual (dark/mono neon — tokens do tema do vídeo)

| Token | Hex | Uso no carrossel |
|-------|-----|------------------|
| `bg` | `#111318` | fundo de todos os slides (`SceneBackground variant="grid"`) |
| `demand` | `#f87171` | vermelho — calor de demanda / preço sem guardrail / erro |
| `supply` | `#38bdf8` | ciano — sinais/features/oferta/estoque |
| `hero` | `#fbbf24` | âmbar — o **preço-herói** (`<HeroToken>`) em cálculo |
| `peak` | `#34d399` | verde — pico ótimo / preço travado/servido |
| `indigo` | `#a78bfa` | roxo — o **motor/pricing service** / cambista |

Mono (`CodeBadge`/`CodeBlock`) para `preço = f(sinais)`, `dR/dP = 0`, `R$ 350/620/890`,
`78.838`, `P×Q`, `TTL`, `vendidos/78.838`, o pseudocódigo do slide 6.

---

## Roteiro slide a slide (7 slides)

| # | Papel | Conteúdo / texto na tela | Visual + ator | Acento |
|---|-------|--------------------------|---------------|--------|
| **1** | **HOOK** (dor/curiosidade técnica) | `c1.refresh` "Você atualiza a página..." → `c1.shock` "o preço saltou sozinho. Tem um sistema decidindo isso em tempo real." Badge mono `R$ 350 → R$ 620`. | O `<HeroToken>` âmbar saltando `R$ 350 → R$ 620` num refresh (↻). Vermelho no delta. Fundo grid. | `hero` + `demand` |
| **2** | **Tese** (reenquadra p/ dev) | `c2.title` "Preço não é uma coluna fixa numa tabela." `c2.sub` "É a saída de uma função que roda a cada request." Badge mono `preço = f(sinais)`. | Tabela com a célula `preço` riscada (vermelho) → vira uma caixa-função roxa `f()` que emite o token âmbar. Reenquadra: preço = computado, não armazenado. | `indigo` + `hero` |
| **3** | Ideia 1 — sinais viram features | `c3.title` "Os sinais viram um vetor de features." `c3.sub` "Calculados numa janela deslizante, a cada request." Chips mono: taxa de demanda · `vendidos/78.838` · velocidade de venda · tempo até o evento. | 4 chips ciano (features) fluindo de uma *janela deslizante* para o motor roxo. Reuso dos sinais do vídeo (`s2.sig*`) agora rotulados como features. | `supply` → `indigo` |
| **4** | Ideia 2 — o loop de otimização | `c4.title` "O motor persegue o pico de receita." `c4.sub` "Ajusta P, mede conversão, reestima R = P×Q — e repete." Badge mono `dR/dP = 0` · `s4.peak` (receita máxima). | Mini `RevenueCurve mode="revenue"` (U invertido) com o token âmbar varrendo e **assentando no pico verde** `R$ 890`. Mini-loop: explore↔exploit (bandit). | `peak` + `hero` |
| **5** | Ideia 3 — guardrails | `c5.title` "Sem guardrails, o preço enlouquece." `c5.sub` "Piso e teto, passo máximo por intervalo, rate-limit de reprecificação." Badge `c5.badge` "sem trava → preço maluco vira lucro do cambista". | Token âmbar tentando disparar pro vermelho e sendo **barrado** por uma faixa piso–teto (clamp ciano). Sem ela → seta vermelha fugindo. | `demand` + `supply` |
| **6** | **CORAÇÃO** (arquitetura — salvável pro dev) | `c6.title` "A arquitetura, ponta a ponta." Pipeline (`c6.steps[]`): sinais em tempo real → **feature store** (TTL) → **pricing service** (cacheado) → preço servido → **lock de preço no checkout** (TTL). Badge `c6.note` "lock+TTL: o preço que você viu é o que você paga — por X min". | Diagrama de pipeline dark/mono (`<AnimatedGraph>` com arestas glow + packets) em 5 nós; o token âmbar percorre e é **carimbado verde** e travado no nó de checkout (relógio TTL). Liga com o `TicketSalesVideo`. | `indigo` (serviço) → `peak` (servido/travado) |
| **7** | Fecho (pergunta na legenda) | `c7.headline` "Regra de preço fixa ou motor adaptativo?" `c7.sub` "Adaptativo rende mais — e custa muito mais engenharia pra não sair do controle." | Token âmbar→verde estável + recap minúsculo do pipeline. Handle/StampMark discreto no rodapé. **A pergunta de 2 lados + hashtags vão na LEGENDA**, não no slide. | `peak` + `hero` |

> Uma ideia legível por slide (diretriz 6): título OU sub OU badge dominante. No
> slide 6 o **diagrama de pipeline** é o conteúdo; o título é curto e cada nó tem 1
> rótulo. Se preferir pseudocódigo a diagrama, ver alternativa no fim das notas.

---

## Strings i18n (pt/en/es) — bloco a ADICIONAR ao `i18n.ts` do vídeo

Adicionar um bloco `carousel` à interface `DynamicPricingStrings` e ao `DICT` de cada
locale. **Sem fork:** o carrossel importa o mesmo `useStrings`/`dictionaries`. Termos
crus em mono (`CodeBadge`/`CodeBlock`), FORA do dicionário: `preço = f(sinais)`,
`dR/dP = 0`, `P×Q`, `R$`/moeda (via `CURRENCY`), números (via `INTL_LOCALE`),
`vendidos/78.838`, `Maracanã`, `TTL`, e o pseudocódigo. (As palavras correntes
"feature/feature store", "pricing service", "lock", "checkout" podem ficar crus —
jargão de engenharia — ou traduzir só o conectivo; ver "Termos crus" abaixo.)

### Reusadas (já existem no `i18n.ts` do vídeo — NÃO recriar)

| Slide | Chave reusada | Valor PT |
|-------|---------------|----------|
| 1 | `s1.refresh` | "Você atualiza a página..." (o `c1.shock` é variante técnica própria) |
| 3 | `s2.sigQueue` / `s2.sigStock` / `s2.sigPace` | fila ↑ · estoque ↓ · ritmo de venda ↑ (rótulos-base dos features) |
| 3, 6 | `terms.engine` | motor de preço |
| 4 | `s4.peak` / `s4.stadium` | receita máxima · no Maracanã |
| 4, 5 | `s5.scalper` | a sobra vira lucro do cambista (reaproveitado no `c5.badge`) |
| 6 | `terms.seats` | lugares |
| 7 (legenda) | `s6.comment` | Comenta aí |
| todos | `terms.actor` / `terms.match` | o preço · Brasil × Argentina |

> **Substitui o bloco `carousel` anterior por completo** (o do "playbook do
> comprador"). Chaves a TROCAR: `carousel.c1.shock`, `carousel.c2.{title,sub}`,
> `carousel.c3.{title,sub}`, `carousel.c4.{title,sub}` (antes tinha `badge`),
> `carousel.c5.{title,sub,badge}`, `carousel.c6.{title,steps[],note}` (antes
> `moves[]`), `carousel.c7.{headline,sub}`, `carousel.hashtags`. A nova forma de
> `c6` deixa de ser `moves: string[]` e passa a `steps: string[]` + `note: string`.

### Novas (estrutura do bloco `carousel`)

```ts
// dentro de DynamicPricingStrings:
carousel: {
  c1: { refresh: string; shock: string };        // hook técnico
  c2: { title: string; sub: string };            // tese: preço = f(sinais)
  c3: { title: string; sub: string };            // sinais viram features
  c4: { title: string; sub: string };            // loop de otimização (dR/dP=0)
  c5: { title: string; sub: string; badge: string }; // guardrails
  c6: { title: string; steps: string[]; note: string }; // CORAÇÃO — arquitetura
  c7: { headline: string; sub: string };         // fecho
  hashtags: string;                              // legenda
};
```

```ts
// pt
carousel: {
  c1: { refresh: 'Você atualiza a página...', shock: 'o preço saltou sozinho. Tem um sistema decidindo isso em tempo real.' },
  c2: { title: 'Preço não é uma coluna fixa numa tabela.', sub: 'É a saída de uma função que roda a cada request.' },
  c3: { title: 'Os sinais viram um vetor de features.', sub: 'Calculados numa janela deslizante, a cada request.' },
  c4: { title: 'O motor persegue o pico de receita.', sub: 'Ajusta P, mede conversão, reestima R = P×Q — e repete.' },
  c5: { title: 'Sem guardrails, o preço enlouquece.', sub: 'Piso e teto, passo máximo por intervalo, rate-limit de reprecificação.', badge: 'sem trava → preço maluco que alimenta o cambista' },
  c6: { title: 'A arquitetura, ponta a ponta.', steps: [
    'sinais em tempo real',
    'feature store (TTL)',
    'pricing service (cacheado)',
    'preço servido',
    'lock de preço no checkout (TTL)',
  ], note: 'lock + TTL: o preço que você viu é o que você paga — por X minutos.' },
  c7: { headline: 'Regra de preço fixa ou motor adaptativo?', sub: 'Adaptativo rende mais — e custa muito mais engenharia pra não sair do controle.' },
  hashtags: '#engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo',
},

// en
carousel: {
  c1: { refresh: 'You refresh the page...', shock: 'the price jumped on its own. A system is deciding this in real time.' },
  c2: { title: 'Price isn\'t a fixed column in a table.', sub: 'It\'s the output of a function that runs on every request.' },
  c3: { title: 'The signals become a feature vector.', sub: 'Computed over a sliding window, on every request.' },
  c4: { title: 'The engine hunts the revenue peak.', sub: 'Tweak P, measure conversion, re-estimate R = P×Q — repeat.' },
  c5: { title: 'Without guardrails, the price goes wild.', sub: 'Floor and ceiling, max step per interval, repricing rate-limit.', badge: 'no clamp → runaway price that feeds the scalper' },
  c6: { title: 'The architecture, end to end.', steps: [
    'real-time signals',
    'feature store (TTL)',
    'pricing service (cached)',
    'price served',
    'price lock at checkout (TTL)',
  ], note: 'lock + TTL: the price you saw is the price you pay — for X minutes.' },
  c7: { headline: 'Fixed price rule or adaptive engine?', sub: 'Adaptive earns more — and costs far more engineering to keep under control.' },
  hashtags: '#softwareengineering #distributedsystems #backend #architecture #worldcup',
},

// es
carousel: {
  c1: { refresh: 'Actualizas la página...', shock: 'el precio saltó solo. Hay un sistema decidiéndolo en tiempo real.' },
  c2: { title: 'El precio no es una columna fija en una tabla.', sub: 'Es la salida de una función que corre en cada request.' },
  c3: { title: 'Las señales se vuelven un vector de features.', sub: 'Calculadas en una ventana deslizante, en cada request.' },
  c4: { title: 'El motor persigue el pico de ingresos.', sub: 'Ajusta P, mide conversión, reestima R = P×Q — y repite.' },
  c5: { title: 'Sin guardrails, el precio se vuelve loco.', sub: 'Piso y techo, paso máximo por intervalo, rate-limit de reprecio.', badge: 'sin clamp → precio descontrolado que alimenta al revendedor' },
  c6: { title: 'La arquitectura, de punta a punta.', steps: [
    'señales en tiempo real',
    'feature store (TTL)',
    'pricing service (cacheado)',
    'precio servido',
    'lock de precio en el checkout (TTL)',
  ], note: 'lock + TTL: el precio que viste es el que pagas — por X minutos.' },
  c7: { headline: '¿Regla de precio fija o motor adaptativo?', sub: 'Adaptativo rinde más — y cuesta mucha más ingeniería para no descontrolarse.' },
  hashtags: '#ingenieriadesoftware #sistemasdistribuidos #backend #arquitectura #mundial',
},
```

> Tradução ≤ comprimento do PT (diretriz do `i18n.ts`): headlines/badges nos slots
> de largura crítica usam `CaptionText fitWidth` / `<FitText>`. Slots críticos:
> `c2.sub`, `c4.sub`, `c5.sub`, `c5.badge`, `c6.steps[*]` (5 rótulos curtos de nó),
> `c6.note`, todos os `*.title`/`c7.headline`. ES é o mais longo.

### Termos crus / mono (fora do dicionário)

`preço = f(sinais)`, `dR/dP = 0`, `R = P×Q`, `P×Q`, `R$`/`$`/`US$` (via `CURRENCY`),
`350`/`620`/`890`/`78.838` (via `INTL_LOCALE`), `vendidos/78.838`, `Maracanã`,
`TTL`. Jargão de engenharia mantido cru e idêntico nas 3 línguas (renderizado em
mono): `feature store`, `pricing service`, `feature vector`/"vetor de features"
(a palavra "features" fica crua; o conectivo traduz), `lock`, `checkout`,
`rate-limit`, `bandit`/explore↔exploit (se aparecer no visual do slide 4).

---

## Legenda do post (vai na LEGENDA, não no slide)

> O preço do ingresso da **Brasil × Argentina** no Maracanã pode saltar entre um
> refresh e outro. No vídeo eu mostrei a *intuição* — por que existe um preço que
> rende mais. Aqui é a engenharia: **como se constrói o motor que persegue esse
> preço.**
>
> O esqueleto: o preço não é coluna gravada, é `preço = f(sinais)` rodando por
> request. Os sinais de demanda viram um vetor de *features* numa janela
> deslizante; um loop ajusta P, mede conversão e reestima `R = P×Q` perseguindo
> `dR/dP = 0`. Sem **guardrails** (piso/teto, passo máximo, rate-limit) ele
> dispara. E a arquitetura fecha em feature store (TTL) → pricing service
> (cacheado) → preço servido → **lock de preço no checkout com TTL** — o mesmo
> lock+TTL do outro vídeo da série Copa.
>
> **Você implementaria regra de preço fixa (simples, previsível) ou um motor
> adaptativo (rende mais, muito mais superfície de falha)?** Comenta aí 👇
>
> #engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo

(Dois lados defensáveis e técnicos: "regra fixa/escalonada é previsível, testável e
não vira incidente às 2h da manhã" × "motor adaptativo maximiza receita e mata o
cambista, mas exige feature store, observabilidade e guardrails sérios". Pergunta +
hashtags ficam na legenda — slide 7 não as mostra.)

---

## Notas pro engenheiro-remotion (gotchas)

1. **Empilhamento sobre `<SceneBackground>` (gotcha conhecido da série):**
   `<SceneBackground>` é um `AbsoluteFill` posicionado → cobre conteúdo de
   bloco/inline **não-posicionado** desenhado depois: o `<svg>` cru da
   `RevenueCurve` (slide 4), o `<AnimatedGraph>`/diagrama de pipeline (slide 6), os
   chips de feature (slide 3), a faixa piso–teto e os cards/badges com `background`
   (slides 5/7). Embrulhar o primeiro plano de cada slide em
   `position:relative; zIndex:1`. Texto puro (`CaptionText`/`NeonText`) não sofre.
   Mesmo bug do `BarChart`/chips do vídeo e do `OutputVsInputCarousel`.
2. **Nada de emoji on-screen (WSL2 headless = tofu):** ícones via `react-icons` —
   `FiDollarSign` (o `<HeroToken>`), `FiClock` (TTL no slide 6), `FiLock` (lock do
   checkout), `FiDatabase` (feature store), `FiRefreshCw` (loop do slide 4),
   `FiSliders`/`FiShield` (guardrails do slide 5). O 👇 da legenda é texto do post,
   não da tela — pode. Setas `↑ ↓ → ↻ ×` e `≈` são Unicode comum, renderizam.
3. **Ator e número-herói:** reusar o `<HeroToken>` âmbar do kit (`src/lib/`) — o
   mesmo da série Copa, âmbar em cálculo → **verde** quando trava no pico/checkout —
   e `CURRENCY`/`INTL_LOCALE` do vídeo para `R$ 350 → 620 → 890` e `78.838`. Não
   recriar token nem refazer cor. Reusar a `RevenueCurve` do vídeo no slide 4.
4. **Slide 6 — diagrama OU pseudocódigo:** o default é o **pipeline** com
   `<AnimatedGraph>` (5 nós, arestas glow + packets). Alternativa equivalente, se o
   diagrama ficar apertado: um `<CodeBlock>` mono curto do loop, ex.:
   ```
   features = window.snapshot()        # janela deslizante
   p = optimize(features)              # persegue dR/dP = 0
   p = clamp(p, floor, ceil, max_step) # guardrails
   lock(seat, p, ttl=5min)            # checkout
   ```
   Em ambos, manter o `lock+TTL` em destaque (é o gancho com o `TicketSalesVideo`).
5. **Slide estático assentado:** cada slide capturado num frame parado (legível sem
   movimento). Render:
   `npm run render:carousel -- DynamicPricingCarousel carrossel-dynamic-pricing 7 pt en es`.
