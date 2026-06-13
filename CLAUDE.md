# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Apresentações — Remotion + React + TypeScript

Monorepo de vídeos técnicos gerados com [Remotion](https://remotion.dev).

## Stack

- **Framework:** Remotion 4.x
- **Linguagem:** React + TypeScript
- **Ícones:** `react-icons` (preferir `react-icons/di` para tecnologias; `react-icons/fi` para UI)

## Comandos

```bash
npm run studio   # Preview interativo no browser (Remotion Studio)
npm run render   # Render completo (sem especificar composição → renderiza a padrão)

# Render de uma composição específica
npm run render -- --composition=CapDatabaseChoiceVideo --output=out/cap-database-choice.mp4

# Render da variante Reels/Stories (9:16) — sufixo "Reel" no id
npm run render -- --composition=VectorDbPerformanceVideoReel --output=out/vector-db-performance-reel.mp4

# Verificar tipos TypeScript (sem emitir arquivos)
npx tsc --noEmit
```

> **Importante:** o `--browser-executable=/usr/bin/chromium-browser` já está embutido nos scripts.
> O Chrome Headless Shell baixado pelo Remotion não funciona neste ambiente (WSL2 — falta `libnspr4.so`).

## Estrutura do projeto

```
src/
  index.ts                  ← registerRoot (entrypoint do Remotion)
  Root.tsx                  ← registra todas as <Composition>
  lib/                      ← primitivos reutilizáveis entre apresentações
  presentations/
    exemplo/                ← apresentação de exemplo
    cap-database-choice/    ← vídeo sobre Teorema CAP
public/
  sfx/                      ← SFX genéricos, reutilizáveis entre apresentações
    whoosh.mp3              ← transição de cena
    card-pop.mp3            ← card surgindo com spring
    network-break.mp3       ← corte/falha de rede
    riser.mp3               ← sweep subindo pré-drop (whoosh revertido + esticado)
  music/
    <nome-apresentação>/    ← uma pasta por apresentação
      main.mp3              ← trilha única confirmada — OU:
      tension.mp3           ← faixa da fase do problema (padrão duas-faixas)
      drop.mp3              ← faixa da virada/solução (padrão duas-faixas)
out/                        ← MP4s renderizados (não versionar)
```

Assets em `public/` são referenciados com `staticFile('sfx/whoosh.mp3')` dentro de `<Audio src={...} />`.

Candidatos de música ficam em `music/<nome>/candidates/` durante avaliação — remover após escolher a trilha final.

## Biblioteca compartilhada — `src/lib/`

Importar sempre de `../../lib` antes de reimplementar animações do zero.
API completa em [`src/lib/COMPONENTS.md`](src/lib/COMPONENTS.md).

### Hooks

| Hook | Assinatura | Retorna |
|------|-----------|---------|
| `useAnimateIn` | `(delay?, duration?, distance?)` | `{ opacity, translateY, style }` |
| `useSpringIn` | `(delay?, config?)` | `number 0→1` |
| `useStagger` | `(count, gap?, startDelay?)` | `number[]` |
| `useCountUp` | `(delay, duration, from, to)` | `number` inteiro animado — contadores/HUDs |

### Componentes

| Componente | Quando usar |
|-----------|-------------|
| `<SceneLayout justify bg font>` | Container mínimo sem título — layout 100% custom |
| `<VideoScene title sub>` | Layout com título animado fixo no topo |
| `<CaptionText text sub size>` | Texto animado (headline/title/body) em qualquer posição |
| `<AnimatedCard delay accentColor>` | Card com spring entrance e radial glow |
| `<CodeBadge value color delay>` | Chip monospace para valores de dados |
| `<DatabaseCapCard db delay>` | Card de banco com ícone, nome e classificação CAP |
| `<SequenceBuilder scenes fps>` | Monta `<Sequence>` automaticamente por duração em segundos |
| `<AnimatedGraph nodes edges>` | Grafo animado declarativo (nós, arestas, pacotes, partição) |
| `<ComplexityChart curves>` | Gráfico Big-O animado (draw-on, labels anti-colisão, clipPath) |
| `<BarChart bars>` | Comparação de valores discretos (barras crescem com count-up) |
| `<Chromosome genes>` | Fita de genes — átomo do kit de algoritmos genéticos |
| `<Population individuals>` | Grade de cromossomos com stagger, ordenação e elite |

### Kit de grafos — `src/lib/graph/`

Diagramas de rede/replicação/partição são declarados como dados (`nodes` + `edges`)
e renderizados pelo `<AnimatedGraph>`: spring de entrada com stagger, glow,
pulso idle, draw-on das arestas, pacotes fluindo (`packets`) e quebra de
partição (`breakAt` → "//" vermelho + fade + `shakeAt` nos nós).
Primitivos avulsos (`GraphNode`, `GraphEdge`, `DataChip`) e layouts puros
(`ringLayout`, `columnsLayout`) para diagramas custom.
API completa em [`src/lib/COMPONENTS.md`](src/lib/COMPONENTS.md).

`<VideoScene>` e `<SceneLayout>` aceitam props de tema (`bg`, `font`, etc.) com defaults dark — sobrescreva sem criar componente novo.

### `buildTimeline` — converte segundos em frames

```typescript
import { buildTimeline, totalFrames } from '../../lib';

const timeline = buildTimeline([
  { id: 'intro',  durationSec: 4 },
  { id: 'meio',   durationSec: 6 },
  { id: 'final',  durationSec: 5 },
]);
// timeline[0] → { from: 0,   durationInFrames: 120 }
// timeline[1] → { from: 120, durationInFrames: 180 }

const total = totalFrames(timeline); // 450 frames = 15s
```

Use `buildTimeline` quando precisar de `total` para `durationInFrames` da `<Composition>`. Para composições com duração fixa conhecida, `<SequenceBuilder>` é mais simples:

```typescript
<SequenceBuilder scenes={[
  { id: 'intro', durationSec: 4,  component: <Scene1 /> },
  { id: 'meio',  durationSec: 6,  component: <Scene2 /> },
  { id: 'final', durationSec: 5,  component: <Scene3 /> },
]} />
```

### Padrão `AudioTrack`

Isole toda a lógica de áudio em um componente `AudioTrack.tsx` separado. Ele fica dentro do `<AbsoluteFill>` principal junto com as cenas visuais. Use `<Sequence from={N}>` para sincronizar SFX com frames específicos e a prop `volume` de `<Audio>` com `interpolate()` para fade in/out dinâmico.

## Adicionando uma nova apresentação

1. Criar `src/presentations/<nome>/Composition.tsx`
2. Criar `src/presentations/<nome>/index.ts` — exportar o componente e um objeto `<camelCase>Meta`:
   ```typescript
   export { MinhaComposicao } from './Composition';

   export const minhaMeta = {
     id: 'MinhaComposicao',      // deve ser único em Root.tsx
     fps: 30,
     durationInFrames: 900,      // 30s
     width: 1080,
     height: 1350,               // 4:5 para LinkedIn
   };
   ```
3. Importar e registrar em `src/Root.tsx`

## Diretrizes de conteúdo — fluidez para Instagram

Regras editoriais para todo vídeo novo (e para revisar os existentes). Vieram do
redesign do `VectorDbPerformanceVideo` — quando uma cena violar uma regra,
justifique no comentário da cena.

**Estrutura narrativa**

1. **Hook invertido:** a dor concreta no frame 0 (ex.: query falhando com ✗),
   a promessa/tese depois como pergunta. Nunca abrir com afirmação abstrata —
   o scroll é decidido nos primeiros 1–2s.
2. **Um protagonista visual:** o mesmo objeto/dado deve atravessar as cenas
   (ex.: a query `"tênis de corrida"` aparece no hook, vira embedding, é o nó
   central da força bruta e encontra o alvo no HNSW). Cenas que não carregam o
   protagonista tendem a parecer slides soltos.
3. **Payoff concentrado:** o contraste-chave do vídeo (ex.: `1.000.000 → 20`
   comparações) deve aparecer **num beat só, na mesma tela** — não diluído em
   cenas separadas que exigem memória do espectador.
4. **Sem conclusão que repete:** se a penúltima cena já entrega o argumento,
   a última vira CTA. Fundir cenas redundantes e devolver o tempo ao vídeo
   (27s > 30s se os 3s extras eram repetição — taxa de conclusão pesa mais).
5. **CTA de comentário no fim** (~2s): pergunta com dois lados defensáveis
   ("Postgres ou banco dedicado?"). Fade pro fundo puro nos últimos ~12 frames
   para a emenda do loop do Reel ficar invisível.

**Texto e ritmo**

6. **Uma ideia legível por beat:** título OU sub OU badge novo — não os três
   ao mesmo tempo. Cortar subs que repetem o título com jargão. HUDs
   (contadores, badges) contam a história melhor que frases.
7. **Corte com movimento:** transições de cena com push horizontal
   (`SceneSlide` — saída pela esquerda + entrada pela direita) para o whoosh
   casar com movimento real. Exceção deliberada: a virada problema→solução
   usa **corte seco + drop musical** — é mais forte que qualquer wipe.

**Áudio (duas faixas, não seis)**

8. Em vídeos de ~30s, usar no máximo **duas músicas**: faixa de tensão na
   fase do problema, corte para faixa energética **no tempo forte** exatamente
   no frame da virada visual (medir o downbeat por RMS a 100ms com ffmpeg,
   não no olho). Riser (`sfx/riser.mp3`) nos ~20 frames antes do drop,
   com a faixa de tensão mergulhando junto.
9. Trilhas royalty-free do Incompetech (Kevin MacLeod, CC-BY 4.0) — creditar
   na descrição do post. Calibrar volume por RMS da seção usada da faixa
   (alvo ≈ −17 dBFS nas regiões só-música; dip de ~3 dB sob janelas de SFX).

## Formatos de publicação

- **LinkedIn / feed do Instagram:** 1080×1350 (4:5) — formato nativo das composições.
- **Reels / Stories (9:16):** cada apresentação tem uma variante `<id>Reel` (1080×1920)
  registrada no `Root.tsx`, que reutiliza as mesmas cenas dentro de `<ReelFrame>` —
  o conteúdo fica na área segura central (UI do Instagram cobre ~140px no topo e
  ~260px na base). Nenhuma cena precisa ser duplicada.

## Apresentações existentes

### `CheckoutCapVideo`

- **Arquivo:** `src/presentations/checkout-cap/`
- **Formato:** 1080×1350, 34s, 30fps
- **Tema:** Teorema CAP aplicado a e-commerce — o que acontece num checkout quando a rede parte, e como bancos CP vs AP decidem de forma diferente
- **Saída:** `out/checkout-cap.mp4`

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook — o que acontece com o seu pedido quando a rede cai? |
| 2 | 120–299 | 4–10s | Fluxo de checkout saudável — gateway→inventário→pagamento |
| 3 | 300–479 | 10–16s | Partição de rede — nós divergem |
| 4 | 480–659 | 16–22s | Decisão — recusar (CP) ou arriscar (AP)? |
| 5 | 660–899 | 22–30s | Bancos reais — onde cada um se posiciona (Postgres, Cassandra, Redis…) |
| 6 | 900–1019 | 30–34s | Conclusão / CTA |

**Cores do tema:** mesmo tokens de `cap-database-choice` (`consistency` `#38bdf8` · `availability` `#fbbf24` · `partition` `#a78bfa`) mais `success` `#34d399` · `danger` `#f87171`

---

### `DbInternalsVideo`

- **Arquivo:** `src/presentations/db-internals/`
- **Formato:** 1080×1350, 30s, 30fps
- **Tema:** Internos de bancos de dados — propriedades ACID (A·C·I·D) uma por uma, por que existem e o que garantem
- **Saída:** `out/db-internals.mp4`

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Overview — ACID = 4 promessas |
| 2 | 120–284 | 4–9.5s | Atomicidade — tudo ou nada |
| 3 | 285–449 | 9.5–15s | Consistência — regras sempre válidas |
| 4 | 450–614 | 15–20.5s | Isolamento — sem interferência entre transações |
| 5 | 615–779 | 20.5–26s | Durabilidade — gravado para sempre |
| 6 | 780–899 | 26–30s | Conclusão — ACID é confiança, não velocidade |

**Cores do tema:** `btree` `#38bdf8` · `lsm` `#a78bfa` · `wal` `#34d399` · `memtable` `#fbbf24` · `sstable` `#818cf8`

---

### `PgvectorVsMilvusVideo`

- **Arquivo:** `src/presentations/pgvector-vs-milvus/`
- **Formato:** 1080×1350, 30s, 30fps
- **Tema:** pgvector vs Milvus — extensão embutida vs banco vetorial dedicado (arquitetura, consulta, escala, trade-off operacional)
- **Saída:** `out/pgvector-vs-milvus.mp4`
- **Áudio:** só SFX por enquanto (sem trilha em `music/pgvector-vs-milvus/`)

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook — extensão do Postgres vs banco dedicado |
| 2 | 120–299 | 4–10s | Arquitetura — app→PG único vs cluster (proxy/query/data/index) |
| 3 | 300–449 | 10–15s | Consulta — SQL com `<=>` e JOIN vs `client.search()` com filtro escalar |
| 4 | 450–629 | 15–21s | Escala — vertical (milhões) vs horizontal com shards (bilhões) |
| 5 | 630–779 | 21–26s | Trade-off — simplicidade operacional vs escala dedicada |
| 6 | 780–899 | 26–30s | Conclusão — comece no pgvector, migre quando a escala mandar |

**Cores do tema:** `pg` `#38bdf8` · `milvus` `#a78bfa` · `success` `#34d399` · `danger` `#f87171`

### `VectorDbPerformanceVideo`

- **Arquivo:** `src/presentations/vector-db-performance/`
- **Formato:** 1080×1350, 27s, 30fps
- **Tema:** Vector databases e desempenho — embeddings, força bruta O(N) vs índice HNSW O(log N), trade-off velocidade × recall
- **Saída:** `out/vector-db-performance.mp4`
- **Áudio:** duas faixas (ver diretriz 8): `tension.mp3` ("Cipher", arco de tensão crescente, frames 0–419) corta para `drop.mp3` ("Voxel Revolution", tempo forte em t=13.8s → `startFrom=414`) exatamente no frame 420, junto com o corte visual e o payoff 1M→20. Riser nos frames 397–420. SFX: snap no carimbo ✗, ticks por salto do HNSW, pops nos cards. A variante Reel renderiza com `music={false}` — trilha entra pela biblioteca do Instagram.
- **Narrativa:** protagonista visual é a query `"tênis de corrida"` — falha no `LIKE` (cena 1), vira embedding com tag "sua busca" (cena 2), é o nó central da força bruta (cena 3) e encontra `"sapato esportivo" ✓` no HNSW (cena 4).

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–89 | 0–3s | Hook invertido — `LIKE` falha com carimbo ✗; "e se o banco buscasse por significado?" |
| 2 | 90–239 | 3–8s | Embeddings — texto vira vetor; query em ciano, vizinho em roxo |
| 3 | 240–419 | 8–14s | Força bruta — contador até 1M (grafo radial, O(N)) |
| 4 | 420–599 | 14–20s | HNSW — drop musical + payoff `~~1.000.000~~ → 20` (O(log N)) |
| 5 | 600–749 | 20–25s | Trade-off Velocidade vs Recall + pgvector/Pinecone/Qdrant/Milvus |
| 6 | 750–809 | 25–27s | CTA — "Postgres ou banco dedicado? Comenta aí 👇" + fade pro loop |

**Cores do tema:** `query` `#38bdf8` · `vector` `#a78bfa` · `fast` `#34d399` · `slow` `#f87171` · `recall` `#fbbf24`

### `CapDatabaseChoiceVideo`

- **Arquivo:** `src/presentations/cap-database-choice/`
- **Formato:** 1080×1350, 30s, 30fps
- **Tema:** Teorema CAP — escolha de banco de dados como decisão arquitetural
- **Saída:** `out/cap-database-choice.mp4`

**Estrutura interna:**

```
cap-database-choice/
  Composition.tsx     ← 6 Sequences (ver mapa abaixo)
  theme.ts            ← cores e tokens
  databaseIcons.ts    ← PostgreSQL, MongoDB, Redis, MySQL, Cassandra (fallback C*)
  components/         ← visuais reutilizáveis da apresentação
  scenes/             ← Scene1Intro … Scene6Cap
```

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Cards dos bancos — "não é escolher o mais popular" |
| 2 | 120–239 | 4–8s | Nós de rede — "é sobre como o sistema falha" |
| 3 | 240–389 | 8–13s | Replicação saudável — `pedido.status = "PAGO"` |
| 4 | 390–539 | 13–18s | Partição de rede — dados divergem |
| 5 | 540–749 | 18–25s | Trade-off: Consistência vs Disponibilidade |
| 6 | 750–899 | 25–30s | Triângulo CAP — conclusão arquitetural |

**Cores do tema:**

| Token | Hex | Uso |
|-------|-----|-----|
| `bg` | `#111318` | fundo |
| `card` | `#1b1f2a` | cards |
| `textPrimary` | `#f5f7fa` | texto principal |
| `textSecondary` | `#aab2c0` | texto secundário |
| `consistency` | `#38bdf8` | azul/ciano — Consistência |
| `availability` | `#fbbf24` | amarelo/âmbar — Disponibilidade |
| `partition` | `#a78bfa` | roxo — Partição |

### `AlgoritmoGeneticoVideo`

- **Arquivo:** `src/presentations/algoritmo-genetico/`
- **Formato:** 1080×1350, 30s, 30fps
- **Tema:** Algoritmo genético — evoluir soluções (seleção → crossover → mutação) em vez de testar todas por força bruta
- **Saída:** `out/algoritmo-genetico.mp4`
- **Áudio:** sem trilha por enquanto (sem `AudioTrack`)
- **Narrativa:** metáfora visual **gene verde = correto**. O protagonista é o cromossomo (`<Chromosome>`): a combinação-alvo toda verde aparece no hook, a população começa colorida (errada), a seleção destaca a elite verde, o crossover gera um filho mais verde e a convergência fecha tudo verde. Exercita os kits novos `genetic` (`Chromosome`/`Population`) e `charts` (`BarChart`).

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook — força bruta explode (`8×10³⁸`) → combinação-alvo (toda verde) |
| 2 | 120–284 | 4–9.5s | População inicial — `<Population>` com fitness baixo/variado |
| 3 | 285–434 | 9.5–14.5s | Seleção — `highlightTop={2}` (glow de elite) + resto esmaecido |
| 4 | 435–614 | 14.5–20.5s | Crossover — Pai A + Pai B → Filho com gene mutado (↺) |
| 5 | 615–794 | 20.5–26.5s | Convergência — `<BarChart>` fitness G1→G20 + alvo resolvido (payoff `20 gerações, não 8×10³⁸`) |
| 6 | 795–899 | 26.5–30s | CTA — "Algoritmo genético ou força bruta?" + fade pro loop |

**Cores do tema:** `correct`/`elite` `#34d399` (verde — gene certo) · `geneRed` `#f87171` · `geneAmber` `#fbbf24` · `geneBlue` `#38bdf8` · `genePurple` `#a78bfa`
