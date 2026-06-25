# 06 · Token-efficient tool use

> **Família:** Otimização de prompt · **Origem:** Doc oficial Anthropic ·
> **Regime:** A · **Interação com cache:** ajuda · **Veredito:** ✅ **PASS**

## O que faz

Header que reduz os tokens de **output** em tool use (a serialização das chamadas
de ferramenta fica mais enxuta). Nativo nos Claude 4.

## Números-âncora (com a condição)

- **Economia média de 14% em output tokens, até 70%** (doc Anthropic).
- **Teste independente AWS: 14–15% consistente, até 18%.**

→ O número de vendor (até 70%) é o teto otimista; o independente (~14–15%) é o
que esperar na prática. **Use o independente no hook.**

Fonte: `docs.anthropic.com` (token-efficient-tools).

## Medido × estimado · documentado × claimed

**Medido** (incl. teste independente AWS) · **Documentado**.

## Tem código no LiteLLM?

**Talvez** — header `token-efficient-tools-2025-02-19` (verificar passthrough).

## Como metrificar

`completion_tokens` antes/depois em uma sessão com muito tool use.

## Veredito e quando aplicar

✅ **Aplicar** em qualquer fluxo agentic Claude 4 com muitas tool calls — é só
ligar um header, sem trade-off de qualidade. Ganho modesto mas grátis e empilha
com tudo.

## Vira post?

Bom para a Semana 3 como item de **carrossel/checklist** (Dia 26 — "10 cortes,
do fácil ao avançado"): é o corte de menor esforço. Número honesto: **~14–15%**,
não os 70% do vendor.
