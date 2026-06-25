# 07 · Step / loop cap

> **Família:** Controle de iterações · **Origem:** Doc OpenCode · **Regime:**
> A+B · **Interação com cache:** neutro · **Veredito:** ✅ **PASS (baixo risco)**

## O que faz

Limita o número de iterações (steps) do agente. Um agente que entra em loop ou
"persegue o rabo" pode gastar dezenas de steps caros — o cap é uma rede de
segurança de custo.

## Números-âncora (com a condição)

- Campo **`steps`** por agente no OpenCode (`maxSteps` deprecado).
- Contexto de escala: **SWE-bench ~48.400 tokens/issue** em dezenas de steps;
  **tokens/tarefa variam até 30×**. → É exatamente essa variância de 30× que o
  cap protege contra (a cauda longa de tarefas que descontrolam).

Fontes: `opencode.ai/docs/agents`; `augmentcode.com`.

## Medido × estimado · documentado × claimed

**Medido** (o contexto de escala) / **config** (o mecanismo) · **Documentado** o
mecanismo / **Claimed** o contexto.

## Tem código no LiteLLM?

**Não** — config do OpenCode.

## Como metrificar

**`api_requests` por tarefa** — a métrica mais limpa (cada step ≈ um request).
Tarefa com cauda anormal de requests = candidata a cap.

## Veredito e quando aplicar

✅ **Aplicar — baixo risco.** Defina um teto de steps por agente. Não economiza
no caso médio; **corta a cauda cara** (a tarefa que ia rodar 80 steps à toa).

## Vira post?

Item de checklist (Dia 26) e bom gancho para o **Dia 25 — Vídeo** "Quando NÃO
usar agente" (a tarefa que vira loop infinito caro). Número: **até 30×** de
variância entre tarefas.
