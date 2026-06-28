# Legendas LinkedIn — Carrosséis técnicos da "série Copa"

Duas legendas (caption) prontas pra colar no LinkedIn, público = **engenharia/dev**
(tom "diário de engenharia", técnico — não consumidor). Cada uma cita o vídeo-fonte
que originou a série e menciona o Reel/vídeo técnico irmão no canal.

> **Vídeo-fonte da série** (citar nas duas):
> "QUANTO Vale Ver um JOGO da COPA? A FIFA Descobriu, você Não Vai Gostar"
> https://www.youtube.com/watch?v=FoIBk7TBEFU

---

## 1. Carrossel `DynamicPricingCarousel` — "como se constrói um motor de precificação dinâmica"

> Peça irmã do `DynamicPricingVideo`. Cole o texto abaixo como legenda do post do carrossel.

```text
O preço do ingresso saltou de R$ 350 pra R$ 620 entre um refresh e o outro.

Não foi promoção. Não foi bug.

Tem um sistema decidindo isso por request — e dá pra construir um.

Essa série nasceu deste vídeo sobre o preço dos ingressos da Copa 👉 https://www.youtube.com/watch?v=FoIBk7TBEFU

Lá a câmera é do comprador: por que o preço se move, por que existe um pico de receita (a curva P×Q, U invertido), por que preço fixo deixa dinheiro na mesa e a sobra vira lucro do cambista.

Aqui eu viro a câmera pro engenheiro: como você CONSTRÓI o motor que persegue esse preço.

O esqueleto:

→ Preço não é uma coluna gravada numa tabela. É `preço = f(sinais)` rodando a cada request.

→ Os sinais de demanda (fila, estoque, ritmo de venda, tempo até o evento) viram um vetor de features numa janela deslizante.

→ Um loop ajusta P, mede conversão e reestima R = P×Q perseguindo `dR/dP = 0` — o pico de receita.

→ Sem guardrails (piso/teto, passo máximo por intervalo, rate-limit de reprecificação) o preço dispara e o caos vira lucro do cambista.

→ E a arquitetura fecha em: feature store (TTL) → pricing service cacheado → preço servido → lock de preço no checkout com TTL. O preço que você viu é o que você paga, por X minutos.

Esse lock+TTL é o mesmo do outro vídeo da série — a engenharia da venda de ingresso da Copa fecha aí.

O Reel completo deste tema (a intuição, com a curva P×Q animada) está no canal 👉 [LINK DO REEL]

Agora a pergunta de engenharia:

Você botaria em produção uma regra de preço fixa/escalonada (previsível, testável, não vira incidente às 2h da manhã) ou um motor adaptativo (rende mais e mata o cambista, mas exige feature store, observabilidade e guardrails sérios)?

Comenta aí 👇

#engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo #pricing #systemdesign
```

**Dois lados defensáveis (CTA):** regra fixa = simples, determinística, auditável,
fácil de testar e operar × motor adaptativo = maximiza receita e neutraliza o
cambista, mas multiplica a superfície de falha (feature store, observabilidade,
guardrails, máquina de estado).

---

## 2. Carrossel `TicketSalesCarousel` — "como se constrói a venda de ingressos de alta demanda"

> Peça irmã do `TicketSalesVideo`. Cole o texto abaixo como legenda do post do carrossel.

```text
500 mil pessoas no mesmo segundo. 20 mil lugares. ERRO 503.

Todo mundo chegando ao mesmo tempo — e o sistema NÃO pode cair.

Como você constrói isso?

Essa série nasceu deste vídeo sobre o preço dos ingressos da Copa 👉 https://www.youtube.com/watch?v=FoIBk7TBEFU

O vídeo irmão no canal conta o fluxo: o que acontece com o seu pedido atravessando o sistema. Este carrossel é o build sheet — os mecanismos de engenharia que seguram a casa.

A regra de ouro: a multidão nunca toca o estoque.

Você põe uma BORDA entre a demanda e o checkout. O core nunca vê o pico.

Como:

→ Fila virtual com `token bucket` na borda, admitindo N por segundo. O 503 vira "espera", não "caiu".

→ Na disputa por assento, sorteio uniforme em vez de FIFO. FIFO premia quem automatiza a chegada; o sorteio zera a vantagem do bot (p = 1/N pra todo mundo).

→ Comprar 1 assento é uma seção crítica: `acquire lock → reserva com TTL → confirma → libera`. Sem Lock vira overselling; o TTL solta o assento de carrinho abandonado. (É o payoff 10.000 → 1: dez mil disputam, um crava.)

→ Pagamento idempotente: o retry não cobra nem reserva duas vezes. Saída: QR.

Esse mesmo Lock+TTL é o que segura o checkout no outro vídeo da série Copa.

O Reel completo (1 pedido atravessando o 503 → fila → sorteio → lock → QR) está no canal 👉 [LINK DO REEL]

A decisão de design que sempre divide a engenharia:

Você implementaria FIFO (simples, determinístico, auditável, sem mágica) ou sorteio na fila (justo sob bot, mas muito mais máquina de estado pra operar — pool, semente aleatória, observabilidade)?

Comenta aí 👇

#engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo #systemdesign #concorrencia
```

**Dois lados defensáveis (CTA):** FIFO = simples, determinístico, auditável, não
vira incidente de madrugada × sorteio = neutraliza o bot e é mais justo, mas exige
pool, semente aleatória, observabilidade e mais estados pra operar.

---

## Quando publicar (staggered)

- **Não publicar no mesmo dia/feed do Reel irmão** — carrossel rende mais *saves* no
  LinkedIn que vídeo nativo; competir consigo no mesmo feed dilui os dois.
- Publicar **alguns dias depois** do respectivo Reel/vídeo técnico (regra de cadência
  da série: vídeo primeiro como alcance, carrossel depois como ativo salvável).
- Os dois carrosséis também **não devem cair no mesmo dia** entre si — espaçar para não
  saturar o feed com a série Copa. Sugestão: Reel A → +3 dias carrossel A → +3 dias
  Reel B → +3 dias carrossel B (ou intercalar conforme o calendário do plano de 30 dias).
- Respeitar o limite do Postiz (90 requests/hora no create-post) ao agendar em lote.
```
