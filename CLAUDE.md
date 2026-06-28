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

# Render de uma composição específica — o ID e a saída são POSICIONAIS.
# (NÃO use --composition=… : o Remotion ignora e cai no seletor interativo,
#  travando o render. Mesma regra do `remotion still`.)
npx remotion render src/index.ts CapDatabaseChoiceVideo out/cap-database-choice.mp4 \
  --browser-executable=/usr/bin/chromium-browser

# Render da variante Reels/Stories (9:16) — sufixo "Reel" no id
npx remotion render src/index.ts VectorDbPerformanceVideoReel out/vector-db-performance-reel.mp4 \
  --browser-executable=/usr/bin/chromium-browser

# Verificar tipos TypeScript (sem emitir arquivos)
npx tsc --noEmit

# Quality gate
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint (lint:fix para auto-corrigir)
npm run format       # Prettier --write (format:check só verifica)
npm run check        # typecheck + lint + format:check (tudo de uma vez)
```

> **Slash commands** (`.claude/commands/`): `/check` roda o quality gate e corrige
> o que der; `/publicar-dia <N>` orquestra o pipeline de agents (roteirista →
> engenheiro-remotion → check → sonoplasta → revisor + peças irmãs) para um dia
> do plano de conteúdo, parando antes do render.

> **Importante:** o `npm run render` (sem args) embute `--browser-executable`, mas
> para uma composição específica chame `npx remotion render` direto, passando
> **ID e saída como argumentos posicionais** + o `--browser-executable`.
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
| `<NeonText text emphasisAt emphasisColor>` | Destaque grande/luminoso que acende e troca de cor na ênfase (look neon) |
| `<BrandCard logo name color>` | Logo como protagonista (via `react-icons/si`) em card neon flutuante |
| `<FocusGroup>` + `<Focusable id>` | Foco dirigido: esmaece tudo menos o bloco em foco + contorno brilhante |

> **Kit neon (`src/lib/fx/`) — identidade visual do canal.** Look "terminal
> high-tech": fundo `SceneBackground variant="grid"`, glow (`neonText`/`neonBox`/
> `neonStroke`), props opt-in `<CaptionText neon>`, `<AnimatedCard neon float>` e
> aresta de grafo `{ glow: true }`, mais rosa-choque `HUES.pink`. Tudo desligado
> por default. API completa em `src/lib/COMPONENTS.md` (seção "Kit neon").
> Preview: composição `NeonShowcase`.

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

## Regras obrigatórias para novas apresentações

Toda apresentação nova (e revisão de existente) DEVE seguir as três regras
abaixo. São inegociáveis — se uma cena precisar violar, justifique no comentário
da cena. A skill `nova-apresentacao` automatiza esse padrão.

1. **Multi-idioma desde o início (i18n).** Nunca hardcode texto em cena/
   componente. Strings vivem em `src/presentations/<nome>/i18n.ts`
   (`defineStrings({ pt, en, es })`); `locale` é prop da `<Composition>` com
   `<LocaleProvider>`; textos de largura fixa usam `CaptionText fitWidth`/
   `<FitText>`; números via `INTL_LOCALE[locale]`. Áudio é agnóstico de idioma
   (sem narração) → o mesmo `AudioTrack` serve as três línguas. Render dos três:
   `npm run render:i18n -- <CompId> <slug>`. (Kit: `src/lib/i18n/`.)
2. **Um ator (protagonista visual único).** Um mesmo objeto/dado atravessa as
   cenas e carrega a narrativa: aparece na dor do hook, reaparece transformado
   no meio e protagoniza o payoff concentrado. Ex.: a query `"tênis de corrida"`
   (vector-db); o dataset `1M→1B vetores` (pgvector). Defina o ator ANTES de
   escrever cenas. Cena sem o ator = slide solto → refazer.
3. **Identidade visual neon/terminal.** O canal tem uma cara fixa — toda
   apresentação nova nasce nela: fundo escuro com grade
   (`SceneBackground variant="grid"`), destaques **luminosos** (glow neon em
   texto/borda/SVG via `neonText`/`neonBox`/`neonStroke` e props `neon`), números/
   frases-chave em `<NeonText>` que **trocam de cor na ênfase**, **logos como
   protagonistas** em `<BrandCard>`, fluxogramas com `<AnimatedGraph>` (arestas
   `glow` + `packets` de luz correndo) e **foco dirigido** (`<FocusGroup>`/
   `<Focusable>`: escurece o resto, acende o bloco explicado). Paleta neon em
   `NEON`/`HUES.pink`. Os componentes são opt-in — ligar conscientemente, sem
   exagerar o glow a ponto de ferir a legibilidade (diretriz 6). Kit: `src/lib/fx/`.

Referência canônica das regras 1–2: `src/presentations/vector-db-performance/`;
da regra 3 (look neon), a composição `NeonShowcase` e `src/lib/COMPONENTS.md`.

## Adicionando uma nova apresentação

0. **Definir o ator** e o arco (hook invertido → meio → payoff → CTA) — regra 2.
1. Criar `src/presentations/<nome>/i18n.ts` (`defineStrings`) — regra 1, antes das cenas.
2. Criar `src/presentations/<nome>/Composition.tsx` com props `locale?` e `music?`,
   envolvendo as cenas em `<LocaleProvider locale dictionaries>`.
3. Criar `src/presentations/<nome>/index.ts` — exportar o componente e um objeto `<camelCase>Meta`:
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
4. Importar e registrar em `src/Root.tsx` (composição 4:5 + variante `<id>Reel`
   com `music={false}` dentro de `<ReelFrame>`).
5. **Aplicar a identidade visual (regra 3):** fundo `SceneBackground variant="grid"`,
   destaques com glow/`<NeonText>`, `<BrandCard>` para logos, `<AnimatedGraph>`
   com `glow`+`packets` e `<FocusGroup>` onde houver diagrama com partes a focar.
6. Áudio com a skill `gerar-musica` (duas faixas). Render com a skill `renderizar`.

## Diretrizes de conteúdo — fluidez para Instagram

Regras editoriais para todo vídeo novo (e para revisar os existentes). Vieram do
redesign do `VectorDbPerformanceVideo` — quando uma cena violar uma regra,
justifique no comentário da cena.

> **Como montar a animação/layout de um vídeo novo:** playbook prescritivo em
> [`docs/guia-montar-animacao.md`](docs/guia-montar-animacao.md) — tamanhos
> mínimos de fonte (≥24px), zona segura, easing de entrada (ease-out), tempo de
> permanência do texto, disciplina de glow (só ≥40px), números grandes e foco
> dirigido, com checklist por cena. Os defaults seguros já estão embutidos no kit
> (`ReelFrame`, `useAnimateIn`, `CaptionText`). Evidência: `docs/deep-research/melhorias-layout-videos.md`.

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
10. **Renderizar SEMPRE já com a trilha embutida** (regra do dono): `music`
    ligado por padrão na composição **e na variante Reel** — não entregar MP4
    mudo que exija reedição/reupload depois. Preferir **reusar/transformar**
    uma faixa existente (ordem: reusar → royalty-free → gerar por IA). A nota
    antiga "Reel com `music={false}`, música entra pela biblioteca do Instagram"
    fica **deprecada** para apresentações novas — só vale se o dono pedir o Reel
    mudo explicitamente naquele caso.

## Formatos de publicação

- **LinkedIn / feed do Instagram:** 1080×1350 (4:5) — formato nativo das composições.
- **Reels / Stories (9:16):** cada apresentação tem uma variante `<id>Reel` (1080×1920)
  registrada no `Root.tsx`, que reutiliza as mesmas cenas dentro de `<ReelFrame>` —
  o conteúdo fica na área segura central (UI do Instagram cobre ~140px no topo e
  ~260px na base). O `<ReelFrame>` **escala preservando a proporção** (fit +
  centralizado, sem stretch) — passe `contentWidth/contentHeight` (= `meta.width/
  height`) para o fit correto; sem isso o 4:5 sairia distorcido na vertical.
  Nenhuma cena precisa ser duplicada. **A variante Reel também renderiza já com a
  trilha** (regra 10) — `music` ligado por padrão.

## Como montar uma postagem — estratégia baseada em pesquisa

> Síntese **acionável** do deep-research verificado (jun/2026; verificação
> adversarial, 15 findings confirmadas / 10 refutadas). Citações e evidência
> completas em [`docs/deep-research/melhorias-pipeline.md`](docs/deep-research/melhorias-pipeline.md)
> e o cruzamento com a auditoria do código em
> [`docs/auditoria-qualidade-componentes.md`](docs/auditoria-qualidade-componentes.md).
> **Confiança:** formato/distribuição = fontes primárias (estudo Buffer 52M+
> posts, docs oficiais) → forte; retenção = corroboração direcional (blogs) →
> tratar números como indicativos. O que falhou na verificação está na regra 6 —
> **não usar.**

### 1. Formato campeão por plataforma (evidência forte)

Alcance e engajamento são alavancas **diferentes**, e o formato campeão **muda por
plataforma**. Toda peça nasce nas duas, em paralelo (é o padrão "duas peças, um
conceito" — vídeo + carrossel irmão):

- **Instagram → Reel (9:16) é o motor de ALCANCE.** Reels alcançam ~2,25× mais
  gente que imagem única. Otimizar o Reel para *alcance*: hook + completion +
  loop invisível.
- **LinkedIn → carrossel-PDF é o ativo PRIMÁRIO.** É o formato de maior
  engajamento de qualquer plataforma medida (mediana 21,77%, +196% vs vídeo). No
  LinkedIn o carrossel **não é subproduto do vídeo** — é a peça principal.
- **Não espere um formato otimizar os dois.** Medir Reel por alcance/views;
  carrossel por saves/comentários — separadamente.

### 2. Abertura: os primeiros ~1,5s / o slide 1 decidem a distribuição (evidência média)

A distribuição de short-form é *gated* por skip/swipe-away nos primeiros segundos
(o "skip rate" é fator declarado de ranqueamento de Reels). Logo:

- **Reel:** dor concreta no frame 0 (o "hook invertido" — ex.: query falhando
  com ✗), nunca title-card abstrato. Conflito visual mais forte no primeiro ~1,5s.
- **Carrossel:** o **slide 1 É o hook** — mesma regra. Promete/provoca antes de
  explicar; o leitor decide deslizar no slide 1, não na capa institucional.

### 3. Duração e ritmo (evidência média)

- Faixa validada: ~15-30s (snackable) a ~25-45s (mini-tutorial com ritmo
  apertado). **Nossos 22-34s estão na faixa — manter.**
- **Completion rate pesa mais que duração absoluta.** Cortar repetição
  penúltima-cena→conclusão (diretriz 4): devolver tempo ao vídeo sobe o
  completion, que vale mais que +3s de conteúdo.

### 4. Como montar o carrossel-PDF (estrutura canônica)

Carrossel é composição dirigida por prop `slide` (0–N) + `locale` (schema Zod →
dropdowns no Studio). Referências: `StoragePageCarousel` e `OutputVsInputCarousel`.
Estrutura de slides:

| Slide | Papel |
|-------|-------|
| 1 | **Hook** — dor/promessa que faz deslizar (NÃO é capa institucional) |
| 2 | Virada/tese — reenquadra o problema |
| 3 … N-1 | **Uma ideia legível por slide** — salvável, sem empilhar 3 conceitos |
| N-1 | **Coração** — o slide mais salvável (o "como fazer"/payoff prático). Se o Reel irmão já existe, este é o **ângulo NOVO** pra quem já viu o vídeo |
| N | Fecho — pergunta de 2 lados; **hashtags e a pergunta vão na legenda**, não no slide |

Regras inegociáveis do carrossel (herdam as 3 regras obrigatórias + diretrizes):

- **i18n desde o início** — dicionário **compartilhado com o Reel pareado** (sem
  fork de strings). Termos crus (`ctid`, `8 KB`…) em mono via `CodeBadge`, fora
  do dicionário.
- **Ator único** atravessa os slides — o mesmo primitivo/dado do vídeo.
- **Identidade neon**, com o gotcha de empilhamento: primeiro plano sobre
  `<SceneBackground>` precisa de `position:relative; zIndex:1` (SVG cru e
  `div`/chips com `background` são cobertos senão).
- **Ângulo deslocado do vídeo** — carrossel rende mais *saves*; dar algo NOVO a
  quem já viu o Reel (ex.: o "onde cortar primeiro" do output-vs-input).
- **Publicar staggered** — alguns dias após o vídeo, não no mesmo feed/dia.
- Render: `npm run render:carousel -- <CompId> <slug> <nSlides> [locale...]` →
  PNGs + 1 PDF lossless por idioma (lógica em `scripts/render-carousel.sh`).

### 5. Distribuição e cadência

- **Staggered, não simultâneo** — vídeo e carrossel do mesmo conceito em dias
  diferentes (não competir consigo no mesmo feed).
- **Multi-plataforma via Postiz** (self-host, REST `/public/v1`): **limite de 90
  requests/hora** no create-post — respeitar ao agendar o plano de 30 dias em lote.
- **Cadência consistente** alimenta o algoritmo (os planos de 30 dias servem a isso).

### 6. NÃO usar (claims refutadas na verificação adversarial)

Números que circulam mas **falharam** na verificação — não citar, não otimizar
por eles: "Reel ótimo 60-90s"; "85% assistido sem som"; "primeiros 3s → +65% de
chance de chegar aos 10s"; "vídeo no LinkedIn 3× texto"; regras de "fonte mínima
40-60px / 30 caracteres por linha". Para **legibilidade/tipografia**, guiar pela
auditoria interna (`docs/auditoria-qualidade-componentes.md`) — a evidência web
dessa frente não sobreviveu à verificação.

## Geração multi-idioma (i18n)

Uma mesma composição gera o vídeo em vários idiomas (PT/EN/ES) **sem duplicar
cenas nem mexer no timing**. O kit fica em `src/lib/i18n/` (API em
`COMPONENTS.md`). Premissa central: **o áudio é agnóstico de idioma** — não há
narração, só trilha + SFX disparados por *frame*/evento visual. Logo o sync
medido por RMS (drop, riser) é preservado de graça nas três línguas; só o texto
na tela muda.

**Padrão (3 passos, ver `vector-db-performance/` como referência):**

1. `i18n.ts` — `defineStrings({ pt, en, es })`. Só texto traduzível; termos
   técnicos (HNSW, O(N), nomes de produtos) ficam fora. Termos-protagonistas em
   `terms` e compostos nas frases que os reusam (a busca atravessa as cenas
   coerente em qualquer idioma).
2. `Composition.tsx` — prop `locale?: Locale` (default `'pt'`) e
   `<LocaleProvider locale dictionaries>` embrulhando as cenas.
3. cenas/componentes — `const t = useStrings()`; texto de largura fixa usa
   `<FitText>` ou `CaptionText fitWidth={…}` (encolhe a fonte p/ caber, nunca
   cresce — traduções mais longas cabem no mesmo espaço/tempo). Números via
   `toLocaleString(INTL_LOCALE[locale])` (1.000.000 em PT/ES vs 1,000,000 em EN).

**Render:** `scripts/render-i18n.sh <Composicao> <slug> [locale...]` → um arquivo
por idioma em `out/<locale>/<slug>.mp4`. Sem argumentos de idioma, renderiza os três.

> **Não usar voz/TTS por idioma** enquanto o timing for travado na trilha: a
> duração da narração muda por língua e desmonta o drop frame-locked.

## Áudio: reusar/transformar antes de gerar

**Nem toda apresentação precisa de música nova.** Antes de gastar geração por
IA, prefira **reusar uma faixa existente** (`public/music/*/`), possivelmente
**transformada** para soar diferente — slowed, acelerada, pitch, reverse (o
`sfx/riser.mp3` já é o `whoosh` revertido + esticado). Use a skill `gerar-musica`
(que cobre os dois caminhos) e:

```bash
npm run music:fx -- slowed public/music/<apr-A>/drop.mp3 public/music/<apr-B>/tension.mp3 0.85
# slow | fast | slowed | spedup | reverse ; depois remeça o downbeat
```

Ordem de preferência: **reusar/transformar → royalty-free (Incompetech) → gerar por IA**.

## Geração de música por IA (Suno API)

Quando reusar não servir, trilhas podem ser geradas via Suno (sunoapi.org) e
baixadas como candidatas. Token em `.env` (`SUNO_API_KEY` — **gitignored, nunca
commitar**; `.env.example` é a referência versionável).

```bash
# valida token e mostra saldo (não gasta crédito de geração)
set -a; source .env; set +a
curl -s -H "Authorization: Bearer $SUNO_API_KEY" "$SUNO_API_BASE/api/v1/generate/credit"

# gera faixas instrumentais (2 candidatas por faixa) — usa polling, sem webhook
npm run music:gen -- \
  --out public/music/<apresentação>/candidates \
  --model V4_5 \
  --track "tension:tense minimal dark electronic build-up, no drop, cinematic" \
  --track "drop:energetic uplifting electronic drop, driving beat, triumphant"
```

Fluxo: `scripts/gen-music.mjs` dispara `POST /api/v1/generate`
(`customMode+instrumental`), faz polling em `GET /api/v1/generate/record-info`
até `status=SUCCESS` e baixa cada `audioUrl` para `candidates/` (pasta
gitignored). **Depois é processo manual:** ouvir, escolher a faixa final, movê-la
para `public/music/<apresentação>/{tension,drop}.mp3`, então medir o downbeat por
RMS (ffmpeg) e montar o `AudioTrack` de duas faixas (ver diretrizes 8–9).

> **Licença:** Suno concede direitos comerciais da saída nos planos pagos —
> confira o plano da sua conta antes de publicar.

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
- **Áudio:** duas faixas (diretriz 8), geradas por IA (Suno). `tension.mp3` cobre frames 0–449 (fase do problema) e corta para `drop.mp3` no **frame 450** (`startFrom=15` — downbeat medido por RMS em 0.50s). Riser 430–450 + `network-break` no 450 (o nó "racha"). SFX: pops nos cards/shards, whooshes nos pushes do `SceneSlide`, click no CTA. Variante Reel renderiza com `music={false}`.
- **Narrativa (redesenho Trilha A):** protagonista é o **dataset crescente** — `1.000.000 vetores` num nó Postgres suando (hook invertido, p99 escalando ao vermelho), que salta `1.000.000 → 1.000.000.000` na virada (cena 4 = drop), estourando o nó único → cluster de shards do Milvus. Hook invertido + payoff concentrado num beat + fusão trade-off/conclusão em payoff + CTA, seguindo as diretrizes.

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook invertido — 1 nó Postgres com 1M vetores, p99 escalando → "extensão ou dedicado?" |
| 2 | 120–299 | 4–10s | Arquitetura — app→PG único vs cluster (proxy/query/data/index) |
| 3 | 300–449 | 10–15s | Consulta — SQL com `<=>` e JOIN vs `client.search()` com filtro escalar |
| 4 | 450–629 | 15–21s | **Virada/drop** — payoff `~~1.000.000~~ → 1.000.000.000`; vertical (1 nó) vs horizontal (shards) |
| 5 | 630–779 | 21–26s | Payoff do trade-off — simplicidade que você já opera vs escala dedicada (ToolCards) |
| 6 | 780–899 | 26–30s | CTA — "Comece no pgvector ou já vai de dedicado?" + fade pro loop |

**Cores do tema:** `pg` `#38bdf8` · `milvus` `#a78bfa` · `success` `#34d399` · `danger` `#f87171` · `warn` `#fbbf24`

### `VectorDbPerformanceVideo`

- **Arquivo:** `src/presentations/vector-db-performance/`
- **Formato:** 1080×1350, 27s, 30fps
- **Tema:** Vector databases e desempenho — embeddings, força bruta O(N) vs índice HNSW O(log N), trade-off velocidade × recall
- **Saída:** `out/<locale>/vector-db-performance.mp4` (PT/EN/ES)
- **i18n:** apresentação **de referência** do kit multi-idioma (ver seção "Geração multi-idioma"). Strings em `i18n.ts`; `locale` via prop; render com `scripts/render-i18n.sh VectorDbPerformanceVideo vector-db-performance`.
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

---

### `StoragePageVideo` + `StoragePageCarousel`

- **Arquivo:** `src/presentations/storage-page/`
- **Plano:** "Banco por dentro" (tema único) — Semana 1 "Onde o dado mora". O **carrossel-PDF é o Dia 1** (LinkedIn) e o **Reel é o Dia 2** (Instagram): duas peças, um conceito.
- **Tema:** uma página de disco de **8 KB** — por que o banco lê o *bloco* inteiro, não a "linha". Anatomia (page header · item pointers · espaço livre · tuplas), `heap`, `ctid = (página, offset)` e por que o índice (que guarda só `(página, item)`) é rápido.
- **Ator único:** o primitivo **`<StoragePage>`** (`components/StoragePage.tsx`) — o MESMO bloco de 8 KB atravessa as duas peças: nasce vazio (hook) → ganha header+ponteiros+tuplas com o espaço livre encolhendo → uma tupla acende em verde com o `ctid` → é endereçada pelo índice.
- **i18n compartilhado:** `i18n.ts` (`defineStrings` pt/en/es) é importado pelo Reel **e** pelo carrossel — sem fork de strings. Termos crus (`ctid`, `heap`, `8 KB`, `VACUUM`…) ficam em mono via `CodeBadge`, fora do dicionário. Roteiro/strings de referência: `docs/carrosseis/dia-01-pagina-8kb.md`.
- **Áudio:** **reuso** da trilha calma da série (`db-internals/main.mp3`) na variante *slowed* `public/music/storage-page/main.mp3` — faixa única com fade + SFX (whoosh nas trocas, pop no ator/ctid, click no CTA). `AudioTrack` gated por `music`, mas **ligado por padrão** (vídeo renderiza já com trilha, inclusive a variante Reel — ver regra abaixo).

**Reel `StoragePageVideo`** — 1080×1350, 30s, 30fps. Variante `StoragePageVideoReel` (9:16) registrada no `Root.tsx` — **locale-aware** (repassa `locale` via schema/inputProps, diferente do `.map` genérico de Reels) e com trilha embutida (regra 10). Render i18n:

```bash
npm run render:i18n -- StoragePageVideo     storage-page       # feed 4:5 → out/<locale>/storage-page.mp4
npm run render:i18n -- StoragePageVideoReel storage-page-reel  # Reel 9:16 → out/<locale>/storage-page-reel.mp4
```

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook invertido — a "linha" de planilha carimbada ✗ → a página vazia de 8 KB |
| 2 | 120–239 | 4–8s | O banco lê o *bloco* inteiro — I/O do disco → página cheia (`1 página = 1 I/O`) |
| 3 | 240–389 | 8–13s | Anatomia — header · item pointers ↓ · espaço livre · tuplas ↑ (rótulos i18n) |
| 4 | 390–509 | 13–17s | A página enche de tuplas; `heap` = pilha de páginas |
| 5 | 510–659 | 17–22s | Endereço — tupla acende em verde + `ctid (0, 2)` / `ctid = (página, offset)` |
| 6 | 660–779 | 22–26s | Índice guarda só `(página, item)` → 1 página lida, não a tabela toda |
| 7 | 780–899 | 26–30s | CTA — "autovacuum ou fillfactor na mão?" + fade pro loop |

**Carrossel `StoragePageCarousel`** — 1080×1350 (4:5), composição **dirigida por prop** `slide` (0–6) + `locale` (schema Zod → dropdowns no Studio). Cada slide é estático; o still é capturado num frame assentado. Os 7 slides espelham os 7 beats acima; o slide 7 é o fecho de série ("agora você sabe ONDE mora · próximo andar"), com a pergunta de 2 lados + hashtags indo na legenda (`cta.body` / `hashtags` do dicionário).

```bash
# 7 PNGs por idioma + 1 PDF lossless por idioma (pt en es)
npm run render:carousel -- StoragePageCarousel carrossel-dia-01 7
# saída: out/<locale>/carrossel-dia-01/slide-N.png + out/<locale>/carrossel-dia-01.pdf
```

> O PDF é montado embutindo o IDAT de cada PNG (8-bit RGB) direto como XObject
> `/FlateDecode` — lossless, sem reencodar e sem depender de libjpeg (que falta
> neste ambiente). Lógica em `scripts/render-carousel.sh`.

**Cores do tema:** `page` `#38bdf8` (ciano — página/header) · `pointer` `#fbbf24` (âmbar — item pointers) · `tuple` `#a78bfa` (roxo — tuplas) · `hit` `#34d399` (verde — acerto/ctid) · `miss` `#f87171` (vermelho — a quebra de modelo)

---

### `OutputVsInputVideo`

- **Arquivo:** `src/presentations/output-vs-input/`
- **Formato:** 1080×1350, 22s, 30fps (variante `OutputVsInputVideoReel` 9:16)
- **Série:** Dia 1 de "CLIs de IA para dev" (`docs/plano-conteudo-30-dias-cli-ia.md`). Roteiro/legenda: `docs/carrosseis/dia-01-output-vs-input.md`.
- **Tema:** por que Claude e ChatGPT/OpenAI cobram ~5× mais por token de **output** que de **input** — input = 1 passe paralelo (prefill, barato); output = N passes sequenciais, limitado por memória (decode, caro). A tabela de preço confirma (sempre 5×).
- **Saídas:** `out/output-vs-input.mp4` (4:5) + `out/output-vs-input-reel.mp4` (9:16)
- **Ator:** 1 request que se parte em pergunta (barata) × resposta (cara). Logos OpenAI/ChatGPT (`SiOpenai`) e Claude (`SiClaude`) como protagonistas recorrentes (4 das 5 cenas cada), via `<BrandCard>`.
- **Áudio:** trilha calma reusada (`storage-page/main.mp3` slowed → `music/output-vs-input/main.mp3`, 22s) + SFX discretos; tom "diário de engenharia", sem esquema tensão→drop. `AudioTrack` gated por `music` (ligado por padrão, inclusive no Reel — regra 10).
- **i18n:** não (série LinkedIn-first PT-BR; strings centralizadas em `strings.ts` para migração futura).

> ⚠️ **Gotcha de layout (resolvido):** `<SceneBackground>` é um `AbsoluteFill` (elemento posicionado) → pela ordem de pintura do CSS ele cobre conteúdo de bloco/inline **não-posicionado** desenhado depois: `<svg>` cru (ex.: `<BarChart>`), `<div>`/`<span>` com `background` (chips de token, cards de ação). Sempre embrulhe o primeiro plano em `position:relative; zIndex:1` quando a cena/slide tiver esses elementos sobre `SceneBackground`. Texto puro (`CaptionText`/`NeonText`) não sofre porque cria contexto de empilhamento próprio. (Pegou o `BarChart` da cena 4 do vídeo **e** os chips/cards dos slides 3/4/6 do carrossel.)

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–104 | 0–3,5s | Hook — "1 request" se parte; $ input × output, "5×" acende (NeonText) |
| 2 | 105–269 | 3,5–9s | Input = 1 passe paralelo (ler a pergunta, barato) |
| 3 | 270–479 | 9–16s | Output = N passes sequenciais, 1 token por vez, limitado por memória (caro) |
| 4 | 480–599 | 16–20s | BarChart: output sempre 5× input (Haiku $1/$5 · Sonnet $3/$15 · Opus $5/$25) |
| 5 | 600–659 | 20–22s | "A resposta é onde mora a conta. Corte a saída primeiro." + fade pro loop |

**Cores do tema:** input/pergunta `#38bdf8` (ciano, barato) · output/resposta `#f87171` (vermelho, caro) · acento/selo `#fbbf24` (âmbar) · OpenAI `#10A37F` · Claude `#D97757`

#### Carrossel-PDF irmão — `OutputVsInputCarousel`

Peça irmã do vídeo (padrão "duas peças, um conceito", como storage-page). MESMO
conceito (output ~5× input), **ângulo deslocado para o prático/salvável** — o
slide 6 ("onde cortar primeiro") é o coração, pra quem viu o vídeo ainda levar
algo novo. Composição dirigida por prop `slide` (0–6) + `locale` (PT-only;
`locale` só existe no schema por compat. com `render-carousel.sh`). 7 slides
estáticos reusando o mesmo ator (1 request) e os logos OpenAI/Claude. Strings em
`strings.ts` (`STRINGS.carousel.s1…s7`), reaproveitando os rótulos do BarChart de
`scene4`. **Publicar staggered** (uns dias após o vídeo, não no mesmo feed/dia) —
carrossel rende mais *saves* no LinkedIn que vídeo nativo.

```bash
# 7 PNGs + 1 PDF lossless (só pt — sem i18n)
npm run render:carousel -- OutputVsInputCarousel carrossel-output-vs-input 7 pt
# saída: out/pt/carrossel-output-vs-input/slide-N.png + out/pt/carrossel-output-vs-input.pdf
```

| Slide | Conteúdo |
|-------|----------|
| 1 | Hook — 1 request → pergunta `$` × resposta `$$$$$`, "5×" âmbar |
| 2 | Virada — "margem do provedor" riscado → "É física do hardware" |
| 3 | Input = 1 passe paralelo (tokens da pergunta juntos + logo OpenAI) |
| 4 | Output = N passes sequenciais (token → ↻ rede → token + logo Claude) |
| 5 | Tabela — BarChart Haiku/Sonnet/Opus, sempre 5× |
| 6 | **Coração** — onde cortar primeiro: 100 de saída ≈ 500 de prompt + 3 ações |
| 7 | Fecho — "a pergunta é barata, quem pesa é a resposta" (pergunta+hashtags na legenda) |

---

### `TicketSalesVideo`

- **Arquivo:** `src/presentations/ticket-sales/`
- **Formato:** 1080×1350, 26s, 30fps (variante `TicketSalesVideoReel` 9:16)
- **Tema:** engenharia de **alta demanda** na venda de ingressos da Copa — fila virtual na borda, sorteio aleatório anti-bot (vs FIFO), **lock distribuído** por assento e reserva com **TTL**. Recorte técnico de um vídeo-fonte que só falava de microeconomia (toda a engenharia entrou como contexto de indústria, estilo Ticketmaster).
- **Saídas:** `out/<locale>/ticket-sales.mp4` (4:5) + `out/<locale>/ticket-sales-reel.mp4` (9:16)
- **i18n:** PT/EN/ES (`i18n.ts` `defineStrings`). Termos crus fora do dicionário: `503`, `FIFO`, `Lock`, `TTL`, `QR`. Render: `npm run render:i18n -- TicketSalesVideo ticket-sales` e `... TicketSalesVideoReel ticket-sales-reel`.
- **Ator único:** **1 pedido de ingresso** = token âmbar luminoso (`<HeroToken>`, promovido ao kit `src/lib/` — ator recorrente da "série Copa", glifo via `react-icons`, não emoji) — visível já no frame 0 (entre 500 mil), esmagado no 503 (hook), salvo pela fila virtual, sorteado, único a cravar o **Lock** do assento (acende verde no payoff), e some sob o **TTL** até virar QR.
- **Áudio:** **duas faixas reusadas da "série Copa"** (`AudioTrack.tsx`, gated por `music`, **ligado por padrão** inclusive no Reel — regra 10). As MESMAS faixas do `dynamic-pricing` (copiadas p/ `public/music/ticket-sales/` — a série tem uma sonoridade só): `tension.mp3` cama do problema (overload/503/demanda, frames 0–149, dip 128–149) corta para `drop.mp3` no **CORTE SECO do frame 150** (virada demanda→fila, `startFrom=450`). SFX: `network-break` no 503 (~30), riser 130–150, whooshes nos `SceneSlide` (~50/252/402/552/672 — 2→3 é corte seco, sem whoosh), pops no BarChart (~90)/admissão (~210)/QR (~636), ticks do sorteio (~290/308/326) + pop do sorteado (~390), click do lock @476 (`10.000 → 1` âmbar→verde), click do CTA (~704). Render i18n com trilha embutida em `out/<locale>/ticket-sales{,-reel}.mp4`.

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–60 | 0–2s | Hook — enxame esmaga o servidor, arestas quebram, `ERRO 503` (vermelho) |
| 2 | 60–150 | 2–5s | Demanda — `BarChart` desproporcional: 500.000 pedidos × 20.000 lugares |
| 3 | 150–270 | 5–9s | **(virada = corte seco)** Fila Virtual na borda (`FocusGroup`) entrega token ao herói |
| 4 | 270–420 | 9–14s | Sorteio anti-bot — nós embaralham os pacotes; "FIFO cai, sorteio salva" |
| 5 | 420–570 | 14–19s | **Payoff** — Lock distribuído: `10.000 → 1` (âmbar→verde), 1 dono do assento |
| 6 | 570–690 | 19–23s | TTL — relógio diminuindo sobre o assento (`TTL = 5 min`) → QR |
| 7 | 690–780 | 23–26s | CTA — "Ordem de chegada ou sorteio na fila?" + fade pro loop |

**Cores do tema:** `danger` `#f87171` (503/overload) · `queue` `#38bdf8` (fila/borda) · `hero` `#fbbf24` (âmbar — token-herói) · `lock` `#34d399` (verde — dono via lock) · `bot` `#a78bfa` (roxo — bots/sorteio)

#### Carrossel-PDF irmão — `TicketSalesCarousel`

Peça irmã do vídeo (padrão "duas peças, um conceito"). **Ângulo deslocado +
TÉCNICO** (diretriz do canal — slides são de engenharia, nunca consumidor): o
vídeo conta a NARRATIVA do fluxo (enxame→503→fila→sorteio→lock→TTL→QR); o
carrossel é o **build sheet de COMO SE CONSTRÓI** (mecanismos concretos,
salvável pra dev). Mesmo ator (token-pedido `<HeroToken>` âmbar→verde), mesmas
âncoras BR. Composição dirigida por `slide` (0–6) + `locale` (PT/EN/ES real,
locale-aware) — **i18n compartilhado** com o vídeo (bloco `carousel` no mesmo
`i18n.ts`, sem fork). Roteiro: `docs/carrosseis/ticket-sales-engenharia.md`.

```bash
npm run render:carousel -- TicketSalesCarousel carrossel-ticket-sales 7 pt en es
# saída: out/<locale>/carrossel-ticket-sales/slide-N.png + out/<locale>/carrossel-ticket-sales.pdf
```

| Slide | Conteúdo |
|-------|----------|
| 1 | Hook — `ERRO 503` no drop (enxame esmaga o servidor); "todo mundo chega no mesmo segundo — como o sistema não cai?" |
| 2 | Tese — nunca deixe a multidão bater no estoque direto; ponha uma **borda** entre demanda e core |
| 3 | Fila virtual = **token bucket / waiting room** com admissão por taxa (protege o core) |
| 4 | Sorteio vs FIFO — POR QUE `random()` (`p = 1/N`) vence o bot que FIFO premia |
| 5 | Comprar 1 assento é **seção crítica**: `acquire lock → reserva TTL → confirma → libera` (`10.000 → 1`); sem lock = overselling |
| 6 | **Coração** — pipeline ponta a ponta (`<AnimatedGraph>`): fila → admissão → sorteio → lock+reserva(TTL) → **pagamento idempotente** → QR |
| 7 | Fecho — pergunta técnica de 2 lados ("FIFO ou sorteio na fila?") + hashtags na legenda |

---

### `DynamicPricingVideo`

- **Arquivo:** `src/presentations/dynamic-pricing/`
- **Formato:** 1080×1350, 28s, 30fps (variante `DynamicPricingVideoReel` 9:16)
- **Série Copa — peça irmã do `TicketSalesVideo`:** mesmo domínio (venda de ingresso da Copa, Maracanã/Brasil×Argentina), mas o recorte é a **precificação dinâmica** (a microeconomia que o ticket-sales deixou de fora). Ângulo deslocado: aquele cobriu concorrência/locks; este, *como o preço é decidido*.
- **Tema:** *dynamic / demand-based pricing* — o preço não é fixo, flutua com sinais de demanda em tempo real (fila↑ · estoque↓ · ritmo de venda↑) que alimentam um "motor de preço". O "aha" microeconômico: existe **um** preço que maximiza a receita (pico da curva `P×Q`, U invertido); o algoritmo persegue esse pico.
- **Saídas:** `out/<locale>/dynamic-pricing.mp4` (4:5) + `out/<locale>/dynamic-pricing-reel.mp4` (9:16)
- **i18n:** PT/EN/ES (`i18n.ts` `defineStrings`). **Moeda locale-aware** via constante `CURRENCY` (pt `R$` · en `$` · es `US$`) **fora do dicionário**; o número-herói é o mesmo (350 → 620 → 890), só o símbolo muda. Termos crus fora do dicionário: `Maracanã`, números (via `INTL_LOCALE`), `P×Q`. `Brasil × Argentina` fica em `terms.match` (muda em EN/ES). Render: `npm run render:i18n -- DynamicPricingVideo dynamic-pricing` e `... DynamicPricingVideoReel dynamic-pricing-reel`.
- **Âncoras brasileiras (decisão do dono):** estádio = **Maracanã** → oferta/escassez `78.838 lugares`; evento de pico = **Brasil × Argentina**; moeda **R$** em PT (locale-aware nos demais).
- **Ator único:** **o preço de 1 ingresso** = o MESMO `<HeroToken>` âmbar da série (glifo `$` via `FiDollarSign`), que salta sozinho no hook (`R$ 350 → R$ 620`), é puxado pelos sinais de demanda no meio, e **trava em verde no único ponto de receita máxima** (`R$ 890`) no payoff.
- **Componente novo:** `components/RevenueCurve.tsx` — curva com draw-on (modo `demand` = decrescente · `revenue` = U invertido) + marcador-bolinha que varre e assenta no pico (âmbar→verde). Não reusa `<ComplexityChart>` (aquele só desenha curvas Big-O monotônicas). Mostra **forma**, sem escala/eixo numérico (anti-engano).
- **Áudio:** **duas faixas reusadas+transformadas** (`AudioTrack.tsx`, gated por `music`, **ligado por padrão** inclusive no Reel — regra 10). Trilha da "série Copa": `tension.mp3` = `pgvector-vs-milvus/tension.mp3` *slowed* 0.9 (dark/minimal, cama sob o problema, frames 0–419, dip 398–419); `drop.mp3` = `vector-db-performance/drop.mp3` ("Voxel Revolution") *slow* 0.92 (atempo, mantém pitch) — **tempo forte no CORTE SECO do frame 420** (`startFrom=450`: o downbeat 414 da fonte escala ao desacelerar). SFX: snap no ✗ (~40), whooshes nos `SceneSlide` (~80/222/582/702 — 3→4 é corte seco, sem whoosh), pops nos sinais (~108/150/186) e motor (~220), riser 400–420, ding/lock ~520, click no CTA ~734, fade pro loop 828–840. Render: `out/dynamic-pricing.mp4` (28s, vídeo+áudio confirmados).

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–90 | 0–3s | Hook invertido — refresh: o mesmo ingresso saltou `R$ 350 → R$ 620` sozinho; "✗ mudou sozinho?!" |
| 2 | 90–240 | 3–8s | "Não é aleatório" — 3 sinais (fila↑ · estoque↓ `78.838` · ritmo↑) fluem pro **motor de preço** (`FocusGroup`, um por vez) |
| 3 | 240–420 | 8–14s | Curva de **demanda** — preço↑ ⇒ compradores↓ (`RevenueCurve mode="demand"`) |
| 4 | 420–600 | 14–20s | **(virada = corte seco + drop @420) Payoff** — curva de receita `P×Q`; bolinha-preço assenta no **pico** (verde), `R$ 890`, `78.838 lugares no Maracanã` |
| 5 | 600–720 | 20–24s | Contraste — preço fixo: baixo→esgota (`$` na mesa) / alto→sobra assento; a sobra vira lucro do **cambista** (`BarChart`) |
| 6 | 720–840 | 24–28s | CTA — "Preço dinâmico: mercado justo ou exploração?" + fade pro loop |

**Cores do tema:** `demand` `#f87171` (vermelho — calor de demanda) · `supply` `#38bdf8` (ciano — oferta/estoque) · `hero` `#fbbf24` (âmbar — preço-herói) · `peak` `#34d399` (verde — ponto ótimo) · `indigo` `#a78bfa` (roxo — cambista/perda)

#### Carrossel-PDF irmão — `DynamicPricingCarousel`

Peça irmã do vídeo (padrão "duas peças, um conceito"). MESMO conceito e ator (o
preço-herói `<HeroToken>` âmbar→verde, `350→620→890`, mesmas âncoras BR), mas o
**ângulo é deslocado para ENGENHARIA**: o vídeo dá a INTUIÇÃO (por que o preço
sobe); o carrossel mostra **como se constrói o motor** (arquitetura/algoritmo,
salvável pra dev). Decisão editorial do canal: **slides são técnicos** — o
ângulo deslocado também é técnico, nunca pivota pro consumidor/lifestyle.
Composição dirigida por prop `slide` (0–6) + `locale` (PT/EN/ES real,
locale-aware como o `StoragePageCarousel` — **i18n compartilhado** com o vídeo:
strings no bloco `carousel` do mesmo `i18n.ts`, sem fork). 7 slides estáticos.
**Publicar staggered** (dias após o vídeo). Roteiro:
`docs/carrosseis/dynamic-pricing-precificacao.md`.

```bash
# 7 PNGs + 1 PDF lossless por idioma (pt en es)
npm run render:carousel -- DynamicPricingCarousel carrossel-dynamic-pricing 7 pt en es
# saída: out/<locale>/carrossel-dynamic-pricing/slide-N.png + out/<locale>/carrossel-dynamic-pricing.pdf
```

| Slide | Conteúdo |
|-------|----------|
| 1 | Hook — o preço saltou `R$ 350 → R$ 620` sozinho no refresh; "tem um sistema decidindo em tempo real — como funciona por dentro?" |
| 2 | Tese — preço não é coluna fixa numa tabela (`seat/price` riscada); é `preço = f(sinais)` rodando por request (computado, não armazenado) |
| 3 | Sinais = features — os 3 sinais viram um vetor (`taxa de demanda`, `vendidos/78.838`, `velocidade`, `tempo até o evento`) em janela deslizante |
| 4 | Otimização — loop ajusta P, mede conversão, reestima `R = P×Q` perseguindo `dR/dP = 0` (reusa `RevenueCurve`, pico verde) |
| 5 | Guardrails — piso/teto, passo máximo por intervalo, rate-limit; sem clamp o preço dispara (vira lucro do cambista) |
| 6 | **Coração** — a arquitetura ponta a ponta (`<AnimatedGraph>`): sinais → feature store (TTL) → pricing service (cacheado) → preço servido → **lock de preço no checkout com TTL** (gancho com `TicketSalesVideo`) |
| 7 | Fecho — pergunta técnica de 2 lados ("regra de preço fixa ou motor adaptativo?") + recap do pipeline; hashtags na legenda |

> **Gotcha de render (vale p/ TODA apresentação): nada de emoji colorido on-screen.**
> No Chrome headless deste ambiente (WSL2) não há fonte de emoji colorido → emoji
> vira "tofu" (□) no render. Use **`react-icons`** (SVG, sempre renderiza —
> convenção do canal: `react-icons/fi` p/ UI, `/di`/`/si` p/ tecnologias/logos).
> Símbolos Unicode comuns (`→ ↑ ↓ ⇒ ✗ ×`) renderizam normal — esses pode usar.
> O `<HeroToken glyph>` aceita `React.ReactNode` (passe um `<FiX/>`, não um emoji).
