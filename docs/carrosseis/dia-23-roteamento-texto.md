# Dia 23 — Texto (LinkedIn) · Roteamento por dificuldade

> Fonte: `docs/tecnicas-reducao-custo/11-roteamento-por-dificuldade.md`.
> Tom: diário de engenharia, vendor-neutro, lidera pela descoberta negativa,
> só afirma o que foi medido. Sem CTA de funil, sem hashtag stuffing.

---

"Roteamento automático corta 85% do custo da sua IA."

Li isso em três lugares antes de testar. O número é real — e mesmo assim não
serve pro meu caso. Por quê:

Roteamento por dificuldade é a ideia de um porteiro que olha cada pedido e manda
os fáceis pro modelo barato e os difíceis pro caro. O paper do RouteLLM mediu
**>85% de redução de custo** mantendo 95% da performance do GPT-4. Sólido.

Aí eu fui ler a letra miúda.

O benchmark era MT-Bench, MMLU, GSM8K — tudo **turno único**: uma pergunta, uma
resposta, fim. Meu caso é um agente de código rodando dezenas de passos na mesma
tarefa. Coisa diferente.

E o porteiro quebra nesse cenário. Pra rotear, ele precisa saber a dificuldade
ANTES de tentar. Num loop de código você não sabe: a tarefa que parecia trivial
vira um debug de duas horas no terceiro passo. Existe até paper sobre isso
(SWE-Protege) — o sinal de dificuldade por passo, em código, é "ill-posed".
Mal-definido.

Tem um segundo custo escondido: toda vez que o porteiro troca de modelo, o cache
do modelo anterior esfria. Num loop multi-turno, o que você economiza roteando
pode ser comido reaquecendo cache.

Veredito: não rejeitei a técnica. Marquei como **não verificada pro meu caso**.
Virou experimento, não recomendação — e a métrica que vou medir não é só custo,
é a **taxa de roteamento errado** (mandar o difícil pro barato e pagar
retrabalho).

A regra que levo: "−85%" sem a condição ao lado é marketing. Com a condição, é
engenharia.

Você roteia modelo por dificuldade em código? Como mede o roteamento errado?

#engenhariadesoftware #LLM #FinOps
