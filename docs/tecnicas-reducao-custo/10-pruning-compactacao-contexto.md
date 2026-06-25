# 10 · Pruning / compactação de contexto

> **Família:** Gestão de contexto · **Origem:** Vendor blog + OpenCode ·
> **Regime:** B · **Interação com cache:** **quebra** (muda o prefixo → invalida
> cache) · **Veredito:** 🟡 **PARCIAL (medir custo líquido)**

## O que faz

Corta histórico antigo / sumariza turns para encolher o contexto numa sessão
longa. O OpenCode já faz nativamente (o `prune` protege as últimas 2 turns).

## Números-âncora (com a condição)

- **22,7% de economia de tokens** (14,9M → 11,5M) comprimindo a cada **10–15 tool
  calls**.
- **40–60% dos tokens de tool result são removíveis sem perda.**

→ **Condição:** loop SWE-bench (augmentcode, **CLAIMED**, sem repo público).

## Medido × estimado · documentado × claimed

**Medido/Claimed** (vendor) · **Claimed** (sem repo público).

## Tem código no LiteLLM?

**Não** — compaction é nativo do OpenCode.

## ⚠️ Interação com o cache — o pulo do gato

**Quebra o cache:** compactar **muda o prefixo** → o `cache_read` da próxima
chamada vai a zero. Você economiza tokens de input *brutos* mas pode **perder o
desconto de 90% do cache** no prefixo que sobrou. → O ganho de 22,7% pode virar
**prejuízo líquido** se você compacta cedo demais.

## Como metrificar

**Custo LÍQUIDO por tarefa** = economia de tokens − perda de `cache_read`. Esta é
a métrica que importa, não a contagem bruta de tokens.

## Veredito e quando aplicar

🟡 **Parcial — medir o custo líquido.** Compacte **raramente** (a cada muitas tool
calls, não cedo), e meça se o cache miss não comeu o ganho. Em sessão muito longa
vale; em sessão curta, o cache vence.

## Vira post?

**Dia 17 — Vídeo** 🎬 "Sessão longa? compaction corta o contexto sem perder o
fio" — **com a ressalva do cache** (o post honesto: compactar cedo demais custa
MAIS). `<AnimatedGraph>` mostrando o prefixo mudando e o cache esfriando.
