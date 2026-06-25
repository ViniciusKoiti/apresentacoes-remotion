# Auditoria de qualidade — `src/lib/` e apresentações

> Levantamento de melhorias em 4 dimensões (API/reuso, performance/tipos,
> legibilidade/i18n, docs/tooling/testes). Typecheck e lint passam limpos;
> os gaps estão em **enforcement**, **distorção de Reel**, **adoção desigual
> do kit** e **cobertura i18n**. Data: 2026-06.

## TL;DR — Top 10 por impacto

| # | Achado | Sev | Esforço | Arquivo-chave |
|---|--------|-----|---------|---------------|
| 1 | **Todo Reel sai esticado ~12,6% na vertical** (faixa 1080×1520 vs conteúdo 1350) | 🔴 | baixo | `lib/components/ReelFrame.tsx` |
| 2 | **`npm run check` está vermelho** — 11 arquivos sem `prettier`; gate não é enforçado (sem CI/pre-commit) | 🔴 | baixo | `output-vs-input/*` |
| 3 | **`BarChart` formata número sempre em `pt-BR`** — quebra i18n no kit | 🔴 | baixo | `lib/charts/BarChart.tsx:68,72` |
| 4 | **`interpolate` aninhado sem `extrapolateLeft`** desenha linha/split em coordenada negativa antes do beat | 🔴 | baixo | `db-internals/.../BTreeDiagram.tsx:81-128` |
| 5 | **Zero testes** — `buildTimeline`/`layouts`/`locale` (núcleo frame-locked) sem rede | 🔴 | médio | `lib/utils/sequences.ts` |
| 6 | **`fitTextOnNLines` + paths de `ComplexityChart` recalculados a cada frame** (sem `useMemo`) | 🟡 | baixo | `CaptionText.tsx:101`, `ComplexityChart.tsx:294` |
| 7 | **Nome de `delay` divergente** (`delayIn`/`titleDelay`/`at`/`delay`) — atrito de API nº 1 | 🟡 | médio | vários |
| 8 | **Glow neon hand-rolled** em vez de `fx/neon` — alphas mágicos divergentes | 🟡 | médio | `StampMark`, `BarChart`, `Chromosome`… |
| 9 | **6+ apresentações sem `i18n.ts`/`strings.ts`** (big-o, pgvector, etc.) — viola regra 1 | 🟡 | médio | `presentations/*` |
| 10 | **`zod` usado em runtime sem ser dependência declarada**; `package-lock` dessincronizado | 🟡 | baixo | `package.json` |

---

## 1. Design de API, consistência e reuso

### Alta
- **A1 — `delay` tem 4 nomes** para o mesmo conceito: `delayIn` (`CaptionText.tsx:24`), `titleDelay` (`VideoScene.tsx:21`), `at` (`StampMark.tsx:15`), `delay` (resto). Padronizar em `delay` (entrada) e reservar `at` só para frame de evento (carimbo/quebra).
- **A2 — Glow neon reimplementado à mão** em vez dos helpers `neonText`/`neonBox`/`neonStroke` (`fx/neon.ts:24`): `StampMark.tsx:81`, `GraphNode.tsx:84`, `BarChart.tsx:145,261`, `ComplexityChart.tsx:208`, `Chromosome.tsx:118` — cada um com seu raio/alpha. Rotear todo glow pelos helpers.
- **A3 — `BarChart`/`Chromosome` reimplementam `useSpringIn`+`useStagger` inline** (`BarChart.tsx:118-123,341`; `Chromosome.tsx:125-131`). Extrair `<Bar>`/`<Gene>` consumindo os hooks.
- **A4 — Apresentações antigas refazem `<AnimatedCard>` à mão** (`cap-database-choice/components/TradeoffCards.tsx:46-69`, `DatabaseIconCard.tsx:21-64`) enquanto o irmão `checkout-cap` já usa o componente. Migrar.
- **A5 — CTA final implementado de 3 jeitos** — `CtaScene` existe, mas `algoritmo-genetico/Scene6Cta` e `output-vs-input/Scene5Takeaway` reescrevem o fade-pro-loop. Extrair `useFadeToLoop(sceneLen, dur)`.

### Média
- **M1 — `graph/theme.ts` duplica `palette`/`FONT`/`MONO` verbatim** (`graph/theme.ts:10-24`), e re-exporta `GRAPH_FONT`/`GRAPH_MONO` no barrel → dois nomes públicos para o mesmo valor. Importar de `theme/palette.ts`.
- **M2 — Prop de stagger com 4 nomes** (`nodeStagger`/`geneStagger`/`rowStagger`/`stagger`). Canonizar `stagger`.
- **M3 — Cor de acento dividida** entre `accent`/`color`/`accentColor`. Convenção: `color` = fill literal, `accent` = tint que alimenta glow.
- **M4 — Faltam `useFadeIn`/`useDrawOn`** — o `interpolate(frame,[delay,delay+d],[0,1],clamp)` cru reaparece em 11+ arquivos.
- **M5/M7 — Átomos faltando no kit:** `<BadgeRow>` (grade de `CodeBadge`+stagger, repetida em 6 cenas), `<IconQuoteCard>` (card ícone+título+frase, byte-a-byte em cap/checkout), `buildCarousel(slides)` (dispatch slide+locale copiado em storage-page e output-vs-input).
- **M8 — `style?` solto e inconsistente** — exposto em ~metade dos wrappers, ausente na outra. Definir política única.

### Baixa
- B2 — `Population.tsx:96` usa `indexOf` pós-ordenação (O(n²) + índice errado com duplicados).
- B3 — `AnimatedGraph.tsx:66` faz `throw` em render por edge ref inválido (derruba a composição).
- B5 — `graph-compare/legacy/*` é código morto — deletar.

## 2. Performance (Remotion) e type safety

> Positivo: **0** `Math.random()`/`Date.now()`, **0** `any`/`@ts-ignore` em runtime, fps quase sempre de `useVideoConfig()`.

### Alta
- **P1 — `BTreeDiagram.tsx:81-128`** — `lineProgress`/`splitProgress` só têm `extrapolateRight:'clamp'`; antes do beat extrapolam **negativo** e alimentam `lineY`/`lineX` (sem clamp) → linha/split desenhados fora do nó. Adicionar `extrapolateLeft:'clamp'`.
- **P2 — `CaptionText.tsx:101` mede texto (`fitTextOnNLines`) a cada frame** embora dependa só de props estáveis. `useMemo`. (Componente onipresente + `fitWidth` é regra → custo multiplicado.)
- **P3 — `ComplexityChart.tsx:294` reconstrói todos os SVG paths/frame** (loop de 160 passos × N curvas + `resolveCollisions`). `useMemo` sobre `[curves,width,height,nMax]`.

### Média
- P4 — `output-vs-input/Scene1Hook.tsx:35` `interpolate(split,…)` sem clamp (overshoot de spring vaza `cardGap`).
- P5 — vários `interpolate` sem `extrapolateLeft` em `db-internals` (`HashRing`, `LSMPipeline`, `ClusteredIndex`, `WALFlow`) — opacidade negativa antes do delay.
- P6 — `HashRing.tsx:28-57` recalcula trig dos nós/frame (posições angulares são estáticas → hoistar).
- P7 — `big-o-explainer/InputRow.tsx:62` até 64 `spring()`/frame — extrair item `React.memo`.
- P8/P9 — `BarChart.tsx:303` `Math.max(...spread)`/frame; `Population.tsx:95` `ordered`/`eliteIds`/`delays` recomputados/frame → `useMemo`.

### Baixa
- P10 — `SequenceBuilder.tsx:41` `as ResolvedEntry[]` mascara shape; tipar `buildTimeline` genérico.
- P11 — `SequenceBuilder.tsx:40` `fps=30` hardcoded (ler de `useVideoConfig`).
- P12 — `ComplexityChart.tsx:286` `as ComplexityKey` explode se `curves` vazio → fallback `?? 'O(n)'`.

## 3. Legibilidade, robustez visual e i18n

### Alta
- **L1 — ReelFrame distorce todos os Reels ~12,6%** (`ReelFrame.tsx:40` + composições `AbsoluteFill` esticam para a faixa 1520). Círculos viram elipses, glow deforma. Centralizar conteúdo 1080×1350 sem stretch, ou `transform: scale` uniforme com respiro.
- **L2 — `BarChart` formata em `pt-BR` fixo** (`BarChart.tsx:68,72`) — usado em peças i18n. Prop `locale`/`formatValue`.
- **L3 — `big-o Scene4Payoff.tsx:16` hardcoda `pt-BR`** no número-payoff (o beat mais importante).
- **L4 — `big-o-explainer` sem nenhuma camada de strings** — texto 100% hardcoded, composição publicável. Viola regra 1.
- **L5 — `pgvector-vs-milvus` sem `i18n.ts`** e ainda usa `fitWidth` (falsa sensação de i18n-ready). Plugar `useStrings`.

### Média
- L6 — Fontes 12–14px em canvas 1080px (conteúdo, não decoração): `ClusteredIndex.tsx:115`, `DivergentNodes.tsx:42`, `BruteForceGraph.tsx:51`. Piso ~18px.
- L7 — `CodeBadge.tsx:58` `whiteSpace:nowrap` estoura com `value` traduzível mais longo. Prop `fitWidth`/`maxWidth`.
- L8 — 4 apresentações já publicadas sem strings file (algoritmo-genetico, checkout-cap, cap-database-choice, db-internals).
- L9 — Glow `neon` sobre texto pequeno (`<body` 36px) reduz contorno. Limitar `neon` a fontes ≥48px / `intensity≤0.5`.

### Baixa
- L10 — `#aab2c0` sobre `#111318` em ≤20px perto da vinheta do `FilmGrain` perde contraste.
- L12 — scanline/grid do `SceneBackground` cruzam texto sem wrapper `zIndex:1` (gotcha já documentado).

## 4. Documentação, tooling e testes

### Alta
- **T1 — Zero testes.** Adicionar Vitest e cobrir o núcleo puro frame-locked: `buildTimeline`/`totalFrames` (fixtures já no JSDoc), `ringLayout`/`columnsLayout`, `defineStrings`/`INTL_LOCALE`, `neonIntensity`.
- **T2 — Gate não enforçado e vermelho agora.** `npm run format` para zerar os 11 arquivos; adicionar husky+lint-staged **ou** GitHub Action (`npm ci && npm run check`).
- **T3 — `zod` em runtime sem ser dependência declarada** (`locale.ts`, ambos `Carousel.tsx`). `npm i zod`.

### Média
- T4 — `package-lock.json` dessincronizado (`npm ci --dry-run` quer +43 pacotes). Regenerar e commitar.
- T5 — `BigOExplainerVideo` e `graph-compare` registrados no Root mas ausentes do CLAUDE.md.
- T6 — `tsconfig` em `strict` mas sem `noUncheckedIndexedAccess`/`noImplicitReturns`/`noFallthroughCasesInSwitch` (relevante pra acessos `scenes[i]`/`timeline[last]`).
- T7 — `skipLibCheck:true` + `@types/react` 18 vs 19 latente.
- T8 — `scripts/` (publish-postiz, gen-music…) fora do lint.

### Baixa
- T9 — Convenções obrigatórias (i18n/neon/música) sem verificação automatizada → `scripts/lint-presentations.mjs` que falha pasta nova sem `i18n.ts`+`AudioTrack`.
- T10 — `COMPONENTS.md` não lista `INTL_LOCALE` (exportado/usado).
- T11 — Sem `engines.node` (scripts usam `--env-file`, Node ≥20).
- T13 — `no-explicit-any` como `warn` — base já em zero, promover a `error` trava regressão de graça.

---

## Sequência sugerida (ROI decrescente)

1. **Quick wins (1 sessão):** `npm run format`; `npm i zod` + regen lock; `BarChart` locale; `extrapolateLeft` no `BTreeDiagram`; `no-explicit-any: error`.
2. **Enforcement:** husky+lint-staged ou CI mínimo + Vitest no núcleo puro.
3. **ReelFrame** sem distorção (afeta todo Reel publicado).
4. **Adoção do kit:** unificar `delay`, rotear glow por `fx/neon`, `useMemo` em `CaptionText`/`ComplexityChart`, extrair `<BadgeRow>`/`<IconQuoteCard>`/`buildCarousel`/`useFadeToLoop`.
5. **i18n do legado:** `strings.ts`/`i18n.ts` para big-o, pgvector e demais.

---

# Parte B — Pesquisa externa (tendências 2025-2026)

> Deep-research com verificação adversarial (105 agentes, 23 fontes, 25 claims
> verificadas → 15 confirmadas / 10 refutadas). Só uso findings que sobreviveram
> ao voto. Fontes primárias: docs Remotion/Vitest/Postiz e estudo Buffer (52M+ posts).

## B1. Engenharia de render (fontes primárias — confiança alta)

- **Glow é o gargalo nº 1 de render sem GPU.** Doc oficial Remotion: CSS acelerado por GPU (`box-shadow`, `text-shadow`, `filter`, `blur`) é o maior custo de render em compute sem GPU — exatamente o WSL2 daqui. **Cruza com A2/L9 da auditoria interna:** disciplinar o glow não é só legibilidade, é tempo de render. Ação: rotear todo glow por `fx/neon` (já recomendado) e medir o custo de cada variante.
- **JPEG, não PNG.** PNG é mais lento e só necessário para vídeo transparente (nunca é o caso). Confirmar que os renders usam o default JPEG.
- **`renderMedia()` > `renderFrames()+stitch`.** API mais nova, mais rápida e mais simples. Garantir que qualquer caminho programático use `renderMedia`.
- **Calibrar `--concurrency` com `npx remotion benchmark`.** Default é metade das threads; "alto demais e baixo demais são contraproducentes". Como renderizamos N composições × 3 locales repetidamente, rodar o benchmark uma vez no host e fixar o melhor valor tem ROI direto.

## B2. Determinismo e CI (fontes primárias — confiança alta)

- **`Math.random()`+`useState` é anti-pattern no Remotion** — quebra no render (instâncias paralelas divergem); usar `random(seed)` do Remotion. **A auditoria interna já confirmou 0 usos de `Math.random()`** — estamos compliant. Ação barata: adicionar a regra do ESLint plugin do Remotion ao `/check` pra travar regressão (cruza com T13).
- **Golden-frame / snapshot test em CI é best practice** para vídeo gerado por código (determinístico por construção). **Cruza diretamente com T1/T2** (zero testes). Ação: job de CI que renderiza um still fixo por composição e faz diff de PNG contra baseline commitada.
- **MAS visual diff é frágil a ambiente** (fontes, GPU, headless, versão de browser) → fixar **um Docker** (Chromium + fontes pinados) como ambiente canônico de render+golden-test. Resolve de quebra a dor recorrente do WSL2 (`libnspr4.so`). Cruza com T5 (browser WSL2).

## B3. Formato e distribuição (estudo Buffer 52M+ posts — confiança alta)

- **No LinkedIn, carrossel-PDF é o formato de maior engajamento de todas as plataformas:** mediana 21,77% (196% acima de vídeo). **Valida fortemente o padrão "duas peças, um conceito".** Ação: tratar o carrossel-PDF como ativo **primário** do LinkedIn, não subproduto — publicar staggered do vídeo (já planejado).
- **No Instagram: Reels para alcance, carrossel para profundidade.** Reels alcançam ~2,25× mais gente que imagem única; carrosséis geram ~109% mais engajamento por pessoa alcançada que Reels. São funções diferentes — medir Reel por alcance e carrossel por saves/comentários, separadamente. (Métrica do Buffer é por impressão → favorece carrossel; "196% mais engajamento" ≠ "196% mais alcance".)

## B4. Retenção (blogs + corroboração direcional — confiança média)

- **Os primeiros ~1,5–3s decidem a distribuição** via skip/swipe-away rate (Instagram confirma "skip rate" como fator top de Reels em disclosure 2026). **Valida nosso "hook invertido"** (dor concreta no frame 0). Manter o conflito visual mais forte no primeiro ~1,5s; evitar abrir com title-card abstrato.
- **Duração ótima varia por tipo:** ~15-30s (snackable), ~25-45s (mini-tutorial com ritmo apertado). **Nossos vídeos (22-34s) estão na faixa validada** — manter. Completion rate pesa mais que duração absoluta → cortar repetição penúltima-cena→conclusão (nossa diretriz 4 já diz isso).

## B5. Publicação (doc oficial Postiz — confiança alta)

- Postiz self-host é viável como backbone: AGPL-3.0, paridade hosted/self-hosted, **REST API pública** (`/public/v1`) + SDK Node + nó N8N. O `publish-postiz.mjs` pode usar a REST API na última milha. **Atenção: self-host limita create-post a 90 req/hora** — respeitar ao agendar o plano de 30 dias em lote.

## B6. Lacunas e claims REFUTADAS (não usar)

- **Legibilidade/tipografia mobile é uma LACUNA de evidência:** *nenhuma* claim da frente de design (px mínimo de fonte, caracteres por linha, max linhas, safe-area) sobreviveu à verificação. Para essa frente, a **auditoria interna (L1, L6, L9, L10) é mais confiável** que a web — guiar por ela, não por números de blog.
- **Refutadas (0-3 / 1-2) — ignorar:** "Reel ótimo 60-90s"; "85% assistido sem som"; "primeiros 3s → 65% mais chance de chegar aos 10s"; "vídeo LinkedIn 3× texto"; regras de "40-60px de fonte" e "30 caracteres/linha". Soam plausíveis, falharam no voto.

## B7. Convergências externo × interno (maior alavanca)

| Tema | Externo (B) | Interno (Parte A) | Ação unificada |
|------|-------------|-------------------|----------------|
| Glow | gargalo nº 1 de render sem GPU | A2 glow hand-rolled, L9 glow fere legibilidade | rotear por `fx/neon` + limitar a fonte ≥48px |
| Testes/CI | golden-frame + Docker pin | T1 zero testes, T2 gate não enforçado | Vitest (núcleo puro) + golden-frame em Docker no CI |
| Determinismo | usar `random(seed)`, ESLint rule | 0 `Math.random()` já | add regra Remotion ao `/check` (trava regressão) |
| Carrossel LinkedIn | maior engajamento de todos | M6 `buildCarousel` copiado | extrair primitivo + investir no carrossel como ativo primário |
| Hook/duração | 1,5s decide; 22-45s ok | diretrizes 1-4 já alinhadas | manter; reforçar corte de repetição |

