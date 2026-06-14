# Plano de conteúdo — 30 dias (tema único)

## Como um banco de dados funciona por dentro

Plano editorial de **1 mês ensinando UM assunto só**: o que acontece dentro de
um banco de dados, do disco até a escala. PT-BR, público dev/engenharia.

A cada semana o leitor sobe um andar: **onde o dado mora → como ele é achado →
como ele é protegido → o que quebra quando o banco precisa escalar.** Quem
acompanhar os 30 dias sai com um modelo mental completo.

### Mudança de abordagem vs. o plano multi-pilar

Aqui LinkedIn e Instagram **cobrem o mesmo tema** (não conteúdos diferentes).
Cada conceito ganha duas peças complementares na mesma semana:

| | Instagram | LinkedIn |
|---|-----------|----------|
| **Papel** | Explica o conceito (visual, hook em 1s) | Aprofunda com história/trade-off real |
| **Formato** | Reel (Remotion 9:16) · carrossel visual | Carrossel-PDF · texto storytelling · enquete |
| **Exemplo (B-Tree)** | Reel "como o B-Tree acha seu dado" | Texto "o índice que criei e deixou tudo lento" |

> **Sinergia:** a mesma cena Remotion vira o **Reel** (IG) e os **slides do
> carrossel** (`remotion still`). E o mesmo conceito do Reel vira o gancho do
> texto/PDF de LinkedIn. Um conceito → 3–4 peças.

---

## A jornada (4 andares)

1. **Semana 1 — Onde o dado mora.** Páginas, heap, tuplas, WAL, MVCC.
2. **Semana 2 — Como o dado é achado.** Índices: B-Tree, hash, GIN, full-text, vetorial.
3. **Semana 3 — Como o dado é protegido.** Transações, ACID, isolamento, concorrência.
4. **Semana 4 — Quando um banco não basta.** Replicação, CAP, partição, escala de busca.

---

## Calendário (Dia 1 = segunda-feira · 1 post/dia útil)

### Semana 1 — Onde o dado mora

| Dia | Plataforma | Formato | Tema / Hook |
|-----|-----------|---------|-------------|
| 1 | LinkedIn | Carrossel-PDF | "Seu dado não mora numa 'linha' — mora numa página de 8 KB" |
| 2 | Instagram | **Reel** 🆕 | "Seu SELECT não lê o disco inteiro. Entenda a página." |
| 3 | LinkedIn | Texto | "Por que `UPDATE` não edita a linha (MVCC numa história real)" |
| 4 | Instagram | Carrossel | "Anatomia de uma tabela: heap, tuplas e ponteiros" |
| 5 | Instagram | **Reel** 🆕 | "WAL: por que o banco escreve seu dado DUAS vezes" |
| 6 | LinkedIn | Enquete | "Você já leu um `EXPLAIN` esta semana? sim/não" |
| 7 | — | Story IG | Bastidor: making-of das animações em Remotion |

### Semana 2 — Como o dado é achado

| Dia | Plataforma | Formato | Tema / Hook |
|-----|-----------|---------|-------------|
| 8 | LinkedIn | Carrossel-PDF | "5 índices que todo dev SQL deveria conhecer (e quando usar cada)" |
| 9 | Instagram | **Reel** 🆕 | "Como um B-Tree acha seu dado em O(log n)" — *usa `ComplexityChart`* |
| 10 | LinkedIn | Texto | "O índice que eu criei — e deixou tudo MAIS lento" |
| 11 | Instagram | Carrossel | "B-Tree: do topo à folha, passo a passo" — *slides da cena do D9* |
| 12 | Instagram | **Reel** ✅ | "`LIKE '%x%'` não acha 'sapato' buscando 'tênis'" — *reusa `VectorDbPerformance`* |
| 13 | LinkedIn | Enquete | "Índice composto: a ordem das colunas importa? sim/não" |
| 14 | — | Story IG | Pergunta aberta: "qual índice te pegou de surpresa?" |

### Semana 3 — Como o dado é protegido

| Dia | Plataforma | Formato | Tema / Hook |
|-----|-----------|---------|-------------|
| 15 | LinkedIn | Carrossel-PDF | "ACID sem decoreba: 4 promessas que seu banco faz" |
| 16 | Instagram | **Reel** ✅ | "ACID em 30s — seu banco promete 4 coisas" — *reusa `DbInternalsVideo`* |
| 17 | LinkedIn | Texto | "O bug de concorrência que só aparecia em produção" |
| 18 | Instagram | Carrossel | "Níveis de isolamento: do que cada um te protege" — *slides do `DbInternalsVideo`* |
| 19 | Instagram | **Reel** 🆕 | "Dirty read, phantom read: os fantasmas da concorrência" |
| 20 | LinkedIn | Enquete | "Você abre transação explícita no código? sim/não" |
| 21 | — | descanso | — |

### Semana 4 — Quando um banco não basta

| Dia | Plataforma | Formato | Tema / Hook |
|-----|-----------|---------|-------------|
| 22 | LinkedIn | Carrossel-PDF | "Teorema CAP sem fórmula: C, A e P em linguagem de produto" |
| 23 | Instagram | **Reel** ✅ | "Escolher banco é decisão de arquitetura" — *reusa `CapDatabaseChoice`* |
| 24 | LinkedIn | Texto | "A rede caiu no meio do checkout. O que seu banco faz?" (CP × AP na prática) |
| 25 | Instagram | **Reel** ✅ | "Checkout sob partição de rede" — *reusa `CheckoutCap`* |
| 26 | Instagram | Carrossel | "Quando a busca cresce: do `LIKE` ao vetor (HNSW 1M→20)" — *slides do `VectorDbPerformance`* |
| 27 | LinkedIn | Enquete | "Postgres aguenta, ou banco dedicado? Comenta seu caso" |
| 28 | — | Story IG | Enquete: "qual andar do banco te surpreendeu mais?" |

### Fechamento

| Dia | Plataforma | Formato | Tema / Hook |
|-----|-----------|---------|-------------|
| 29 | LinkedIn | Texto | "1 mês explicando como um banco funciona por dentro — o mapa completo dos 4 andares" |
| 30 | Instagram | **Reel** 🆕 | "Como um banco funciona, em 60s" — *compilado dos cortes do mês* |

---

## Como cada conceito vira várias peças (pareamento por semana)

| Conceito | Peça IG (explica) | Peça LinkedIn (aprofunda) |
|----------|-------------------|---------------------------|
| Página/heap (S1) | Reel D2 + Carrossel D4 | Carrossel-PDF D1 + Texto MVCC D3 |
| B-Tree / índices (S2) | Reel D9 + Carrossel D11 | Carrossel-PDF D8 + Texto D10 |
| ACID / isolamento (S3) | Reel D16 + Carrossel D18 | Carrossel-PDF D15 + Texto D17 |
| CAP / escala (S4) | Reels D23/D25 + Carrossel D26 | Carrossel-PDF D22 + Texto D24 |

---

## Produção — status

- ✅ **Reels prontos** (reaproveitam composições): D12, D16, D23, D25.
- 🆕 **Reels a produzir:** D2 (página), D5 (WAL), D9 (B-Tree), D19 (isolamento), D30 (compilado).
- 🖼️ **Carrosséis IG:** exportar stills das cenas Remotion (D4, D11, D18, D26).
- 📄 **Carrossel-PDF LinkedIn:** 6–8 slides na identidade dark/mono dos vídeos (D1, D8, D15, D22).

### Composições novas sugeridas (tema único pede 2–3 cenas inéditas)

- `StoragePageVideo` — página de 8 KB, heap, tuplas, ponteiro de linha, WAL (D2/D5).
- `BTreeIndexVideo` — descida do topo à folha, comparações decrescentes (D9; usa `ComplexityChart`/`BarChart`).
- `IsolationLevelsVideo` — dirty/non-repeatable/phantom read lado a lado (D19).

### Exportar slides de carrossel a partir de uma cena

```bash
npx remotion still src/index.ts <Composicao> out/carrossel/slide-1.png \
  --frame=120 --browser-executable=/usr/bin/chromium-browser
```

---

## Por que isso é ótimo para o SEU aprendizado

- **Ensinar força profundidade:** explicar página, WAL e MVCC em 30s te obriga a
  entender de verdade — o "efeito Feynman" aplicado mês inteiro.
- **Progressão acumulativa:** cada semana usa a anterior. Você constrói um modelo
  mental coeso, não fatos soltos.
- **Lacunas viram pauta:** ao produzir os 🆕, os pontos que você ainda não domina
  (isolamento, MVCC) viram estudo dirigido com prazo de entrega.
- **Portfólio temático:** 30 dias no mesmo assunto = você vira "a pessoa de banco
  de dados" para o algoritmo e para a audiência.

---

## Regras de copy (todas as peças)

- **Hook invertido:** dor concreta no início, promessa/pergunta depois.
- **1 ideia por peça:** título OU sub OU dado — não os três juntos.
- **Fio condutor:** toda peça encerra apontando para o "andar" seguinte ("semana
  que vem: como o banco ACHA esse dado tão rápido") — cria expectativa de série.
- **CTA de comentário** com dois lados defensáveis (gera debate, não "concordo").
- **Reels:** fade pro fundo nos últimos frames (emenda do loop invisível).
- **LinkedIn:** primeira linha é o anzol (corte do "ver mais"); linhas curtas.
- **Hashtags:** IG 5–8 de nicho (#bancodedados #engenhariadesoftware); LinkedIn 3–5.

## Horários sugeridos

- **LinkedIn:** ter–qui, 8h–9h.
- **Instagram:** ter/qui/sex, 12h ou 18h–20h.

## Distribuição final

~15 Instagram · ~15 LinkedIn · stories nos fins de semana · 1 post/dia útil.
Tema único o mês inteiro → o algoritmo e a audiência te associam ao assunto.
