# 04 · Batch API

> **Família:** Batch/async · **Origem:** Doc oficial · **Regime:** A (só jobs
> auxiliares) · **Interação com cache:** neutro (empilha) · **Veredito:** ✅
> **PASS — só workload não-interativo**

## O que faz

Jobs assíncronos com desconto fixo. Você abre mão da resposta imediata em troca
de metade do preço.

## Números-âncora (com a condição)

- **−50% em input e output**, SLA **24h** (na prática quase sempre < 1h).
- Anthropic: até **100k req / 256 MB** por batch. OpenAI: até **50k req / 200 MB**.
- **Empilha com cache** → até **~95% off** no melhor caso.

Fontes: `docs.anthropic.com` (batches);
`developers.openai.com/api/docs/guides/batch`.

## Medido × estimado · documentado × claimed

**Documentado** (desconto oficial) · **Documentado**.

## Tem código no LiteLLM?

**Sim** — endpoint beta `/v1/batches` (passthrough Anthropic).

## Como metrificar

`spend`/token vs. síncrono → confirmar o **desconto de 50%**.

## Veredito e quando aplicar

✅ **Aplicar — mas só em workload NÃO-interativo.** Não serve para o loop
interativo do agente (você precisa da resposta na hora). Serve para: geração de
testes em lote, documentação em massa, triagem de issues, eval offline.
**Condição forte:** Regime A, jobs auxiliares.

## Vira post?

**Dia 20 — Vídeo** 🎬 "Batch & trabalho async: a mesma tarefa pela metade do
preço" (−50%). Deixar claro o trade-off: latência por desconto — não é pra tudo.
