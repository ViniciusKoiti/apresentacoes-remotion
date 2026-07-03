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
npx remotion render src/index.ts CapDatabaseChoiceVideo out/cap-database-choice.mp4

# Render da variante Reels/Stories (9:16) — sufixo "Reel" no id
npx remotion render src/index.ts VectorDbPerformanceVideoReel out/vector-db-performance-reel.mp4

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

> **Importante:** NÃO passe `--browser-executable` — nem em `npm run render`,
> nem em chamadas diretas de `npx remotion render`/`remotion still`. O
> `/usr/bin/chromium-browser` deste ambiente é um wrapper **snap**, que falha no
> WSL2 (erro de mount namespace do snapd). Use sempre o Chrome baixado pelo
> próprio Remotion (`node_modules/.remotion/chrome-headless-shell`), que
> funciona neste ambiente desde que as libs de sistema estejam instaladas
> (`libnss3 libnspr4 libgbm1 libasound2t64` — em Ubuntu novo é `libasound2t64`,
> não `libasound2`).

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
  footage/, images/         ← b-roll/fotos Pixabay (gitignored — ver abaixo)
  voice/                    ← narração TTS (gitignored — ver abaixo)
out/                        ← MP4s renderizados (não versionar)
```

Assets em `public/` são referenciados com `staticFile('sfx/whoosh.mp3')` dentro de `<Audio src={...} />`.

Candidatos de música ficam em `music/<nome>/candidates/` durante avaliação — remover após escolher a trilha final.

`public/footage/`, `public/images/` e `public/voice/` são **gitignored** (cache
local, não versionado — `footage/` sozinho já passa de 250MB). Apresentações
que os referenciam via `staticFile()` (ex.: `akita-perfil`, `unit-water-ai`) só
renderizam depois de regenerar esses assets num clone novo:
`npm run pixabay -- images "<query>" --count N` / `npm run pixabay -- videos "<query>" --count N`
(o script baixa os arquivos **e** grava o `CREDITS.md` de atribuição junto,
dentro de `public/images|footage/<slug>/`). Narração em `voice/` é gerada via
KittenTTS local (ver "Formato longo (narrado)").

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
| `<MemoryStrip mode cells>` | "Prateleira da memória": fita de células (array contíguo × lista com setas-ponteiro) |
| `<CinematicStage>` + `<CinematicCard>` | Herói 3D cinematográfico (Three.js) — material metálico/vidro, valor na face |

> **Kit cinematográfico 3D (`src/lib/three/`) — acabamento "render de produto".**
> Herói 3D via Three.js (`@remotion/three`) — materiais `copper`/`gold`/
> `darkChrome`/`glass`, ambiente que vira reflexo (presets `neon`/`studio`/`warm`),
> push-in de câmera e valor na face (o "dado"). **Opt-in e mais pesado que o 2D →
> usar em beats de hook/payoff.** Princípio de layering: 3D só pro herói, texto
> 2D Remotion POR CIMA. WebGL renderiza no headless (sem `--browser-executable`).
> API em `COMPONENTS.md` (seção "Kit cinematográfico 3D"). Preview: `CinematicShowcase`.

> **Kit movimento 2.5D (`src/lib/motion/`) — sensação de vídeo-propaganda em
> PURO 2D.** `<CameraRig zoom driftX driftY>` (push-in lento + deriva
> senoidal), `<ParallaxScene>`+`<ParallaxLayer depth>` (câmera compartilhada +
> N camadas), `<Tilt2p5D delay fromDeg axis>` (entrada com rotação em
> perspectiva que assenta reto) e `<LightSweep>` (glint varrendo). **Mais leve
> que o 3D → usar em transições/revelações e em beats médios** (não precisa do
> WebGL completo). API em `COMPONENTS.md`. Preview: composição `MotionDemo`.

> **Alternância de profundidade entre cenas (regra de movimento).** Nenhum
> vídeo novo fica 100% estático em 2D nem 100% em 3D — varie o nível de
> profundidade por beat, seguindo a hierarquia de custo/impacto: **3D**
> (`src/lib/three/`) só nos beats de maior impacto (hook e payoff); **2.5D**
> (`src/lib/motion/`) em transições/revelações e beats médios (dá volume sem o
> peso do WebGL); **2D puro** em beats secundários (trade-off, CTA). O
> `roteirista` decide o nível por cena no roteiro (regra 3/notas para o
> engenheiro); o `engenheiro-remotion` implementa. Referência: `BTreeIndexVideo`
> (Reel D9, primeira peça a aplicar a alternância nas 3 camadas).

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
> duração da narração muda por língua e desmonta o drop frame-locked. Vale só
> pro formato **curto** (Reels/Shorts) — ver "Formato longo (narrado)" abaixo
> pra onde a narração entra.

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

## Formato longo (narrado) — planejado

**Ainda não implementado** — registro da decisão pra quando o formato for desenhado.
Curto (Reels/Shorts) continua música-only, sem narração (regra acima). **Longo**
é um formato/pipeline novo — vídeos com narração por voz — que nasce **em
inglês**, via TTS local **KittenTTS** (github.com/KittenML/KittenTTS, ONNX,
CPU-only, ~25-80MB). Requer `espeak-ng` como dependência de **sistema**
(`sudo apt-get install espeak-ng`) — não entra no repo nem no venv sozinho (o
`.so` embutido no pacote pip ignora `ESPEAK_DATA_PATH` na API legada que o
`phonemizer` usa). Vozes escolhidas nos testes: `expr-voice-2-f` e
`expr-voice-4-m` (amostras comparativas em `docs/tts-samples/`).

**Requisito visual — Unit "falando":** em qualquer vídeo com som/narração, o
ator `<Unit>` (`src/lib/components/Unit.tsx`, estados `pensando` · `procurando`
· `achou` · `erro`) precisa parecer estar **falando** enquanto o áudio toca.
A prop já existe: `speaking` sobrepõe uma boca-equalizador de 5 barras a
qualquer `state` (padrão sintético sem áudio; `mouthLevels` [0..1 por frame]
para dirigir pelo áudio real). O que AINDA FALTA é o sync automático: um
`useMouthLevels(audioSrc)` que extraia o envelope RMS da narração TTS por frame
e alimente `mouthLevels` — construir junto com o pipeline do formato longo.

**Timing:** diferente do curto (áudio agnóstico de idioma, sync fixo por
música/SFX), o longo precisa de **narração + timing dinâmico** — gerar o áudio
TTS por frase/trecho, medir a duração real (varia por texto, ao contrário da
trilha), e derivar os frames de cada `<Sequence>` (texto na tela + estado
"falando" do Unit) a partir dessa duração, em vez de segundos fixos no roteiro.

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

**Formatos legados** (anteriores às 3 regras obrigatórias — sem i18n e/ou sem
identidade neon completa): catálogo detalhado movido para o `README.md` de
cada apresentação, para não inflar este arquivo com apresentações que não
seguem mais o padrão atual. Índice:

| Composição | Formato | Tema | Detalhes |
|---|---|---|---|
| `CheckoutCapVideo` | 1080×1350, 34s | Teorema CAP em checkout de e-commerce | [`src/presentations/checkout-cap/README.md`](src/presentations/checkout-cap/README.md) |
| `DbInternalsVideo` | 1080×1350, 30s | ACID (A·C·I·D) explicado | [`src/presentations/db-internals/README.md`](src/presentations/db-internals/README.md) |
| `PgvectorVsMilvusVideo` | 1080×1350, 30s | pgvector vs Milvus, escala 1M→1B vetores | [`src/presentations/pgvector-vs-milvus/README.md`](src/presentations/pgvector-vs-milvus/README.md) |
| `CapDatabaseChoiceVideo` | 1080×1350, 30s | Teorema CAP — escolha de banco | [`src/presentations/cap-database-choice/README.md`](src/presentations/cap-database-choice/README.md) |
| `AlgoritmoGeneticoVideo` | 1080×1350, 30s | Algoritmo genético vs força bruta | [`src/presentations/algoritmo-genetico/README.md`](src/presentations/algoritmo-genetico/README.md) |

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

---

### `CompressionRleHuffmanVideo`

- **Arquivo:** `src/presentations/compression-rle-huffman/`
- **Formato:** 1080×1350, 30s, 30fps (variante `CompressionRleHuffmanVideoReel` 9:16, locale-aware)
- **Tema:** compressão de dados sem perda — **Run-Length Encoding × Huffman Coding**. Enquadramento "intuição visual + por que dá esse resultado": os dois mecanismos rodam **lado a lado, na mesma cena** (RLE colapsa corridas · Huffman monta a árvore de frequências), com o `<BarChart>` resolvendo **por que** cada um chega no seu tamanho.
- **Saídas:** `out/<locale>/compression-rle-huffman.mp4` (4:5) + `out/<locale>/compression-rle-huffman-reel.mp4` (9:16)
- **i18n:** PT/EN/ES (`i18n.ts` `defineStrings`). Termos crus fora do dicionário: `RLE`, `Huffman`, `AAAAA BBB CC`, `5A 3B 2C`, `5A`, símbolos `A`/`B`/`C`; bits via `INTL_LOCALE`. Render: `npm run render:i18n -- CompressionRleHuffmanVideo compression-rle-huffman` e `... CompressionRleHuffmanVideoReel compression-rle-huffman-reel`.
- **Ator único:** a MESMA mensagem **`AAAAA BBB CC`** (`components/MessageBar.tsx`) — nasce como barra vermelha "gorda" (cada char = 1 byte), se divide nas duas colunas da cena de comparação e reaparece medida no `<BarChart>` (**80/48/15 bits** — só os 10 símbolos contam; os 2 espaços são `·` decorativos, fora da conta).
- **Números (validados na Fase 2, consistentes):** Original **80** (10 símbolos × 8 bits) · RLE **48** (3 corridas × 16 bits: contagem+símbolo) · Huffman **15** (payload real: A=0/B=10/C=11, freq 5/3/2 → 5·1+3·2+2·2). Não usar 96/38 (inconsistentes — 96 contava os espaços que o RLE descarta; 38 não era derivável dos códigos).
- **Estrutura (3 cenas):** a comparação é **uma cena única** — decisão do dono: RLE e Huffman processam a mesma mensagem **em paralelo, lado a lado** (não em cenas sequenciais), com o payoff (`<BarChart>`) embutido na mesma tela. Cena de comparação principal em `scenes/Scene2Compare.tsx`.
- **Áudio:** **Path A** — par reusado do `vector-db-performance` (`tension.mp3` "Cipher" + `drop.mp3` "Voxel Revolution", Kevin MacLeod / Incompetech, **CC-BY 4.0 — creditar na legenda**). **Corte seco + drop no frame 120** (hook→comparação, `startFrom=0`, downbeat em 0.03s ≥80% do pico). Riser 100–120; SFX: `network-break` @120, pops dos merges do RLE (~190/230/270), ticks das fusões da árvore (~300/370), pops do count-up do `<BarChart>` (~606/622/638), click no CTA. **Sem whooshes internos** (a comparação é cena única). `AudioTrack` gated por `music`, ligado por padrão (inclusive Reel — regra 10).

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook — `MessageBar` vermelha cheia `AAAAA BBB CC`, cada char = 1 byte (`96 bits`) → "encolher sem perder nada, por dois caminhos" |
| 2 | 120–779 | 4–26s | **(corte seco + drop @120) Comparação lado a lado** — a mensagem se divide em duas colunas em paralelo: **RLE** (ciano) colapsa em `5A 3B 2C` → 48 bits · **Huffman** (roxo) monta a árvore (`<AnimatedGraph>`, `A=0`/`B=10`/`C=11`) → 15 bits; embaixo o `<BarChart>` Original 80 × RLE 48 × Huffman 15 + **causa** por coluna (`AAAAA → 5A` "corrida colapsada"; `A → 0` "mais frequente → menor código") |
| 3 | 780–899 | 26–30s | CTA — `<NeonText>` "RLE ou Huffman?" + fade pro loop |

**Cores do tema:** `full` `#f87171` (barra gorda/dor) · `run` `#38bdf8` (ciano — RLE/corridas) · `tree` `#a78bfa` (roxo — Huffman/árvore) · `win` `#34d399` (verde — payoff) · `accent` `#fbbf24` (âmbar — símbolo/contagem)

---

### `EntendendoBuscaBinariaVideo`

- **Arquivo:** `src/presentations/entendendo-busca-binaria/`
- **Formato:** **1080×1920 (9:16 nativo — Short de YouTube)**, 19s, 30fps
- **Série:** Cap 1 de "Entendendo Algoritmos" (canal YouTube novo, afiliado do
  livro). Plano da temporada: `docs/serie-entendendo-algoritmos.md`. Primeira
  peça da série e primeira a usar o ator `root` (`<Unit>`).
- **Tema:** busca binária + Big O — achar 1 nome em 1 bilhão. Força bruta O(n)
  (conferir 1 por 1) × busca binária O(log n) (cortar a metade a cada passo).
- **Saídas:** `out/<locale>/entendendo-cap01-busca-binaria.mp4` (PT/EN/ES)
- **i18n:** PT/EN/ES (`i18n.ts` `defineStrings`). Termos crus fora do dicionário:
  `O(n)`, `O(log n)`, `n`. Números via `INTL_LOCALE`. O alvo `MAYA` é o mesmo nos
  três (nome próprio). Render: `npm run render:i18n -- EntendendoBuscaBinariaVideo entendendo-cap01-busca-binaria`.
- **Ator único:** **`root`** (`<Unit>`, lib) — o robô-guia da série, que muda de
  `state` por cena: `procurando` (hook, varrendo 1 bi) → `pensando` (cortando a
  metade) → `achou` (verde ✓ no payoff e no CTA). Alvo-herói `MAYA` (âmbar)
  atravessa as cenas.
- **Componente novo:** `components/HalvingBar.tsx` — barra (lista ordenada) cuja
  "janela" de busca pula pra metade com o alvo e encolhe (zoom) a cada corte;
  mostra a FORMA do O(log n) sem escala numérica (anti-engano; a contagem vem nos
  HUDs `passos↑`/`faltam↓`).
- **Áudio:** tom calmo/educativo (sem esquema tensão→drop). Trilha ÚNICA reusada
  da série "banco por dentro" (`storage-page/main.mp3` slowed) + SFX discretos
  (whoosh nos cortes, pop a cada corte da busca, pop no payoff, click no CTA).
  `AudioTrack` gated por `music`, ligado por padrão (regra 10). Como o Short é
  nativo 9:16, **não há variante `Reel`** — a composição já é o Short.

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook invertido — `root` procurando `MAYA` em 1 bilhão; contador linear vermelho subindo sem parar; "conferir de um em um? Leva uma vida." |
| 2 | 120–329 | 4–11s | "Mas a lista está ORDENADA." `HalvingBar` dá zoom no alvo; HUDs `passos↑`/`faltam↓` (1bi→…) |
| 3 | 330–479 | 11–16s | **Payoff** — `ComplexityChart` O(n) (vermelho) × O(log n) (verde) + `1.000.000.000 → 30 passos`; `root` acende verde |
| 4 | 480–569 | 16–19s | CTA — "Busca binária ou força bruta?" + fade pro loop |

**Cores do tema:** `space` `#38bdf8` (ciano — lista/espaço de busca) · `target` `#fbbf24` (âmbar — alvo `MAYA`) · `cut` `#a78bfa` (roxo — o corte/meio) · `slow` `#f87171` (vermelho — força bruta O(n)) · `fast` `#34d399` (verde — busca binária O(log n)/achou)

#### Carrossel-PDF irmão — `EntendendoBuscaBinariaCarousel`

Peça de **LinkedIn** (4:5, dirigida por `slide` 0–6 + `locale`), irmã do Short do
Cap 1. **i18n compartilhado** com o vídeo (bloco `carousel` no mesmo `i18n.ts`, pt/en/es
— sem fork). Ângulo **deslocado para engenharia** (slides técnicos): o vídeo dá a
intuição (1 bi → 30 passos); o carrossel é o "por dentro + gotchas". Mesmo ator
(`root`) e dado (a playlist, agora **ordenada** — gancho com o Cap 2). Slide 6 =
**coração** (os bugs de implementação: `mid=lo+(hi−lo)/2`, precisa estar ordenado,
bordas `<=`). Pergunta/hashtags vão na **legenda**, não no slide.

```bash
npm run render:carousel -- EntendendoBuscaBinariaCarousel carrossel-cap01-busca-binaria 7 pt en es
# saída: out/<locale>/carrossel-cap01-busca-binaria/slide-N.png + .../carrossel-cap01-busca-binaria.pdf
```

| Slide | Conteúdo |
|-------|----------|
| 1 | Hook — achar 1 nome em 1 bilhão; um por um leva uma vida |
| 2 | Tese — a lista está **ORDENADA** → não precisa olhar tudo |
| 3 | Mecanismo — olhe o meio, descarte metade, repita (`lo`/`mid`/`hi`) |
| 4 | Invariante — o alvo mora sempre entre `lo` e `hi` (por isso termina) |
| 5 | A conta — `2³⁰ > 1 bi` → 30 passos = O(log n) |
| 6 | **Coração** — gotchas de implementação (overflow, ordenado, bordas) |
| 7 | Fecho — `1 bilhão → 30 passos`; "busca binária ou índice/hash?" (legenda) |

---

### `EntendendoSelectionSortVideo`

- **Arquivo:** `src/presentations/entendendo-selection-sort/`
- **Formato:** **1080×1920 (9:16 nativo — Short de YouTube)**, 19s, 30fps
- **Série:** Cap 2 de "Entendendo Algoritmos" (`docs/serie-entendendo-algoritmos.md`).
  Segunda peça da série; primeira a usar o **kit de movimento 2.5D** e o herói
  `<MemoryStrip>`.
- **Tema:** ordenação por seleção — varrer o array inteiro pra achar o menor, e
  repetir → `O(n²)`. Recorte "só selection sort" (array×lista fica pro Short bônus).
- **Saída:** `out/entendendo-cap02-selection-sort.mp4`
- **Idioma:** **INGLÊS-only por enquanto** (decisão do dono) — strings em
  `strings.ts` (não usa o kit i18n; migração futura pt/es é mecânica, como o
  `output-vs-input`). Sem variante Reel (o Short já é 9:16 nativo).
- **Ator único:** **`root`** (`<Unit>`, 2D), que muda de estado por cena
  (`pensando` no hook → `procurando` varrendo → `achou` verde no menor/CTA). Herói:
  o **array-playlist** `[320,540,110,700,230]` (`<MemoryStrip>`), o menor é `110`.
- **Movimento:** kit 2.5D (`CameraRig`/`Tilt2p5D`/`LightSweep`) — push-in por cena
  (via `rampFrames`), entrada em perspectiva e glint. Layering: herói no camera rig,
  texto 2D nítido por cima.
- **`root` fala (`<SpeechCard>`):** nas cenas Hook e CTA, `root` "fala" a linha do
  beat num balão ancorado ao lado dele (cauda apontando pra cabeça) em vez de um
  caption solto flutuando na tela — protótipo validado aqui e promovido pro kit
  compartilhado (`src/lib/components/SpeechCard.tsx`), disponível pros próximos
  capítulos da série.
- **Áudio:** trilha ÚNICA reusada da série (`storage-page/main.mp3` slowed) + SFX
  (whoosh nos cortes, pops na varredura, pop forte no menor@270, pop do payoff@432,
  click no CTA). `AudioTrack` gated por `music`, ligado por padrão (regra 10).

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook — `root` encara a playlist bagunçada; "sort by plays — where do you even start?" |
| 2 | 120–359 | 4–12s | Mecânica — `root` varre o array (HUD `comparisons`↑), o menor `110` acende verde; "scan all → take the smallest … then do it again" |
| 3 | 360–494 | 12–16.5s | **Payoff** — `O(n²)`: `5 songs → 10 checks` vs `1,000 → ~500,000` (estouro num beat) |
| 4 | 495–569 | 16.5–19s | CTA — "Simple. But it scales badly. Know a faster sort?" + fade pro loop |

**Cores do tema:** `array` `#38bdf8` (ciano — o array) · `scan` `#fbbf24` (âmbar — varredura/atual) · `done` `#34d399` (verde — menor/ordenado/achou) · `cost` `#f87171` (vermelho — O(n²)) · `accent` `#a78bfa` (roxo)

#### Carrossel-PDF irmão — `EntendendoSelectionSortCarousel`

Peça de **LinkedIn** (4:5, dirigida por prop `slide` 0–6), irmã do Short do Cap 2.
**PT-BR only, sem i18n** (`locale` só existe no schema por compat. com
`render-carousel.sh`, como o `OutputVsInputCarousel` — o Short é em inglês, mas o
LinkedIn é PT-BR; strings do carrossel vivem em `carouselStrings.ts`, separadas do
`strings.ts` em inglês do vídeo, sem fork/mistura de idioma). Mesmo ator (`root`)
e dado (a playlist `[320,540,110,700,230]`, o menor `110`). Usa o **`<SpeechCard>`**
no slide 1 (mesmo retrofit do Short). Ângulo **deslocado para engenharia** — slide 5
= **coração** (os 3 gotchas técnicos: sem atalho pro melhor caso, `n-1` trocas,
instabilidade). Pergunta/hashtags vão na **legenda** (`docs/carrosseis/cap02-selection-sort-linkedin.txt`), não no slide.

```bash
npm run render:carousel -- EntendendoSelectionSortCarousel carrossel-cap02-selection-sort 7 pt
# saída: out/pt/carrossel-cap02-selection-sort/slide-N.png + out/pt/carrossel-cap02-selection-sort.pdf
```

| Slide | Conteúdo |
|-------|----------|
| 1 | Hook — `root` encara a playlist; fala "Por onde você começa?" via `<SpeechCard>` |
| 2 | Tese — o sort mais ingênuo é o melhor professor de `O(n²)` |
| 3 | Mecanismo — varre tudo, acha o menor (`110` acende verde), repete |
| 4 | A conta que dói — `O(n²)`: `5→10` comparações vs `1.000→~500.000` |
| 5 | **Coração** — 3 gotchas técnicos (melhor caso, trocas, estabilidade) |
| 6 | Pergunta de 2 lados — reimplementar na mão vs `sort()` da lib |
| 7 | Fecho — `O(log n)` (Cap 1) × `O(n²)` (Cap 2); gancho pro quicksort/mergesort |

---

### `BTreeIndexVideo`

- **Arquivo:** `src/presentations/btree-index/` (roteiro versionado junto: `ROTEIRO.md`)
- **Formato:** 1080×1350, **20s, 30fps (600 frames)** (variante `BTreeIndexVideoReel` 9:16, locale-aware). **v2 — cortado de 6 cenas/30s p/ 4 cenas/20s** (2026-07-03): o dono achou que a v1 diluía o foco tentando cobrir hook+mecanismo+Big-O+trade-off+CTA; v2 mantém só o mecanismo central. Cortes: hook+reframe fundidos numa cena; `ComplexityChart` fora do payoff; cena de trade-off do `INSERT` removida inteira.
- **Série:** Dia 9 de "Banco por dentro" (Semana 2 — "como o dado é achado"). `funil:topo`. Entrega a promessa que o D5 (WAL) deixou no ar: *"como o banco ACHA esse dado tão rápido."* **Par:** carrossel-PDF irmão D11 reusa os stills destas cenas (`par:carrossel-irmao`).
- **Tema:** como um **B-Tree** acha 1 linha em 1 milhão em **O(log n)** — sem índice é full scan O(n); com índice ordenado a busca desce raiz→interno→folha escolhendo um galho por nível (o espaço de busca despenca), e a folha aponta a linha (`ctid`, gancho com a página de 8 KB da Semana 1: cada salto ≈ 1 I/O).
- **Saídas:** `out/<locale>/btree-index.mp4` (4:5) + `out/<locale>/btree-index-reel.mp4` (9:16)
- **i18n:** PT/EN/ES (`i18n.ts` `defineStrings`, compartilhado com o carrossel D11 — sem fork). Termos crus fora do dicionário: `B-Tree`, `O(n)`, `O(log n)`, `ctid`, `id = 42` (`INSERT` saiu do vocabulário com a cena de trade-off). Único número por Intl: `1.000.000` (`1,000,000` em EN); o `3` é literal de contraste. Render: `npm run render:i18n -- BTreeIndexVideo btree-index` e `... BTreeIndexVideoReel btree-index-reel`.
- **Ator único:** a chave `id = 42` (token âmbar, "sua busca") — parada enquanto o full scan vermelho a ignora e depois pousa na raiz ordenada (cena 1 fundida hook+reframe), desce raiz→interno→folha (protagonista do movimento), acende **verde ✓** na folha e aponta a linha (`ctid`). Aparece nas 4 cenas.
- **Profundidade variada (movimento):** técnica de variedade visual alternando 2D × 2.5D × 3D — **3D** (`src/lib/three`) no hook+reframe e no payoff, **2.5D** (`src/lib/motion`) na descida, **2D puro** no CTA. Layering sempre 3D só pro herói + texto 2D por cima; WebGL roda no headless sem `--browser-executable`. Detalhamento por cena em `ROTEIRO.md`.
- **Áudio:** duas faixas no padrão da série (`AudioTrack.tsx` **placeholder**, gated por `music`, ligado por padrão inclusive no Reel — regra 10). **CORTE SECO + drop no frame 150** (hook/reframe → descida na árvore; virada problema→solução). Riser 130–149; SFX: `network-break` @150, pops a cada salto da descida (~210/268/300), pop forte no leaf-found (~460), click no CTA (~520) — **sem whooshes internos** (v2 não usa `SceneSlide`, todos os cortes são secos). **Handoff pro `sonoplasta`:** produzir/reusar `public/music/btree-index/{tension,drop}.mp3` (reusar/transformar a sonoridade da série) e **RE-medir o downbeat por RMS pro novo corte @150** (ajustar `startFrom` — o `11` no placeholder é da v1 @210). Os arquivos de música ainda não existem — o render final só roda depois desse handoff.

**Mapa de cenas (v2 — 4 cenas / 600 frames):**

| Cena | Frames | Tempo | Profundidade | Conteúdo |
|------|--------|-------|--------------|----------|
| 1 | 0–149 | 0–5s | **3D** | Hook+Reframe (fundidos, crossfade interno sem corte) — full scan O(n) de 1.000.000 (contador vermelho + `FiX`) com `id = 42` parado (herói 3D dark chrome); o contador SOME e vira "mas o índice já está ORDENADO" (`NeonText`) + a **raiz** "10·30·60" revelada (`Tilt2p5D`+`LightSweep`) |
| 2 | 150–389 | 5–13s | **2.5D** | **(corte seco + drop @150)** Descida — `<AnimatedGraph>` da árvore; a cada nível um galho (glow roxo + packets no caminho, irmãos dim); `CameraRig` push-in |
| 3 | 390–509 | 13–17s | **3D** | **Payoff** — achou em 3 saltos (folha verde ✓, `ctid` → `8 KB`); só `NeonText 1.000.000 → 3` (âmbar→verde @~460), **sem `ComplexityChart`** |
| 4 | 510–599 | 17–20s | **2D** | CTA — "Índice por precaução, ou só quando a query dói?" + fio condutor ("quando o B-Tree NÃO basta") + fade pro loop |

**Cores do tema:** `hero` `#fbbf24` (âmbar — id = 42, a chave buscada) · `found` `#34d399` (verde — folha achada / O(log n)) · `scan` `#f87171` (vermelho — full scan O(n)) · `tree` `#38bdf8` (ciano — índice ordenado / raiz) · `path` `#a78bfa` (roxo — galho escolhido na descida) · `row` `#818cf8` (índigo — a linha apontada pelo ctid)

---

> **Gotcha de render (vale p/ TODA apresentação): nada de emoji colorido on-screen.**
> No Chrome headless deste ambiente (WSL2) não há fonte de emoji colorido → emoji
> vira "tofu" (□) no render. Use **`react-icons`** (SVG, sempre renderiza —
> convenção do canal: `react-icons/fi` p/ UI, `/di`/`/si` p/ tecnologias/logos).
> Símbolos Unicode comuns (`→ ↑ ↓ ⇒ ✗ ×`) renderizam normal — esses pode usar.
> O `<HeroToken glyph>` aceita `React.ReactNode` (passe um `<FiX/>`, não um emoji).
