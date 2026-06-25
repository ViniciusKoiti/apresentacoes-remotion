# Dia 1 — Vídeo (LinkedIn) · Por que a IA cobra mais pela resposta que pela pergunta

> Tema: por que Claude e ChatGPT cobram ~5× mais por token de **output** que de
> **input**. Tom: diário de engenharia, vendor-neutro, só afirma o que é
> verificável (tabela de preço + arquitetura). Contexto pessoal **discreto**:
> cita uma frente de otimização de custo no trabalho, SEM expor empresa, time
> ou número interno.
> Fonte técnica: `docs/tecnicas-reducao-custo/` (eixo de custo) + tabela de preço
> oficial dos provedores.

---

## Texto (post / legenda do vídeo)

Você paga cerca de **5× mais caro** pela resposta de uma IA do que pela sua
pergunta. Mesma quantidade de tokens, preço diferente.

Eu achava que era margem do provedor. Não é — é física do hardware.

No trabalho, fiquei responsável por avaliar formas de reduzir o custo de IA e
medir o que cada uma economiza de verdade. Antes de mexer em qualquer
configuração, fui entender de onde vem a conta — e a primeira surpresa foi essa
assimetria. Ela muda *onde* vale a pena economizar.

Por que a saída custa mais:

**Ler a sua pergunta (input)** o modelo faz de uma vez só. Todos os tokens entram
num único passe, em paralelo. Rápido e barato por token.

**Escrever a resposta (output)** é um token de cada vez. Pra cada palavra nova, o
modelo atravessa a rede inteira de novo — e precisa da palavra anterior pra gerar
a próxima. Não dá pra paralelizar. E o gargalo é a memória: recarrega o modelo a
cada token gerado.

Resumindo: a entrada é **1 passe paralelo**; a saída são **N passes
sequenciais**. A tabela de preço só reflete isso:

• Haiku — $1 in / $5 out
• Sonnet — $3 / $15
• Opus — $5 / $25

Sempre 5×. (OpenAI segue a mesma lógica.)

O que isso muda na prática: cortar 100 tokens de **resposta** economiza o mesmo
que cortar ~500 de prompt. Então o primeiro lugar pra olhar não é o prompt
gigante — é a saída. Peça concisão, baixe o esforço de raciocínio no que é
rotina, limite o tamanho da resposta.

A pergunta é barata. A resposta é onde mora a conta.

Você já tinha reparado que paga mais pelo output? Onde você corta primeiro?

#engenhariadesoftware #LLM #FinOps

---

## Roteiro do vídeo (≈22s, 4:5, 30fps)

Identidade dark/mono (`src/lib/theme/palette.ts` — ciano=input, vermelho/âmbar=
output). Ator: **1 request** que se divide em pergunta (barata) e resposta (cara).

| Cena | Frames | Tela |
|------|--------|------|
| 1 — Hook invertido | 0–105 (0–3,5s) | Card **"1 request"** se parte em **PERGUNTA (input)** e **RESPOSTA (output)**. Em cima de cada um, um `$` em count-up: input para pequeno, output cresce **5×** maior. `<NeonText>` acende em **"5×"**. Sub: *"mesmos tokens, preço diferente"*. |
| 2 — Input = 1 passe paralelo | 105–270 (3,5–9s) | Os tokens da pergunta entram **todos juntos** numa única seta (paralelo). Rótulo: *"ler: 1 passe, tudo de uma vez"*. Sensação de barato/rápido. |
| 3 — Output = N passes sequenciais | 270–480 (9–16s) | Os tokens da resposta saem **um por vez**, e a cada token uma animação rápida "atravessa a rede inteira" de novo (`<AnimatedGraph>` pulsando por token). Rótulo: *"escrever: 1 token por vez · sequencial · limitado por memória"*. Sensação de caro. |
| 4 — A tabela confirma | 480–600 (16–20s) | `<BarChart>` input × output nos 3 tiers (Haiku/Sonnet/Opus). As 3 barras de output são exatamente 5× as de input. Selo discreto **"tabela oficial"** — não "−80%!". |
| 5 — Takeaway + CTA | 600–660 (20–22s) | Frase: *"A resposta é onde mora a conta. Corte a saída primeiro."* Fade pro fundo (loop). Pergunta na legenda, não na tela. |

**Áudio:** reusar/transformar faixa calma existente (regra do projeto); sem
narração — os números na tela falam. Fade pro fundo nos últimos frames.

**Componentes do kit:** `useCountUp` (os $ subindo), `<BarChart>` (cena 4),
`<NeonText>` (o "5×"), `<AnimatedGraph>` (cena 3, o passe por token),
`<CodeBadge>` (preços em mono).

---

## Nota editorial — o contexto pessoal

Mantido **discreto e genérico** de propósito: *"peguei no trabalho uma frente de
otimização de custo de IA"*. Sem nome de empresa, sem time, sem número interno,
sem "estamos gastando demais". Isso entrega a motivação real (por que fui
pesquisar) **sem** expor o trabalho ou a equipe pelo engajamento. A credibilidade
vem do conteúdo técnico verificável, não de vazar bastidor.
