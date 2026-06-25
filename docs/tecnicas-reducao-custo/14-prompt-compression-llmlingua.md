# 14 · Prompt compression (LLMLingua)

> **Família:** Compressão externa · **Origem:** `github.com/microsoft/LLMLingua`
> · **Regime:** A · **Interação com cache:** **quebra** (reescreve o prompt →
> cache miss) · **Veredito:** ❌ **FALHA P1 (exige código extra + quebra o cache)**

## O que faz

Comprime o prompt com um **modelo externo** antes de enviar — remove tokens
"redundantes" segundo um modelo menor.

## Números-âncora (com a condição)

- Até **20× de compressão com −1,5 pt** (GSM8K/BBH/ShareGPT, LLaMA-7B → GPT-3.5).
- **LLMLingua-2** mantém até **~14×**.
- Produção típica **4–10×** (TokenMix).

→ **Condição:** QA/raciocínio, **não loop de agente**. Repo rodável.

## Medido × estimado · documentado × claimed

**Medido** (QA/raciocínio; não loop de agente) · **Documentado** (repo rodável).

## Tem código no LiteLLM?

**Sim, mas:** exige um **hook custom obrigatório** = passo extra de engenharia
(rodar um modelo de compressão antes de cada chamada).

## ❌ Por que falha (P1)

Dois golpes que se somam:

1. **Exige código extra** — um hook + um modelo de compressão rodando antes de
   toda chamada (custo de infra + latência + manutenção).
2. **Quebra o cache** — reescrever o prompt muda o prefixo → **cache miss
   garantido**. Você perde o desconto de 90% do cache (técnica 02) para
   economizar tokens brutos. Num setup que já usa cache, isso é **prejuízo
   líquido quase certo**.

→ O cache de provider (técnica 02) entrega o ganho de input **sem** código extra
e **sem** quebrar nada. LLMLingua compete com ele e perde.

## Como metrificar

`input_tokens` antes/depois — **mas sempre medir junto a perda de `cache_read`**,
que é o que mata a técnica.

## Veredito e quando aplicar

❌ **Não aplicar no seu setup.** Faz sentido só onde **não há cache de provider**
e o prompt é gigante e único (não se repete). Para um loop de agente com cache
ligado: contraindicado.

## Vira post?

**Dia 25 — Vídeo** "Quando NÃO usar" como o exemplo didático: *"comprimir o prompt
parece esperto — até você perceber que jogou fora o cache de 90% pra economizar
input."* Ensina que **cortar token bruto ≠ cortar custo** quando há cache.
