# 01 · Instrumentação de spend (LiteLLM)

> **Família:** Alavanca LiteLLM · **Origem:** Doc LiteLLM · **Regime:** A+B ·
> **Interação com cache:** n/a (habilita a medição) · **Veredito:** ✅ **PASS —
> pré-requisito de tudo**

## O que faz

Tags, budgets e logs que tornam **todo o resto metrificável**. Sem isso você está
chutando — e a regra da pesquisa é "medir antes de chutar". É o primeiro passo do
fluxo: nenhuma outra técnica desta base pode ser *provada* sem spend logs.

## Números-âncora (com a condição)

Os spend logs do LiteLLM expõem por request/key/team/tag:

- `spend`, `prompt_tokens`, `completion_tokens`, `api_requests`
- `request_tags` (pra fatiar custo por tarefa/projeto)
- `cache_read_input_tokens` / `cache_creation_input_tokens` (prova o cache)
- header de resposta `x-litellm-response-cost`

Fonte: `docs.litellm.ai/docs/proxy/cost_tracking`.

## ⚠️ Bugs conhecidos (medir com ceticismo)

- **#9812** — cache write contado **2×**.
- **#11789** — cache read aparecendo como input em **streaming** (~**10× errado**).
- **#27191** — endpoints **OpenAI-compat** não somados ao total.

→ Ao reportar economia, **confira o cálculo manualmente** nos primeiros dias;
não confie cegamente no agregado enquanto esses bugs existirem.

## Medido × estimado · documentado × claimed

**Documentado** (feature oficial) — mas com bugs conhecidos e abertos. O dado é
real, a soma pode estar errada nos casos acima.

## Como metrificar

É a própria métrica: **spend logs por key/team/tag**. Defina uma tag por tarefa
(ex.: `task:fix-bug-123`) → custo por tarefa cai direto no log.

## Veredito e quando aplicar

✅ **Aplicar primeiro, sempre.** É a fundação. Toda alavanca seguinte se prova
(ou se desmente) com esses números.

## Vira post?

**Dia 19 — Texto** "Como eu meço o custo por tarefa do agente (sem dashboard
caro)". Também ancora a Semana 3 inteira: todo número de "−X%" dos outros posts
sai daqui. Hook honesto: *"antes de cortar custo, eu precisei conseguir VER o
custo — e o medidor tinha 3 bugs."*
