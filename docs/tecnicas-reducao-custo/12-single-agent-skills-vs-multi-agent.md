# 12 · Single-agent com skills × multi-agent

> **Família:** Delegação/arquitetura · **Origem:** arXiv 2601.04748 / 2601.12307
> / 2604.02460 · **Regime:** A+B (homogêneo/sequencial) · **Interação com
> cache:** ajuda (1 janela compartilha o KV cache; subagents fragmentam) ·
> **Veredito:** ⚠️ **NÃO VERIFICADO para o seu setup (teoria forte)**

## O que faz

Usa **1 agente com skills** em vez de vários subagentes. Uma única janela de
contexto compartilha o KV cache; subagentes fragmentam o contexto (cada um reabre
seu prefixo).

## Números-âncora (com a condição)

- **Skills paper:** **−53,7% tokens, −49,5% latência**, 3–4 chamadas → 1
  (GPT-4o-mini, GSM8K/HumanEval/HotpotQA).
- **OneFlow:** custo até **~10× menor** (HumanEval **$0,198 → $0,020**,
  GPT-4o-mini) com acurácia igual.
- **Tran & Kiela:** single-agent-skills melhor **sob budget de thinking fixo**
  (Qwen3/DeepSeek/Gemini 2.5).
- **CONTRA:** LangChain mediu **subagents −67% tokens vs. skills** em multi-domínio
  (estimado).

→ **Condição:** modelos baratos, benchmarks acadêmicos, **sem repo público dos 3
papers principais**. E há evidência contrária (LangChain) para tarefas
**multi-domínio**.

## Medido × estimado · documentado × claimed

**Medido** (modelos baratos; sem repo público dos 3 papers) · **Documentado**
(preprints; OneFlow em OpenReview) / **Claimed** (LangChain).

## Tem código no LiteLLM?

**Não** — skills `.md` + 1 agente no OpenCode.

## Interação com o cache

**Ajuda:** 1 janela compartilha o KV cache. Subagents **fragmentam** (cada um tem
prefixo próprio → menos reuso). Esse é o argumento de custo mais sólido a favor.

## Como metrificar

**Custo/tarefa-resolvida + `api_requests` + `cache_read`** comparando 1 agente +
skills × orquestrador + subagents na mesma tarefa.

## Veredito e quando aplicar

⚠️ **NÃO verificado para o seu setup.** Teoria forte (e o argumento de cache faz
sentido), mas: papers sem repo, benchmarks fora do seu domínio, e evidência
contrária em multi-domínio. **Regra prática emergente:** single-agent+skills para
trabalho **homogêneo/sequencial**; multi-agent quando os domínios são realmente
**independentes** (aí a fragmentação de cache se paga em paralelismo).

## Vira post?

**Dia 22 — Vídeo** 🎬 "Um orquestrador, vários agentes: review em dimensões
paralelas" — **com o trade-off de cache explícito**. Par honesto com a teoria
single-agent. `<AnimatedGraph>` 1 janela (cache quente) × N subagents (frios).
