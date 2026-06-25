# 09 · Output token budgeting (TALE)

> **Família:** Output budgeting · **Origem:** arXiv 2412.18547 · **Regime:** A+B
> · **Interação com cache:** quebra se o budget for dinâmico / neutro se fixo ·
> **Veredito:** 🟡 **PARCIAL (só com budget fixo)**

## O que faz

Instrui o modelo a usar menos tokens de raciocínio — coloca um "orçamento" de
tokens no prompt e pede concisão.

## Números-âncora (com a condição)

- **68,64% de redução média de tokens com < 5% de queda de acurácia.**
- **TALE-EP: −67% tokens, −59% custo.**

→ **Condição crítica:** GPT-4o-mini, **MathBench-College/GSM8K**, raciocínio
matemático CoT — **NÃO é coding.** O ganho não está verificado em loop de agente
de código. Repo rodável: `github.com/GeniusHTX/TALE`.

## Medido × estimado · documentado × claimed

**Medido** (mas fora de domínio: matemática) · **Documentado** (ACL 2025 Findings
+ repo rodável).

## Tem código no LiteLLM?

**Não** — é prompt/skill `.md` com **budget FIXO**.

## ⚠️ Interação com o cache

**Quebra se o budget for dinâmico** (budget variável no prompt = prefixo muda =
cache miss). **Neutro se o budget for fixo** (entra no prefixo estável). →
**Por isso o veredito é parcial:** só vale com budget fixo.

## Veredito e quando aplicar

🟡 **Parcial.** Use só com **budget fixo** (pra não quebrar o cache) e saiba que o
ganho de 68% é de **matemática**, não de código — meça o seu antes de prometer.

## Vira post?

**Dia 19 — Texto** (sua atividade): exemplo honesto de "o paper prometia −68%,
mas era matemática; no meu loop de código o ganho foi X". Diferencial: mostrar
que você **leu a condição do paper**, não só o número da abstract.
