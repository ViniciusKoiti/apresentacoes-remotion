# 02 · Prompt caching de provider

> **Família:** Caching · **Origem:** Doc oficial Anthropic/OpenAI · **Regime:**
> A+B · **Interação com cache:** é o próprio cache (ajuda) · **Veredito:** ✅
> **PASS**

## O que faz

Reusa o prefixo estável do prompt; o provider cobra o *cache read* muito mais
barato. Em sessões agentic (que reenviam um system prompt + histórico grande a
cada passo) o prefixo se repete muito → economia direta.

## Números-âncora (com a condição)

- **Anthropic:** cache read = **0,10× do input (90% off)**. Cache write:
  **1,25×** (TTL 5 min) ou **2,0×** (TTL 1 h).
- **OpenAI:** **50% off automático** em prompts **> 1024 tokens** (sem config).

Fontes: `platform.claude.com/docs` (prompt-caching);
`openai.com/index/api-prompt-caching`.

## Medido × estimado · documentado × claimed

**Estimado** a partir da tabela de preço oficial · **Documentado**. O desconto é
contratual; o ganho real depende da sua taxa de reuso de prefixo.

## Tem código no LiteLLM?

**Sim** — `cache_control_injection_points` no `config.yaml` (Anthropic). No
OpenAI é **automático**.

## Como metrificar

`cache_read_input_tokens > 0` **e** queda do custo de input por turno. Se o cache
read está zerado, o prefixo não está batendo byte a byte (ver técnica 14/10 —
qualquer coisa que reescreve o prefixo zera isto).

## Veredito e quando aplicar

✅ **Aplicar.** É a maior alavanca "de graça" — não muda a qualidade, só o preço.
Pré-condição: prefixo estável (system prompt e contexto no **começo**, partes
voláteis no fim).

## Vira post?

**Dia 13 — Vídeo** 🎬 "Seu agente relê o projeto inteiro a cada passo — e você
paga por isso". `useCountUp` com o $ caindo quando o cache liga. Par com o **Dia
14 — Texto** "Liguei cache e não economizei. O vilão era um `datetime.now()`"
(invalidador silencioso — qualquer byte volátil no prefixo).
