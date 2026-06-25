# Plano de conteúdo — 30 dias (tema único)

## Como economizar tokens em aplicações de IA (LLM)

Plano editorial de **1 mês ensinando UM assunto só**: como reduzir o custo de
tokens quando você constrói com LLMs. PT-BR, público dev/engenharia. Nasce do
fato de que **otimizar custo de IA virou responsabilidade de quem desenvolve** —
não é mais só "conta da empresa", é decisão de arquitetura no código.

A cada semana o leitor sobe um andar: **por que tokens custam → como reusar o
que já pagou (cache) → escolher o modelo e o formato certo → controlar contexto e
escala.** Quem acompanhar os 30 dias sai sabendo cortar a fatura de IA sem perder
qualidade.

> **Plataforma:** este plano é **LinkedIn-first** — só o LinkedIn está conectado
> no Postiz hoje. Os formatos são os nativos do LinkedIn (texto storytelling,
> carrossel-PDF, enquete) **+ vídeos curtos** (composições Remotion no feed, 4:5
> ou 16:9). Quando o Instagram for conectado, cada vídeo vira Reel 9:16 sem
> retrabalho (mesma composição dentro de `<ReelFrame>`).

> ⚠️ **Números mudam:** preços e descontos abaixo refletem a referência da API da
> Claude em jun/2026 (skill `claude-api`). **Confira o preço vigente no momento
> de publicar** — a tese ("reuse, escolha o tier, enxugue a saída") não muda, mas
> o número exato sim.

---

## A jornada (4 andares)

1. **Semana 1 — Por que tokens custam.** Token, input × output, a saída é a cara,
   medir antes de chutar.
2. **Semana 2 — Reuse o que já pagou (cache).** Prompt caching, TTL, prefix match
   e os invalidadores silenciosos.
3. **Semana 3 — Modelo e formato certos.** Tiering Haiku/Sonnet/Opus, effort,
   saída enxuta, structured outputs, Batch API.
4. **Semana 4 — Contexto e escala.** Context editing/compaction, RAG vs enfiar
   tudo no prompt, tool search, medir custo em produção.

---

## Fatos-âncora (use nos hooks — confira o preço vigente)

| Alavanca | Número | Fonte/observação |
|----------|--------|------------------|
| **Saída é mais cara que entrada** | output custa **5× o input** no mesmo modelo (ex.: Opus $5 in / $25 out por 1M) | preço por 1M tokens |
| **Cache — leitura** | token em cache custa **~0,1×** o input (≈ **90% mais barato**) | `cache_read_input_tokens` |
| **Cache — escrita** | **1,25×** (TTL 5 min) ou **2×** (TTL 1 h) | break-even: 2 req (5min), 3 req (1h) |
| **TTL do cache** | **5 min** (padrão) ou **1 h** | prefixo precisa bater byte a byte |
| **Batch API** | **−50%** em todo o uso (async, ≤24h, quase sempre <1h) | trabalho não-interativo |
| **Tiering de modelo** | Haiku **$1/$5** · Sonnet **$3/$15** · Opus **$5/$25** (in/out por 1M) | Haiku ≈ 5× mais barato que Opus no input |
| **Medir tokens** | use `count_tokens` da API — **`tiktoken` subconta ~15–20%** (é de outro modelo) | nunca estime no olho |
| **Effort** | `low/medium/high` controla quanto o modelo "pensa" → menos tokens | `output_config.effort` |

---

## Calendário (Dia 1 = segunda-feira · 1 post/dia útil · LinkedIn)

### Semana 1 — Por que tokens custam

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 1 | **Vídeo** 🎬 | "Sua feature de IA tá cara. Você sabe POR QUÊ?" — anatomia de 1 request (input vs output) |
| 2 | Texto | "Recebi uma tarefa nova: cortar a conta de IA. Por onde comecei" (sua atividade, em 1ª pessoa) |
| 3 | Carrossel-PDF | "Token não é palavra: o que você paga em cada chamada (input × output)" — 6 slides |
| 4 | **Vídeo** 🎬 | "A saída custa 5× a entrada" — a peça que mais gente ignora |
| 5 | Enquete | "Você já mediu quantos tokens seu prompt gasta? sim/não" |

### Semana 2 — Reuse o que já pagou (cache)

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 6 | **Vídeo** 🎬 | "90% mais barato repetindo o mesmo prompt" — prompt caching explicado |
| 7 | Carrossel-PDF | "Prompt caching: o que cachear, onde colocar o breakpoint, quando NÃO vale" |
| 8 | Texto | "Liguei cache e não economizei nada. O bug era um `datetime.now()`" (invalidador silencioso) |
| 9 | **Vídeo** 🎬 | "Prefix match: por que 1 byte no começo joga seu cache fora" |
| 10 | Enquete | "Cache de 5 min ou 1 hora? Como você decide o TTL" |

### Semana 3 — Modelo e formato certos

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 11 | **Vídeo** 🎬 | "Você tá usando o modelo mais caro pra uma tarefa de Haiku" — tiering |
| 12 | Carrossel-PDF | "Haiku, Sonnet, Opus: quando cada um (e quanto cada um custa)" |
| 13 | Texto | "Troquei o roteador de tarefas pra Haiku e a conta caiu 70%" (sua atividade) |
| 14 | **Vídeo** 🎬 | "Batch API: a mesma resposta pela metade do preço" (−50%, quando dá pra esperar) |
| 15 | Enquete | "Output longo: você corta no prompt ou no `max_tokens`?" |

### Semana 4 — Contexto e escala

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 16 | **Vídeo** 🎬 | "Seu agente relê a conversa inteira a cada passo" — context editing / compaction |
| 17 | Carrossel-PDF | "Pare de enfiar o documento todo no prompt: RAG em 6 slides" |
| 18 | Texto | "O loop de agente que custava uma fortuna — e o que cortou 60%" (sua atividade) |
| 19 | **Vídeo** 🎬 | "effort: low/medium/high — o botão de custo que você não tá usando" |
| 20 | Enquete | "Você mede o custo de IA por request em produção? sim/não" |

### Fechamento

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 21 | Carrossel-PDF | "Tool search & structured outputs: dois cortes que ninguém lembra" |
| 22 | Texto | "Como eu meço custo de token em produção (sem dashboard caro)" |
| 23 | **Vídeo** 🎬 | "Pré-aquecer o cache: tira a latência do 1º request" |
| 24 | Enquete | "Maior vilão da sua conta de IA: input gigante ou output longo?" |
| 25 | Texto | "5 mitos sobre custo de LLM que me fizeram gastar à toa" |
| 26 | **Vídeo** 🎬 | "Streaming não economiza token (e o que economiza de verdade)" |
| 27 | Carrossel-PDF | "Checklist: 10 cortes de token, do mais fácil ao mais avançado" |
| 28 | Texto | "1 mês cortando a conta de IA — o mapa completo dos 4 andares" |
| 29 | **Vídeo** 🎬 | "Como economizar tokens, em 60s" — compilado dos cortes do mês |
| 30 | Enquete | "Próximo tema: avaliação de LLM ou observabilidade de custo?" |

---

## Vídeos (composições Remotion) — o que dá pra reaproveitar

Cada 🎬 é uma cena curta na identidade dark/mono dos vídeos existentes
(`src/lib/theme/palette.ts` — ciano/roxo/âmbar/verde/vermelho). Kits que já
servem este tema:

- **`<BarChart>`** (`src/lib/charts/`) → comparar custo input × output, ou
  Haiku × Sonnet × Opus (Dias 4, 11, 12).
- **`<ComplexityChart>` / count-up (`useCountUp`)** → contador de $ caindo com
  cache, ou tokens economizados (Dias 1, 6, 14).
- **`<CodeBadge>` / `<CodeBlock>`** → mostrar `cache_control`, `effort: "low"`,
  `count_tokens` em mono (Dias 6, 9, 19).
- **`<AnimatedGraph>`** → o loop do agente relendo o contexto a cada passo (D16),
  RAG buscando só o trecho certo (D17).

**Ator único (regra do projeto):** o protagonista visual é **1 request de IA** —
um "pacote" que nasce caro (input + output medidos em $), aprende a reusar o
cache (fica 90% mais barato), troca de tier e enxuga a saída. O mesmo pacote
atravessa os vídeos do mês. Defina o ator antes de codar qualquer cena.

**Formato de publicação:** vídeo no **feed do LinkedIn** (4:5 `1080×1350` ou
16:9). Quando o Instagram entrar, a mesma composição vira Reel 9:16 via
`<ReelFrame>` (ver `CLAUDE.md` → Formatos de publicação).

---

## Regras de copy (todas as peças)

- **Hook invertido:** a dor concreta no começo (a conta de IA, o request caro),
  a promessa/pergunta depois. A 1ª linha é o anzol (corte do "ver mais").
- **1 ideia por peça:** uma alavanca por post (cache OU tiering OU output).
- **Sua atividade como prova:** os dias de Texto (2, 13, 18, 22) contam o que
  VOCÊ fez na tarefa real — número antes/depois vende mais que teoria.
- **Fio condutor:** toda peça aponta pro andar seguinte ("semana que vem: como
  reusar o que você já pagou").
- **CTA de comentário** com dois lados ("Haiku no roteador ou Sonnet em tudo?").
- **Hashtags LinkedIn (3–5):** `#IA` `#LLM` `#engenhariadesoftware` `#backend`
  `#FinOps` (ou `#custos`).
- **Vídeos:** fade pro fundo nos últimos frames (loop invisível); trilha embutida
  (regra do projeto) — reusar/transformar faixa existente antes de gerar nova.

## Horários sugeridos

- **LinkedIn:** ter–qui, 8h–9h (agendar via `npm run publish -- --when "…"`).

## Pareamento com a publicação (Postiz)

Texto e enquete vão direto como post de texto. Carrossel-PDF e vídeo passam pelo
`scripts/publish-postiz.mjs` (`--media …`). Mesmo fluxo do plano "Banco por dentro".
