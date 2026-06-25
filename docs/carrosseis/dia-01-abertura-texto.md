# Dia 1 — Abertura da série (LinkedIn)

> Manifesto da série. Tom: diário de engenharia, vendor-neutro, lidera pela
> descoberta negativa, só afirma o que foi medido. Serve como **texto
> publicável** e como **roteiro do vídeo** (cenas abaixo).
> Fonte: `docs/tecnicas-reducao-custo/` (os 14 arquivos).

---

## Texto (post)

Testei 14 técnicas pra cortar o custo de um agente de IA rodando no terminal.

4 são marketing.

Vou passar o próximo mês mostrando uma por uma: o que mediu de verdade, o que era
número de vendor sem a condição do lado, e o que é melhor você nem tentar.

Três regras que me impus pra essa série não virar propaganda:

→ **Não vendo ferramenta.** As técnicas valem em qualquer agente CLI. Meu banco
de testes foi OpenCode + LiteLLM — isso é contexto, não recomendação.

→ **Só afirmo o que medi.** "Esse paper cortou 68% dos tokens" vira "cortou 68%
— em matemática de turno único, não no meu loop de código". A condição anda
junto com o número. Sempre.

→ **Começo pelo que falhou.** As técnicas que são marketing vêm primeiro, porque
é o que ninguém te conta — e é o que te poupa tempo.

Um spoiler do que achei:

A maior economia não veio de nenhuma técnica esperta. Veio de uma coisa chata:
medir. Enquanto eu não conseguia VER o custo por tarefa, todo "corte" era chute.
(E o medidor que usei tinha 3 bugs conhecidos — fica pra um post só dele.)

A segunda maior veio de graça: reusar o prefixo que já paguei (cache). Mais
barato, sem mexer numa linha de qualidade.

E a técnica que parecia a mais inteligente — um roteador que manda tarefa fácil
pro modelo barato — foi a que mais me decepcionou no código. Conto por quê no
meio do mês.

Toda semana sobe um andar: o que é → o que economiza de verdade → o que é
marketing → como provar o ROI.

Qual dessas você já tentou — e se arrependeu?

#engenhariadesoftware #LLM #FinOps

---

## Roteiro do vídeo (≈20s, 4:5) — opcional, mesma copy

Identidade dark/mono (`src/lib/theme/palette.ts`). Ator: o "card de tarefa" da
série (1 tarefa real no terminal, medida em tokens/$).

| Beat | Frames (~) | Tela |
|------|-----------|------|
| 1 — Hook | 0–90 | Texto grande: **"14 técnicas pra cortar custo de IA"**. Embaixo, em vermelho, surge **"4 são marketing"** com `<NeonText>` acendendo na palavra *marketing*. |
| 2 — As 4 regras → vira "3 compromissos" | 90–240 | 3 linhas entrando em stagger: *não vendo ferramenta · só afirmo o que medi · começo pelo que falhou*. `<Focusable>` acende uma por vez. |
| 3 — Spoiler medido | 240–420 | `<BarChart>`: a maior barra é **"medir"** (não uma técnica), 2ª **"cache"**. Selo discreto "medido", não "−90%!". |
| 4 — CTA seco | 420–540 | Pergunta única: *"Qual você tentou e se arrependeu?"* Fade pro fundo (loop). Sem "comenta aí 👇". |

Trilha: reusar/transformar faixa calma existente (ver regra do projeto). Sem
narração — o número na tela fala.
