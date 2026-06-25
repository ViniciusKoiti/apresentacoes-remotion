# 08 · Dieta de prompt / tools

> **Família:** Otimização de prompt · **Origem:** Vendor blog · **Regime:** A ·
> **Interação com cache:** ajuda (encolhe o prefixo estável) · **Veredito:** ✅
> **PASS (cuidado: números de vendor)**

## O que faz

Remove tools não usadas e encolhe o system prompt / `AGENTS.md`. Cada definição
de tool é carregada em **toda** chamada — cortar as inúteis encolhe o prefixo
estável (e, de quebra, melhora o cache).

## Números-âncora (com a condição) — ⚠️ números de vendor

- **~200–300 tokens por definição de tool**, carregados em toda chamada.
- Filtrar **25 → 4 tools = ~84% de redução** nos tokens de definição (mindstudio,
  **CLAIMED**).
- Anthropic: workflow **150k → 2k tokens** via code execution (**~98,7%**) —
  **mas isso é mudança de arquitetura, não consumo direto.** Não vender como
  "dieta de prompt".

## Medido × estimado · documentado × claimed

**Estimado/Claimed** · **Claimed**. → Trate os percentuais como ilustrativos;
**meça o seu** antes de publicar número.

## Tem código no LiteLLM?

**Não** — config de tools/permission por agente (OpenCode).

## Como metrificar

`input_tokens` (do prefixo) por chamada, antes/depois de cortar tools/encolher o
system.

## Veredito e quando aplicar

✅ **Aplicar — com ceticismo nos números.** Cortar tools que o agente nunca usa é
ganho real e ajuda o cache. Mas **não cite o 84% / 98,7%** como se fossem seu
resultado — são de vendor. Cite "meça quantos tokens suas tool defs custam".

## Vira post?

**Dia 14 — Texto** ou item do checklist (Dia 26). Hook honesto: *"toda chamada
carrega TODAS as suas tools — inclusive as que o agente nunca usa."* Lição sobre
desconfiar de número de vendor.
