# 03 · Seleção de tier de modelo

> **Família:** Seleção de modelo · **Origem:** Doc oficial · **Regime:** A ·
> **Interação com cache:** neutro por sessão / **quebra intra-sessão** ·
> **Veredito:** ✅ **PASS (alavanca forte)**

## O que faz

Haiku/mini para rotina; Opus/Sonnet para raciocínio. Casar a dificuldade da
tarefa com o tier do modelo é a alavanca de maior amplitude de custo.

## Números-âncora (com a condição)

Preço por MTok (in/out):

- **Opus 4.8** — **$5 / $25**
- **Sonnet 4.6** — **$3 / $15**
- **Haiku 4.5** — **$1 / $5**

→ Spread de **5× a 25×** entre tiers. Multiplicador **1,1×** US-only.
Fonte: `platform.claude.com/docs/about-claude/pricing`.

## Medido × estimado · documentado × claimed

**Estimado** (math de tabela) · **Documentado**. O preço é fato; o ganho real
depende de quanto do seu trabalho é "rotina" (cabe no Haiku) sem perder
qualidade.

## Tem código no LiteLLM?

**Não** — é config do OpenCode por **agente/comando** (escolher o modelo certo
por tipo de tarefa). LiteLLM só roteia/mede.

## Como metrificar

`model` + `spend` por request → **custo/tarefa por tier**. Compare a mesma tarefa
resolvida em Haiku × Sonnet × Opus (custo **e** taxa de retrabalho).

## ⚠️ Interação com o cache

**Quebra intra-sessão:** trocar de modelo no meio de uma sessão **esfria o cache**
do modelo anterior (cada modelo tem seu prefixo cacheado). Trocar de tier *entre*
tarefas é neutro; trocar *dentro* da mesma sessão pode anular o ganho do cache.

## Veredito e quando aplicar

✅ **Aplicar — é a alavanca mais forte.** Roteie por tipo de tarefa (lint/rename
→ Haiku; design/debug difícil → Sonnet/Opus), não no meio da mesma sessão.

## Vira post?

**Dia 15 — Vídeo** 🎬 "Tarefa trivial não precisa do modelo mais caro" —
`<BarChart>` Haiku × Sonnet × Opus na mesma tarefa. CTA: "Haiku no trivial ou
Sonnet em tudo?".
