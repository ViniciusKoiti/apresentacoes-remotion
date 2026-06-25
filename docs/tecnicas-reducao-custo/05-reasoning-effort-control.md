# 05 · Reasoning effort control

> **Família:** Outras · **Origem:** Doc oficial + paper · **Regime:** A ·
> **Interação com cache:** neutro · **Veredito:** ✅ **PASS (config simples)**

## O que faz

Reduz o esforço de raciocínio em tarefas rotineiras. Menos "pensamento" interno
→ menos tokens de output (reasoning tokens contam como output, o lado caro).

## Números-âncora (com a condição)

- **GPT-5 high usa 23× mais tokens que minimal** (Artificial Analysis).
- **GPT-5 Low $0,002 vs High $0,012/questão** oftalmo (**6×**, arXiv 2508.09956).
- **High-high gasta 4–5×** para um ganho de apenas **2–5 pts** (arXiv 2511.18649,
  CSAT math).

→ Condição: medidas de **turno único**, domínios de questão/raciocínio. O ganho
marginal do effort alto é pequeno na maioria das tarefas rotineiras.

## Medido × estimado · documentado × claimed

**Medido** (turno único) · **Documentado**.

## Tem código no LiteLLM?

**Não** — é config: `reasoningEffort` (OpenAI) / `thinking.budgetTokens`
(Anthropic) no config do agente.

## Como metrificar

`output_tokens` **incluindo `reasoning_tokens`** por request, antes/depois de
baixar o effort.

## Veredito e quando aplicar

✅ **Aplicar.** Default baixo/médio para tarefas rotineiras; reserve `high` para
debug difícil / design. É o "botão de custo que ninguém usa".

## Vira post?

**Dia 16 — Carrossel-PDF** "effort low/medium/high: o botão de custo que ninguém
usa". `<CodeBadge>` com `effort:"low"`. Número de abertura: **23×** entre minimal
e high.
