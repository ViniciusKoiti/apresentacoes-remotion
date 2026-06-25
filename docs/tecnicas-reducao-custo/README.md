# Técnicas de redução de custo em agentes de IA na CLI

Base de conhecimento da pesquisa real: **avaliar técnicas de redução de custo de
tokens em agentes de IA no terminal e quantificar o ganho.** Fonte primária:
`docs/tecnicas_reducao_custo (1).xlsx` (planilha de avaliação). Cada técnica virou
um arquivo aqui — a fonte da verdade, com número-âncora, **condição**, citação e
veredito. Cada arquivo alimenta um post da série
(`docs/plano-conteudo-30-dias-cli-ia.md`, Semana 3 — custo).

> **Stack real avaliado:** **OpenCode** (agente de IA na CLI) + **LiteLLM**
> (proxy: roteamento, cache, e — o mais importante — instrumentação de spend).
> Provedores: Anthropic (Claude 4.x) e OpenAI. Por isso a coluna "tem código no
> LiteLLM?" importa: define o que é um *flip de config* vs. o que exige código
> extra.

## Regra de ouro da pesquisa

**Nunca solte o número sem a condição.** Quase todo ganho publicado vale só num
regime específico — turno único × loop de agente, matemática × código, com cache
× sem cache. Um "−70% de custo" medido em GSM8K de turno único **não** se traduz
pra um loop SWE-bench multi-turno. A planilha é honesta sobre isso; estes
arquivos preservam essa honestidade. Repetir o número sem a condição é como a
série erra.

## Eixos de avaliação (as colunas que definem o veredito)

- **Medido × Estimado** — número de experimento real ou math de tabela de preço?
- **Documentado × Claimed** — tem repo/paper rodável, ou é alegação de vendor?
- **Regime A/B** — **A** = tarefas curtas/turno único · **B** = sessões longas
  (loop de agente). Muita técnica que brilha em A quebra em B.
- **Interação com o cache** — a alavanca **ajuda**, é **neutra**, ou **quebra**
  o cache (reescreve o prefixo → cache miss)? Quebrar cache pode custar mais do
  que a técnica economiza.
- **Como metrificar** — a métrica limpa pra provar o ganho (quase sempre via
  spend logs do LiteLLM).

## Veredito → ordem de adoção (o fluxo)

Os arquivos são numerados pela ordem em que faz sentido adotar:

| # | Técnica | Veredito | Regime |
|---|---------|----------|--------|
| **01** | [Instrumentação de spend (LiteLLM)](01-instrumentacao-spend-litellm.md) | ✅ PASS — **pré-requisito de tudo** | A+B |
| **02** | [Prompt caching de provider](02-prompt-caching-provider.md) | ✅ PASS | A+B |
| **03** | [Seleção de tier de modelo](03-selecao-tier-modelo.md) | ✅ PASS — **alavanca forte** | A |
| **04** | [Batch API](04-batch-api.md) | ✅ PASS — só workload não-interativo | A |
| **05** | [Reasoning effort control](05-reasoning-effort-control.md) | ✅ PASS | A |
| **06** | [Token-efficient tool use](06-token-efficient-tool-use.md) | ✅ PASS | A |
| **07** | [Step / loop cap](07-step-loop-cap.md) | ✅ PASS — baixo risco | A+B |
| **08** | [Dieta de prompt / tools](08-dieta-prompt-tools.md) | ✅ PASS — cuidado: número de vendor | A |
| **09** | [Output budgeting (TALE)](09-output-token-budgeting-tale.md) | 🟡 PARCIAL — só budget fixo | A+B |
| **10** | [Pruning / compactação de contexto](10-pruning-compactacao-contexto.md) | 🟡 PARCIAL — medir custo líquido | B |
| **11** | [Roteamento por dificuldade](11-roteamento-por-dificuldade.md) | ⚠️ NÃO VERIFICADO p/ coding | A |
| **12** | [Single-agent + skills × multi-agent](12-single-agent-skills-vs-multi-agent.md) | ⚠️ NÃO VERIFICADO p/ seu setup | A+B |
| **13** | [Caching semântico (LiteLLM)](13-caching-semantico-litellm.md) | 🛑 RISCO ALTO em código | A |
| **14** | [Prompt compression (LLMLingua)](14-prompt-compression-llmlingua.md) | ❌ FALHA P1 — código extra + quebra cache | A |

## Como cada arquivo vira post

Cada técnica tem o campo **"Vira post?"** mapeando pro dia da série. As de veredito
✅ PASS são os vídeos/carrosséis da Semana 3; as 🟡/⚠️/🛑/❌ rendem os **textos
honestos** ("liguei X e não economizou — eis por quê"), que são o diferencial da
série (Dias 14, 19, 23). A ordem de adoção acima **é** o roteiro do compilado
(Dia 26 — checklist) e do mapa final (Dia 28).
