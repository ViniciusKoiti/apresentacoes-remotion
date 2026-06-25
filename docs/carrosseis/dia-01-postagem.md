# Dia 1 — Rascunho da postagem (LinkedIn)

> Peça: vídeo `out/output-vs-input.mp4` (4:5). Legenda pronta pra publicar abaixo.
> Publicar via `npm run publish -- --media out/output-vs-input.mp4 --caption-file docs/carrosseis/dia-01-postagem.md` → cria **rascunho** (default `draft`).
> (A legenda é tudo abaixo da linha; o cabeçalho não vai pro post.)

---

Você paga cerca de 5× mais caro pela resposta de uma IA do que pela sua pergunta. Mesma quantidade de tokens, preço diferente.

Eu achava que era margem do provedor. Não é — é física do hardware.

No trabalho, fiquei responsável por avaliar formas de reduzir o custo de IA e medir o que cada uma economiza de verdade. Antes de mexer em qualquer configuração, fui entender de onde vem a conta — e a primeira surpresa foi essa assimetria. Ela muda onde vale a pena economizar.

Por que a saída custa mais:

Ler a sua pergunta (input) o modelo faz de uma vez só — todos os tokens entram num único passe, em paralelo. Rápido e barato por token.

Escrever a resposta (output) é um token de cada vez. Pra cada palavra nova, o modelo atravessa a rede inteira de novo e precisa da palavra anterior pra gerar a próxima. Não dá pra paralelizar. E o gargalo é a memória: recarrega o modelo a cada token gerado.

Resumindo: a entrada é 1 passe paralelo; a saída são N passes sequenciais. A tabela de preço só reflete isso:

• Haiku — $1 in / $5 out
• Sonnet — $3 / $15
• Opus — $5 / $25

Sempre 5×. (OpenAI segue a mesma lógica.)

O que muda na prática: cortar 100 tokens de resposta economiza o mesmo que cortar ~500 de prompt. Então o primeiro lugar pra olhar não é o prompt gigante — é a saída. Peça concisão, baixe o esforço de raciocínio no que é rotina, limite o tamanho da resposta.

A pergunta é barata. A resposta é onde mora a conta.

Você já tinha reparado que paga mais pelo output? Onde você corta primeiro?

#engenhariadesoftware #LLM #FinOps
