# Deep-research — melhorias do pipeline de vídeos técnicos

> **Gerado:** 2026-06-25 · **Método:** fan-out de buscas web → fetch → verificação
> adversarial (3 votos por claim, mata com 2/3) → síntese citada.
> **Números:** 5 ângulos · 23 fontes · 105 claims extraídas · 25 verificadas →
> **15 confirmadas / 10 refutadas.**
> **JSON cru completo:** [`melhorias-pipeline.json`](./melhorias-pipeline.json).
> **Cruzamento com a auditoria interna do código:** [`../auditoria-qualidade-componentes.md`](../auditoria-qualidade-componentes.md) (Parte B).

> ⚠️ **Como ler a confiança:** as 4 findings de engenharia/CI e as 3 de
> distribuição vêm de **fontes primárias** (docs Remotion/Vitest/Postiz, estudo
> Buffer de 52M+ posts) com voto unânime 3-0 → sólidas. As 2 de retenção vêm
> majoritariamente de **blogs de marketing** com corroboração só direcional e
> voto 2-1 → tratar os números exatos como indicativos. **A frente de
> legibilidade/tipografia não produziu nenhuma claim aprovada — é uma lacuna,
> não um achado.**

---

## Sumário executivo

Para um pipeline Remotion code-to-video, as alavancas com mais evidência caem em 4 grupos:

1. **Engenharia de render:** manter JPEG (PNG só p/ transparência, é mais lento); preferir `renderMedia()` a `renderFrames()+stitch`; calibrar `--concurrency` empiricamente com `npx remotion benchmark` (default = metade das threads). Glow (`box-shadow`/`text-shadow`/`filter`/`blur`) é o gargalo nº 1 de render sem GPU.
2. **Determinismo/CI:** vídeo gerado por código é determinístico → golden-frame/snapshot test é best practice validada — mas visual diff é frágil a ambiente (fontes, GPU, headless, browser), então fixar **um Docker** em todo lugar. No Remotion: nunca `Math.random()`+`useState` (diverge entre instâncias paralelas), usar `random(seed)`.
3. **Formato/distribuição:** o dado é incomumente claro de que **carrossel vence em profundidade de engajamento** — no LinkedIn, carrossel-PDF tem mediana 21,77% (196% acima de vídeo, o mais alto de qualquer formato medido pelo Buffer); no Instagram, carrosséis geram 109% mais engajamento por pessoa alcançada que Reels, enquanto Reels alcançam ~2,25× mais gente que imagem única. Trade-off: **alcance (Reels) × profundidade (carrosséis)**.
4. **Retenção:** distribuição de short-form é gated por skip/swipe-away nos primeiros segundos; duração ótima varia por tipo (~15-30s snackable, ~25-45s mini-tutorial se o ritmo segura), e completion rate pesa mais que duração absoluta.

O padrão atual do projeto ("duas peças, um conceito" = vídeo + carrossel irmão) e a arquitetura determinística **já estão bem alinhados** com a evidência. As maiores adições concretas: config de render calibrada por benchmark, golden-frame test pinado em Docker no CI, e investir mais em carrosséis para alcance/saves no LinkedIn.

---

## Findings confirmadas (15)

### Engenharia de render

**F1 — JPEG (não PNG) + `renderMedia()` (não `renderFrames()+stitch`).** `confiança: alta · voto: 3-0`
> Doc Remotion: *"If you set the image format png, it is slower than jpeg"* e *"png is required if you are rendering a transparent video."* Separadamente: *"we added the renderMedia() API which combines renderFrames() and stitchFramesToVideo() into one simplified step and performs the render faster. Prefer renderMedia() if you can."*
**Ação:** confirmar que os renders usam o default JPEG (nunca emitimos transparente); garantir que qualquer caminho programático use `renderMedia`. *Caveat: docs dizem "faster"/"slower" sem magnitude publicada.*
**Fontes:** remotion.dev/docs/performance · /docs/renderer/render-frames · /docs/renderer/stitch-frames-to-video

**F2 — Calibrar `--concurrency` com `npx remotion benchmark`.** `alta · 3-0`
> *"The --concurrency flag … can influence the rendering speed both positively and negatively"*, *"A concurrency too high and a concurrency too low can both be counterproductive"*, remédio: *"Use npx remotion benchmark to try out different values."* `renderFrames()` faz default de concorrência = *"half of the CPU threads available."*
**Ação:** rodar `npx remotion benchmark src/index.ts <CompId> --concurrencies=...` uma vez no host de render (WSL2/CI) e fixar o vencedor — renderizamos N comps × 3 locales repetidamente.
**Fontes:** /docs/performance · /docs/cli/benchmark · /docs/renderer/render-frames

**F3 — Glow é o gargalo nº 1 de render sem GPU.** `alta (snippet de busca da doc oficial)`
> Performance Tips (Remotion): CSS acelerado por GPU (`box-shadow`, `text-shadow`, `filter`, `blur`) é o maior bottleneck de render em compute sem GPU — exatamente o WSL2 daqui.
**Ação:** disciplinar o glow não é só legibilidade (diretriz 6 / achado interno L9), é tempo de render. Centralizar em `fx/neon`, limitar a fontes grandes, medir o custo por variante.

### Determinismo e CI

**F4 — `Math.random()`+`useState` é anti-pattern; usar `random(seed)`.** `alta · 3-0`
> Doc oficial rotula como *"an anti-pattern in Remotion"*: *"Remotion is spinning up multiple instances of the webpage to render frames in parallel, and the random values will be different on every instance"*, *"While this will work during preview, it will break while rendering."* Fix: `random()` semeado — *"as long as the seed is the same, the return value will be the same … on all threads."* Remotion traz uma regra ESLint que sinaliza `Math.random()`.
**Ação:** a auditoria interna já achou **0 usos** de `Math.random()` em runtime → estamos compliant. Plugar a regra do ESLint plugin do Remotion no `/check` pra travar regressão.
**Fontes:** /docs/using-randomness · /docs/random

**F5 — Vídeo determinístico valida golden-frame/snapshot test em CI.** `alta · 3-0`
> HyperFrames (engine code-to-video): *"Deterministic: same input, same frames, same output. Built for CI, regression tests, and automated rendering."* Generalização corroborada por snapshot testing consolidado (Jest, Flutter, testthat). *Caveat: HyperFrames é vendor concorrente — mas a propriedade de determinismo vale igual no Remotion (mesmo modelo headless-Chrome-por-frame).*
**Ação:** job de CI que renderiza um still/clip fixo por composição e faz diff de PNG contra baseline commitada — pega regressão visual ao subir Remotion/fontes/componentes do `lib`.
**Fontes:** github.com/heygen-com/hyperframes · hyperframes.heygen.com/concepts/determinism

**F6 — Visual diff é frágil a ambiente → pinar um Docker.** `alta · 3-0`
> Vitest: *"Visual regression tests are inherently unstable across different environments … Font rendering (the big one) … GPU drivers and hardware acceleration … headless or not … Browser settings and versions"*, remédio: *"use the same environment everywhere … cloud services … or Docker containers."* Corroborado por Playwright/Percy (2026): imagem Docker oficial, `--disable-gpu`, `--font-render-hinting=none`.
**Ação:** definir uma imagem Docker pinada (Chromium + fontes fixos) como ambiente canônico de render + golden-test → WSL2 local, CI e cloud produzem frames idênticos. Resolve de quebra a dor recorrente do WSL2 (`libnspr4.so`).
**Fontes:** vitest.dev/guide/browser/visual-regression-testing · remotion.dev/docs/performance

### Formato e distribuição

**F7 — LinkedIn: carrossel-PDF é o formato de maior engajamento de todas as plataformas.** `alta · 3-0`
> Buffer, estudo 2026 (52M+ posts, 10 plataformas): *"LinkedIn carousels (PDF posts) earn a median engagement rate of 21.77% — 196% more than video and 585% more than text posts — the highest of any format across all platforms in this analysis."* (engajamento = (likes+comments+shares)/impressões).
**Ação:** valida o padrão "duas peças, um conceito"; tratar o carrossel-PDF como **ativo primário** do LinkedIn (não subproduto), publicado staggered do vídeo. *Caveat: métrica por impressão favorece formatos high-touch; outro vendor cita 6,6% sob definição diferente.*
**Fonte:** buffer.com/resources/data-best-content-format-social-media

**F8 — Instagram: Reels para alcance, carrossel para profundidade.** `alta · 3-0`
> Buffer: *"Instagram carousels drive 109% more engagement per person reached than reels"* e *"Reels vs single-image posts: 2.25x the reach (+125%)."* 2,25× corroborado por Cropink/Socialinsider (35M+ posts).
**Ação:** usar Reels (variantes 9:16) como topo de funil de alcance/descoberta e carrosséis como veículo de engajamento/saves — exatamente o split que já construímos. Medir Reel por alcance e carrossel por saves/comentários, separadamente. *Não esperar um formato otimizar os dois.*
**Fontes:** buffer.com/resources/... · cropink.com/instagram-statistics

### Publicação

**F9 — Postiz self-host é backbone viável (REST API), com limite de 90 req/h.** `alta · 3-0`
> README Postiz: AGPL-3.0, *"no difference between the hosted version to the self-hosted version"*, lista *"Public API", "NodeJS SDK", "N8N custom node", "Make.com integration"*. Docs: REST em `/public/v1`, SDK `@postiz/node`, `n8n-nodes-postiz`. *Caveat: self-host limita create-post a 90 requests/hora.*
**Ação:** `publish-postiz.mjs` pode usar a REST pública na última milha; respeitar 90 req/h ao agendar o plano de 30 dias em lote.
**Fontes:** github.com/gitroomhq/postiz-app · docs.postiz.com/public-api

### Retenção

**F10 — Primeiros ~1,5-3s decidem a distribuição (skip/swipe-away).** `média · 2-1`
> Cite primário é blog, mas o mecanismo é corroborado: Instagram usa "audition" (mostra a um pool de teste antes de expandir); disclosure 2026 confirma **skip rate** como fator top de Reels; dado Meta mostra decisão fica-ou-rola em ~1,7s e ~50% de drop nos 3 primeiros s. *Qualificação: é função de gating, não kill-switch literal — Reel de início lento "não está necessariamente morto".*
**Ação:** valida o "hook invertido" (dor concreta no frame 0, ex.: query falhando com ✗). Manter o conflito visual mais forte no ~1,5s inicial; evitar abrir com title-card abstrato.
**Fontes:** virvid.ai/... · disclosure Instagram (2026) · Buffer/Hootsuite/Later

**F11 — Duração ótima varia por tipo; completion > duração.** `média · 2-1`
> Blog: *"15–30 seconds often hits the best balance"* (snackable) e *"25–45 seconds, if pacing stays tight"* (mini-tutorial). Todas as fontes enfatizam completion rate sobre duração (*"a 45s video at 70% completion beats a 15s at 40%"*). *Qualificação: fontes são blogs vendor/SEO, não estudos primários.*
**Ação:** nossos vídeos (22-34s) estão na faixa validada — manter. Tratar completion como KPI primário; cortar repetição penúltima-cena→conclusão (nossa diretriz 4).
**Fontes:** miraflow.ai/... · quso.ai/Storyblocks

> **Mais 4 confirmadas** no JSON (seeding do algoritmo a pequena audiência de teste 2-1; defaults de `renderFrames` 3-0; determinismo-como-propriedade 3-0; instabilidade de visual test 3-0) — detalhe completo em `melhorias-pipeline.json`.

---

## Claims REFUTADAS (10) — **não usar**

Soam plausíveis, falharam na verificação adversarial:

| Claim | Voto | Fonte |
|-------|------|-------|
| "Reel ótimo é 60-90s; <90s retém 50%" | 0-3 | shno.co |
| "Vídeo no LinkedIn tem ~3× o engajamento de texto" | 0-3 | shno.co |
| "85% dos vídeos sociais são vistos sem som" | 0-3 | truefan.ai |
| "Quem vê os 3 primeiros s tem +65% de chance de chegar aos 10s" | 0-3 | truefan.ai |
| "Hook nos 2 primeiros s retém +19%" | 0-3 | virvid.ai |
| "Determinismo via seek frame-a-frame em headless Chrome (mecanismo específico)" | 0-3 | hyperframes |
| "Texto em vídeo: mínimo 40-60px de fonte; título 50% maior" | 1-2 | legibility.info |
| "Máx. 30 caracteres/linha, máx. 3 linhas" | 1-2 | legibility.info |
| "VVSA 70-90% melhor; <60% colapsa (estudo 3,3 bi de Shorts)" | 1-2 | virvid.ai |
| "Short 30s a 85% completion > 60s a 50%" | 1-2 | miraflow.ai |

---

## Lacunas e perguntas em aberto

1. **Legibilidade/tipografia/safe-area mobile:** *todas* as claims dessa frente foram refutadas ou não-suportadas. Falta fonte primária para tamanho mínimo legível e contraste em vídeo vertical dark/neon em escala de feed — e se o glow mede impacto negativo em completion. **→ Guiar essa frente pela auditoria interna (L1/L6/L9/L10), não pela web.**
2. **Magnitude real** de `renderMedia()` vs `renderFrames()+stitch` e JPEG vs PNG nas *nossas* composições e host — só um `remotion benchmark` local responde.
3. **Cadência e mix vídeo×carrossel ótimos para conteúdo dev** especificamente, e se a vantagem do carrossel-LinkedIn se mantém para PDFs técnicos com código/diagramas no nosso nível de seguidores.
4. **Golden-frame em Docker pega regressões reais** no nosso `lib` (neon FX, grafos, charts) sem flakiness? Qual tolerância de diff evita falso-positivo de sub-pixel de fonte?

---

## Fontes (23 · por qualidade)

**Primárias:** remotion.dev/docs/{performance, cli/benchmark, using-randomness, renderer/render-frames} · vitest.dev/guide/browser/visual-regression-testing · github.com/heygen-com/hyperframes · buffer.com/resources/data-best-content-format-social-media · github.com/gitroomhq/postiz-app
**Secundárias/blog:** shno.co · virvid.ai · miraflow.ai · truefan.ai · humbleandbrag.com · trymypost.com · legibility.info · kreatli.com · allaccessible.org · thesecondbrain.io · contentin.io · meet-lea.com · buffer.com/resources/how-to-crosspost · influenceflow.io · cropink.com

*Lista completa com contagem de claims por fonte e ângulo no JSON.*
