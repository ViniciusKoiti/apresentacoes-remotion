# 11 · Roteamento por dificuldade

> **Família:** Roteamento/cascata · **Origem:** arXiv 2406.18665 / 2305.05176 ·
> **Regime:** A · **Interação com cache:** **quebra** (esfria o cache do modelo
> caro) · **Veredito:** ⚠️ **NÃO VERIFICADO para coding multi-turno**

## O que faz

Classifica a dificuldade da tarefa e roteia para o modelo barato vs. caro
automaticamente (um "router" decide por request).

## Números-âncora (com a condição)

- **RouteLLM:** **> 85% de redução de custo** no MT-Bench mantendo 95% da perf do
  GPT-4. Router `mf`: 95% da perf com **26% das chamadas** indo ao GPT-4
  (~**48% mais barato**).
- **FrugalGPT:** até **98% de redução**.

→ **Condição decisiva:** **TURNO ÚNICO** (MT-Bench/MMLU/GSM8K/QA). **NÃO é coding
multi-turno.** O paper SWE-Protege (2602.22124) mostra que o sinal de dificuldade
**per-step em coding é ill-posed** — você não sabe a dificuldade antes de
tentar.

## Medido × estimado · documentado × claimed

**Medido** (fora de domínio: turno único) · **Documentado** (repos:
`lm-sys/RouteLLM`, FrugalGPT) / **não-verificado para coding.**

## Tem código no LiteLLM?

**Sim** — callback/auto-router custom.

## ⚠️ Interação com o cache

**Quebra:** alternar de modelo **esfria o cache do modelo caro** (ver técnica 03).
Num loop multi-turno isso pode anular o ganho do roteamento.

## Como metrificar

**Custo/tarefa + taxa de retrabalho (mis-route).** Um roteamento errado que manda
tarefa difícil pro modelo barato gera retrabalho — que pode custar mais que o
roteamento economizou.

## Veredito e quando aplicar

⚠️ **NÃO verificado para o seu caso (coding multi-turno).** A teoria é forte, mas
todos os números são de turno único. **Não adotar como alavanca de produção sem
medir** taxa de mis-route + custo líquido no seu loop. Candidato a experimento,
não a recomendação.

## Vira post?

**Dia 23 — Texto** (sua atividade / ROI): o post mais honesto da série —
*"o roteamento prometia −85%, mas o número era de turno único; no meu loop de
código o sinal de dificuldade não existe antes de tentar."* Diferencia você de
quem só repete a abstract.
