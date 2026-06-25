# 13 · Caching semântico (LiteLLM)

> **Família:** Alavanca LiteLLM · **Origem:** Doc LiteLLM · **Regime:** A ·
> **Interação com cache:** n/a (risco de hit errado) · **Veredito:** 🛑 **RISCO
> ALTO em código**

## O que faz

Cacheia requests **semanticamente similares** (não byte a byte) — se a nova
pergunta "parece" com uma já respondida, devolve a resposta cacheada.

## Números-âncora (com a condição)

- Tipos `redis-semantic` / `qdrant-semantic`; `similarity_threshold` default
  **0,8** (precisa **0,9+** para conversa, senão erra).
- Latência extra **~8ms**.
- **Hit-rate / economia para código: NÃO VERIFICADO.**

Fonte: `docs.litellm.ai/docs/proxy/caching`.

## Medido × estimado · documentado × claimed

**Não verificado para código** · **Documentado** (a feature) / **não-verificado**
(o ganho).

## Tem código no LiteLLM?

**Sim** — config + embedding model.

## 🛑 O risco

Um **hit semântico errado** devolve a resposta de **outra** pergunta parecida — em
código, isso **introduz bug** (devolve o diff de outra tarefa). O ganho de custo
não compensa o risco de corromper a saída. Em prosa o erro é tolerável; em código
é veneno.

## Como metrificar

Log de cache hits — **mas o que importa é a taxa de hit ERRADO**, que é cara de
medir e perigosa de errar.

## Veredito e quando aplicar

🛑 **Não aplicar em código.** Risco alto, ganho não verificado. Talvez sirva para
respostas de FAQ/prosa repetitiva — nunca para geração de código no loop do
agente.

## Vira post?

**Dia 25 — Vídeo** "Quando NÃO usar" / item do checklist como **anti-padrão**:
*"cache que devolve a resposta 'parecida' — ótimo pra FAQ, veneno pra código."*
Ensina a diferença entre cache exato (seguro) e semântico (arriscado).
