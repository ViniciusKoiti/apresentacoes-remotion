# Plano de conteúdo — 30 dias (LinkedIn × Instagram)

Plano editorial para 1 mês de publicações sobre **bancos de dados, sistemas
distribuídos, performance e algoritmos** (PT-BR, público dev/engenharia).

LinkedIn e Instagram são tratados como **conteúdos diferentes**:

| | Instagram | LinkedIn |
|---|-----------|----------|
| **Objetivo** | Descoberta / alcance | Autoridade / autoral |
| **Formatos** | Reels (vídeos Remotion 9:16) · carrosséis visuais | Texto técnico · carrossel-PDF · storytelling |
| **Tom** | Leve, curioso, hook em 1s, payoff visual | Profissional, trade-offs, "quando NÃO usar" |
| **Métrica-norte** | Taxa de conclusão · saves · alcance | Comentários · compartilhamentos · perfil |

> **Sinergia de produção:** a mesma cena Remotion exporta o **Reel** (IG) **e os
> slides do carrossel** (stills 4:5 / 9:16 via `remotion still`). Um vídeo vira
> várias peças.

## Pilares

- 🗄️ **Fundamentos de Banco** — SQL, índices, ACID, transações, modelagem
- 🌐 **Distribuídos & Escala** — CAP, replicação, sharding, consistência
- ⚡ **Busca & Performance** — vetores, embeddings, HNSW, cache
- 🧠 **Algoritmos & CS** — genético, busca, Big-O, estruturas
- 🏛️ **Arquitetura & Carreira** — trade-offs, decisões, lições (mais LinkedIn)

---

## Calendário (Dia 1 = segunda-feira)

### Semana 1 — Fundamentos de banco

| Dia | Plataforma | Formato | Pilar | Tema / Hook |
|-----|-----------|---------|-------|-------------|
| 1 | LinkedIn | Carrossel-PDF | 🗄️ | "5 índices que todo dev SQL deveria conhecer" |
| 2 | Instagram | **Reel** ✅ | 🗄️ | ACID em 30s — *reusa `DbInternalsVideo`* |
| 3 | LinkedIn | Texto | 🏛️ | "O erro de modelagem que me custou 3 dias" |
| 4 | Instagram | Carrossel | 🗄️ | "Como um índice B-Tree acha seu dado" |
| 5 | Instagram | **Reel** ✅ | ⚡ | Busca por significado — *reusa `VectorDbPerformance`* |
| 6 | LinkedIn | Enquete | 🗄️ | "Você versiona migrations? sim/não" |
| 7 | — | Story IG | — | Bastidor: making-of em Remotion |

### Semana 2 — Distribuídos & escala

| Dia | Plataforma | Formato | Pilar | Tema / Hook |
|-----|-----------|---------|-------|-------------|
| 8 | LinkedIn | Carrossel-PDF | 🌐 | "Teorema CAP sem fórmula" |
| 9 | Instagram | **Reel** ✅ | 🌐 | Escolha de banco é arquitetura — *reusa `CapDatabaseChoice`* |
| 10 | LinkedIn | Texto | 🏛️ | "Quando NÃO usar microsserviços" |
| 11 | Instagram | Carrossel | 🌐 | "O que acontece no checkout quando a rede cai" — *slides do `CheckoutCap`* |
| 12 | Instagram | **Reel** ✅ | 🌐 | Checkout sob partição — *reusa `CheckoutCap`* |
| 13 | LinkedIn | Enquete | 🌐 | "Postgres ou banco dedicado?" |
| 14 | — | Story IG | — | Pergunta aberta à audiência |

### Semana 3 — Busca & performance

| Dia | Plataforma | Formato | Pilar | Tema / Hook |
|-----|-----------|---------|-------|-------------|
| 15 | LinkedIn | Carrossel-PDF | ⚡ | "Por que `LIKE '%x%'` não escala" |
| 16 | Instagram | **Reel** ✅ | ⚡ | pgvector vs Milvus — *reusa `PgvectorVsMilvus`* |
| 17 | LinkedIn | Texto | ⚡ | "pgvector resolve 90% dos casos — e quando não" |
| 18 | Instagram | Carrossel | ⚡ | "HNSW: 1.000.000 → 20 comparações" |
| 19 | Instagram | **Reel** 🆕 | ⚡ | "Cache: o atalho que vira armadilha" — *produzir* |
| 20 | LinkedIn | Enquete | ⚡ | "Onde você guarda embeddings?" |
| 21 | — | descanso | — | — |

### Semana 4 — Algoritmos & CS

| Dia | Plataforma | Formato | Pilar | Tema / Hook |
|-----|-----------|---------|-------|-------------|
| 22 | LinkedIn | Carrossel-PDF | 🧠 | "Big-O sem matemática: O(1) × O(n) × O(n²)" — *usa `ComplexityChart`* |
| 23 | Instagram | **Reel** ✅ | 🧠 | Algoritmo genético — *reusa `AlgoritmoGenetico`* |
| 24 | LinkedIn | Texto | 🏛️ | "Usei AG pra resolver escala de turnos — o resultado" |
| 25 | Instagram | Carrossel | 🧠 | "Como soluções evoluem: seleção → crossover → mutação" — *slides do `AlgoritmoGenetico`* |
| 26 | Instagram | **Reel** 🆕 | 🧠 | "Busca binária × linear" — *produzir, usa `ComplexityChart`* |
| 27 | LinkedIn | Enquete | 🧠 | "Você checa complexidade em code review?" |
| 28 | — | Story IG | — | Enquete "qual tema na próxima?" |

### Fechamento

| Dia | Plataforma | Formato | Pilar | Tema / Hook |
|-----|-----------|---------|-------|-------------|
| 29 | LinkedIn | Texto | 🏛️ | "O que aprendi postando 1 mês sobre dados" (recap) |
| 30 | Instagram | **Reel** 🆕 | — | "Os vídeos que mais bombaram no mês" (compilado) |

---

## Banco de ideias detalhado

### Instagram — Reels

1. **ACID em 30s** (✅ `DbInternalsVideo`)
   Hook: "Seu banco promete 4 coisas. Você sabe quais?" · CTA: "Qual letra te pega mais?"
2. **Busca por significado** (✅ `VectorDbPerformance`)
   Hook: "`LIKE '%tênis%'` não acha 'sapato esportivo'. E agora?" · CTA: "Postgres ou banco vetorial?"
3. **CAP é arquitetura** (✅ `CapDatabaseChoice`)
   Hook: "Escolher banco não é escolher o mais popular." · CTA: "Qual seu padrão?"
4. **Checkout sob partição** (✅ `CheckoutCap`)
   Hook: "A rede caiu no meio do pagamento. O que seu sistema faz?" · CTA: "Recusa ou arrisca?"
5. **pgvector vs Milvus** (✅ `PgvectorVsMilvus`)
   Hook: "Extensão do Postgres ou banco dedicado?" · CTA: "Comenta seu caso."
6. **Algoritmo genético** (✅ `AlgoritmoGenetico`)
   Hook: "8×10³⁸ combinações. Força bruta é impossível." · CTA: "GA ou força bruta?"
7. **Cache: o atalho que vira armadilha** (🆕 produzir)
   Hook: "Cache resolveu. Até o dia que serviu dado errado." · invalidação, TTL, stale.
8. **Busca binária × linear** (🆕 produzir, `ComplexityChart`)
   Hook: "1.000.000 itens. Linear: 1M passos. Binária: 20." · O(n) vs O(log n).
9. **Compilado do mês** (🆕 produzir)
   Hook: "5 conceitos de banco em 40 segundos." · montagem dos melhores cortes.

### Instagram — Carrosséis (export de stills das cenas Remotion)

- **B-Tree** (D4): capa → "o problema da busca linear" → níveis da árvore → caminho até a folha → "O(log n)" → CTA save.
- **Checkout/CAP** (D11): fluxo saudável → rede cai → divergência → CP recusa / AP arrisca → trade-off.
- **HNSW** (D18): força bruta 1M → grafo em camadas → saltos → "→ 20 comparações" → recall vs velocidade.
- **Evolução/AG** (D25): população aleatória → fitness → seleção (elite) → crossover → mutação → convergência.

### LinkedIn — Carrosséis-PDF (autoridade, 6–8 slides)

- **5 índices SQL** (D1): B-Tree, Hash, GIN, BRIN, parcial — quando usar cada um.
- **CAP sem fórmula** (D8): C, A, P em linguagem de produto + exemplos de banco.
- **`LIKE '%x%'` não escala** (D15): por que ignora índice → full-text → trigram → vetorial.
- **Big-O sem matemática** (D22): O(1)/O(log n)/O(n)/O(n²) com a curva do `ComplexityChart`.

### LinkedIn — Texto (storytelling + lição)

- **Erro de modelagem** (D3): história real → o que aprendi sobre normalização.
- **Quando NÃO usar microsserviços** (D10): contexto onde o monólito venceu.
- **pgvector — 90% dos casos** (D17): defesa do "comece simples", e o sinal pra migrar.
- **AG na escala de turnos** (D24): problema → por que GA → resultado mensurável.
- **Recap do mês** (D29): aprendizados de postar consistente + métricas.

---

## Regras de copy (todas as peças)

- **Hook invertido:** dor concreta no início, promessa/pergunta depois.
- **1 ideia por peça:** título OU sub OU dado — não os três juntos.
- **CTA de comentário** com dois lados defensáveis (gera debate, não "concordo").
- **Reels:** fade pro fundo nos últimos frames (emenda do loop invisível).
- **LinkedIn:** primeira linha é o anzol (corte do "ver mais"); quebrar em linhas curtas.
- **Hashtags:** IG 5–8 de nicho (#bancodedados #engenhariadesoftware); LinkedIn 3–5.

## Produção — status

- ✅ **6 Reels prontos** (reaproveitam composições): dias 2, 5, 9, 12, 16, 23.
- 🆕 **3 Reels a produzir:** Cache (D19), Busca binária (D26), Compilado (D30).
- 🖼️ **Carrosséis:** exportar stills das cenas Remotion existentes (D4, D11, D18, D25).
- 📄 **Carrossel-PDF LinkedIn:** 6–8 slides na identidade dark/mono dos vídeos.

### Como exportar slides de carrossel a partir de uma cena

```bash
# still de um frame específico (ajuste --frame ao beat desejado)
npx remotion still src/index.ts <Composicao> out/carrossel/slide-1.png \
  --frame=120 --browser-executable=/usr/bin/chromium-browser
```

## Horários sugeridos

- **LinkedIn:** ter–qui, 8h–9h.
- **Instagram:** ter/qui/sex, 12h ou 18h–20h.

## Distribuição final

~15 Instagram · ~15 LinkedIn · stories nos fins de semana · 1 post/dia útil.
