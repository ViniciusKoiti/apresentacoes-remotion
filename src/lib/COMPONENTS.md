# `src/lib/` — API da biblioteca compartilhada

Primitivos reutilizáveis entre apresentações. Importar sempre de `../../lib`.

## Hooks

| Hook           | Assinatura                       | Retorna                                                             |
| -------------- | -------------------------------- | ------------------------------------------------------------------- |
| `useAnimateIn` | `(delay?, duration?, distance?)` | `{ opacity, translateY, style }`                                    |
| `useSpringIn`  | `(delay?, config?)`              | `number 0→1` com física de mola                                     |
| `useStagger`   | `(count, gap?, startDelay?)`     | `number[]` de delays em frames                                      |
| `useCountUp`   | `(delay, duration, from, to)`    | `number` inteiro animado — contadores/HUDs sincronizados com a cena |

## Componentes de cena

| Componente                                             | Quando usar                                                                                                                                                                                               |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<SceneLayout justify bg font>`                        | Container mínimo sem título — layout 100% custom                                                                                                                                                          |
| `<VideoScene title sub>`                               | Layout com título animado fixo no topo                                                                                                                                                                    |
| `<CaptionText text sub size>`                          | Texto animado (headline/title/body) em qualquer posição                                                                                                                                                   |
| `<AnimatedCard delay accentColor>`                     | Card com spring entrance e radial glow                                                                                                                                                                    |
| `<CodeBadge value color delay>`                        | Chip monospace para valores de dados                                                                                                                                                                      |
| `<DatabaseCapCard db delay>`                           | Card de banco de dados com ícone e classificação CAP                                                                                                                                                      |
| `<SequenceBuilder scenes fps>`                         | Monta `<Sequence>` automaticamente por duração em segundos                                                                                                                                                |
| `<ReelFrame top bottom bg contentWidth contentHeight>` | Enquadra uma composição 4:5 na área segura de Reels/Stories (9:16) — escala preservando proporção (fit, sem stretch) e centraliza; passe `contentWidth/Height` (= `meta.width/height`) para o fit correto |
| `<SceneSlide enter exitAt>`                            | Push horizontal entre cenas (entra da direita / sai pela esquerda) — casa com o whoosh (diretriz 7)                                                                                                       |
| `<PayoffReveal oldValue newValue delay>`               | Beat de payoff `~~velho~~ → novo` (valor riscado → virada) num beat só (diretriz 3)                                                                                                                       |
| `<CtaScene question cta>`                              | Cena final padrão: pergunta de dois lados + fade pro fundo pro loop do Reel (diretriz 5)                                                                                                                  |
| `<StampMark mark at color>`                            | Carimbo ✓/✗ com snap-spring sobre o conteúdo (hook invertido, diretriz 1)                                                                                                                                 |
| `<CodeBlock code highlight revealByLine>`              | Bloco de código mono com reveal por linha e highlight de token opcionais                                                                                                                                  |

### `<SceneSlide>` / `<PayoffReveal>` / `<CtaScene>` — props

```tsx
// Transição: entra deslizando da direita, sai pela esquerda no frame exitAt
<SceneSlide enter exitAt={172}>…</SceneSlide>
// props: enter? (bool), exitAt? (frame), distance? (px, default 70)

// Payoff concentrado — reusa <CodeBadge>; para contar, anime newValue com useCountUp
<PayoffReveal
  oldValue="1.000.000" newValue="20" delay={PATH_START}
  oldColor="#f87171" newColor="#34d399" strikeColor="#f87171"
  arrow="→" fontSize={24} arrowSize={30} gap={20}
/>

// CTA final — reusa <SceneLayout> + <CaptionText>; fade pro fundo no fim
<CtaScene
  question="Postgres ou banco dedicado?" cta="Comenta aí 👇"
  ctaColor="#fbbf24" size="title" fitWidth={920}
  fadeOutAt={46} fadeDuration={12} bg="#111318"
/>

// Carimbo ✗/✓ sobre o conteúdo (envolve o que é carimbado)
<StampMark mark="✗" at={10} color="#f87171" size={130} rotate={-12} shake>
  <CodeBadge value='LIKE "%tênis%"' color="#f87171" fontSize={30} />
</StampMark>

// Bloco de código — highlight de tokens + reveal linha a linha opcionais
<CodeBlock
  code={`SELECT *\nFROM produtos\nORDER BY embedding <=> $1`}
  highlight={[{ token: '<=>', color: '#38bdf8' }]}
  revealByLine lineStagger={4} delay={8} fontSize={20}
/>
```

## Tema compartilhado — `palette` / `FONT` / `MONO`

Os `theme.ts` de cada apresentação repetem os mesmos hex. Importe os tokens
base da lib e dê nomes **semânticos** por apresentação via alias (o vídeo mantém
o vocabulário próprio sem duplicar cor):

```ts
import { palette, FONT, MONO } from '../../lib';

export const theme = {
  colors: {
    ...palette, // bg, card, text, success, danger, nodeBg, line + rampa
    pg: palette.cyan, // alias semântico
    milvus: palette.purple,
    warn: palette.amber,
  },
  font: FONT,
  mono: MONO,
};
```

Rampa de acento (`HUES` / espalhada em `palette`): `cyan` `#38bdf8` · `purple`
`#a78bfa` · `amber` `#fbbf24` · `green` `#34d399` · `red` `#f87171` · `indigo`
`#818cf8`.

## Kit de grafos — `src/lib/graph/`

Grafos animados declarativos para diagramas de rede, replicação e partição.
Tudo em SVG, com entrada em spring, glow, pulso idle, pacotes fluindo nas
arestas e quebra de partição ("//" vermelho + fade).

### `<AnimatedGraph>` — uso típico

```tsx
import { AnimatedGraph } from '../../lib';

<AnimatedGraph
  width={860}
  height={460}
  nodes={[
    {
      id: 'a',
      x: 430,
      y: 60,
      label: 'Nó A',
      accent: '#34d399',
      chip: { text: 'status = "PAGO"', delay: 30 },
    },
    { id: 'b', x: 80, y: 400, label: 'Nó B' },
    { id: 'c', x: 780, y: 400, label: 'Nó C', shakeAt: 40 },
  ]}
  edges={[
    { from: 'a', to: 'b', curve: 14, packets: true }, // dados fluindo
    { from: 'a', to: 'c', breakAt: 40, breakLabel: 'Partição' }, // quebra
    { from: 'b', to: 'c', dashed: true },
  ]}
/>;
```

- Nós entram com stagger automático (`nodeStagger`, default 6 frames).
- Arestas fazem draw-on com easing a partir de `edgeDelay` (default `delay + 10`).
- `children` é renderizado dentro do `<svg>`, por cima — use para badges e legendas.
- Todos os delays são em frames, relativos à cena (`<Sequence>`) atual.

### Campos principais

**`GraphNodeDef`** — `id`, `x`, `y`, `r?` (44), `label?`, `sublabel?`,
`labelColor?`, `labelFont?: 'sans' | 'mono'`, `accent?` (borda colorida + glow),
`pulse?` (true), `delay?`, `shakeAt?` (tremor na partição),
`chip?: GraphChipDef`, `chipOffset?`.

**`GraphEdgeDef`** — `from`, `to` (ids), `color?`, `strokeWidth?`, `dashed?`,
`curve?` (px de curvatura; sinal controla o lado), `delay?`, `drawDuration?` (28),
`packets?: boolean | { color?, count?, durationInFrames?, r?, delay? }`,
`breakAt?` (frame da quebra), `breakMark?` (true), `breakLabel?`, `breakColor?`.

**`GraphChipDef`** — `text`, `color?` (success), `textColor?`, `delay?`,
`width?` (auto pelo texto), `fontSize?` (17), `mono?` (false).

### Primitivos avulsos

Para diagramas custom (árvores, anéis, pipelines) que não cabem no modelo
nós+arestas, use os blocos diretamente dentro de um `<svg>`:

| Export                                                                 | O que é                                                           |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `<GraphNode x y label …>`                                              | Nó circular com spring, glow e pulso                              |
| `<GraphEdge from={{x,y}} to={{x,y}} …>`                                | Aresta com draw-on, pacotes e quebra                              |
| `<DataChip text …>`                                                    | Badge de dados centrado em (0,0) — posicionar com `<g transform>` |
| `shakeOffset(frame, shakeAt)`                                          | Deslocamento de tremor para sincronizar elementos custom          |
| `ringLayout(count, {cx, cy, r, startAngle?})`                          | Posições em círculo/polígono                                      |
| `columnsLayout({leftCount, rightCount, leftX, rightX, topY, bottomY})` | Duas colunas verticais                                            |
| `graphColors`, `GRAPH_FONT`, `GRAPH_MONO`                              | Paleta e fontes default do kit                                    |

A paleta default espelha o tema dark das apresentações; sobrescreva
parcialmente com a prop `colors` quando o tema divergir.

### Exemplos no repositório

- `cap-database-choice/components/DistributedNodes.tsx` — triângulo com pacotes e chips
- `cap-database-choice/components/NetworkPartition.tsx` — quebra de aresta + acento dinâmico por frame
- `checkout-cap/components/DivergentNodes.tsx` — colunas CP/AP, `sublabel`, `children` com badges

## Kit de complexidade — `src/lib/complexity/`

Gráfico animado de comparação Big-O para cenas que precisam mostrar
crescimento relativo de algoritmos (O(1), O(log n), O(n), O(n log n), O(n²), O(2^n)).

### `<ComplexityChart>` — uso típico

```tsx
import { ComplexityChart } from '../../lib';

<ComplexityChart
  width={860}
  height={480}
  axisDelay={0}
  curves={[
    { fn: 'O(log n)', color: '#38bdf8', delay: 20 },
    { fn: 'O(n)', color: '#fbbf24', delay: 40 },
    { fn: 'O(n log n)', color: '#f97316', delay: 60 },
    { fn: 'O(n²)', color: '#f87171', delay: 80 },
  ]}
/>;
```

- Curvas desenhadas left-to-right com `pathLength + strokeDashoffset`.
- Labels com spring de entrada e **resolução automática de colisão** no eixo Y.
- Curvas que excedem o topo do gráfico são cortadas por `clipPath` SVG —
  visualmente o ponto da comparação (O(n²) "explode" para fora do gráfico).
- `yRef` controla qual curva preenche o topo: padrão automático é `O(n log n)`
  se presente, senão `O(n)`, senão a mais lenta da lista.

### Props principais

| Prop               | Default               | O que faz                                                 |
| ------------------ | --------------------- | --------------------------------------------------------- |
| `curves`           | —                     | Lista de curvas a desenhar (obrigatório)                  |
| `width / height`   | 860 / 480             | Dimensões do SVG                                          |
| `nMax`             | 10                    | Valor de n no extremo direito — controla zoom horizontal  |
| `yRef`             | auto                  | Complexidade que preenche o topo do eixo Y                |
| `axisDelay`        | 0                     | Frame em que os eixos começam a aparecer                  |
| `axisDrawDuration` | 18                    | Duração do draw-on dos eixos                              |
| `strokeWidth`      | 3                     | Espessura das linhas                                      |
| `labelSize`        | 22                    | Tamanho da fonte dos rótulos                              |
| `xLabel / yLabel`  | `'n'` / `'operações'` | Rótulos dos eixos                                         |
| `id`               | `'cmp-chart'`         | Base do clipPath SVG (único por cena se houver múltiplos) |

### Complexidades suportadas

`'O(1)'` · `'O(log n)'` · `'O(n)'` · `'O(n log n)'` · `'O(n²)'` · `'O(2^n)'`

## Kit de gráficos de barras — `src/lib/charts/`

`<BarChart>` — comparação animada de valores discretos (latência, throughput,
recall, fitness por indivíduo). Cada barra cresce do zero com spring escalonado
e o valor "conta" até o número final.

```tsx
import { BarChart } from '../../lib';

<BarChart
  width={720}
  height={420}
  unit="ms"
  bars={[
    { label: 'pgvector', value: 42, color: '#38bdf8' },
    { label: 'Milvus', value: 8, color: '#a78bfa' },
  ]}
/>;
```

| Prop              | Default      | O que faz                                     |
| ----------------- | ------------ | --------------------------------------------- |
| `bars`            | —            | `{ label, value, color }[]` (obrigatório)     |
| `orientation`     | `'vertical'` | `'horizontal'` para rankings / rótulos longos |
| `unit`            | `''`         | Sufixo nos valores (`'ms'`, `'%'`, `'req/s'`) |
| `decimals`        | 0            | Casas decimais do valor                       |
| `max`             | auto         | Teto da escala (default = maior × 1.15)       |
| `delay / stagger` | 0 / 8        | Frame inicial e espaçamento entre barras      |
| `growDuration`    | 26           | Duração do crescimento de cada barra          |
| `showValues`      | true         | Mostra o valor (count-up) na ponta da barra   |

## Kit genético — `src/lib/genetic/`

Visualização declarativa de algoritmos genéticos. O átomo é o **cromossomo**
(uma fita de genes); a população compõe vários cromossomos.

### `<Chromosome>` — átomo (fita de genes)

```tsx
import { Chromosome } from '../../lib';

<Chromosome
  label="#1"
  genes={['#38bdf8', '#f87171', '#fbbf24', '#34d399']}
  fitness={0.87}
  accent="#34d399" // glow de elite/selecionado
  delay={10}
/>;
```

- `genes`: `'#hex'` (só cor) ou `{ color, label }` (ex: bit `'1'`, alelo `'A'`).
- Cada gene "pop" com spring escalonado (`geneStagger`).
- `fitness` (0→1) desenha uma barra fina sob a fita; `accent` envolve com glow.
- `dim` esmaece a fita inteira (indivíduo eliminado).

### `<Population>` — macro (lista/grade de cromossomos)

```tsx
import { Population } from '../../lib';

<Population
  columns={2}
  sortByFitness
  highlightTop={2}          // glow de elite nos 2 melhores
  individuals={[
    { genes: [...], fitness: 0.91, label: '#1' },
    { genes: [...], fitness: 0.64, label: '#2' },
    // ...
  ]}
/>
```

- Entrada com stagger (`rowStagger`), `columns` para grade.
- `sortByFitness` ordena decrescente; `highlightTop` dá glow de elite ao top-N
  e `dimOthers` esmaece o resto.
- **Geração-a-geração:** renderize uma `<Population>` por geração em
  `<Sequence>`s consecutivas, cada uma com `individuals` já recombinados.

> Sinergia: `<BarChart>` serve de gráfico de convergência (fitness médio por
> geração) ao lado da `<Population>`.

## Kit i18n — `src/lib/i18n/`

Infra para gerar a mesma apresentação em vários idiomas **sem duplicar cenas nem
mexer no timing**. O idioma é um `inputProp` (`locale`); as strings vivem num
dicionário por apresentação; o `<FitText>` garante que traduções mais longas
caibam no mesmo espaço (o timing é travado na trilha — texto não pode esticar a cena).

| Export                                 | O que faz                                                                       |
| -------------------------------------- | ------------------------------------------------------------------------------- |
| `LOCALES` / `Locale`                   | Idiomas suportados (`'pt' \| 'en' \| 'es'`) e o tipo                            |
| `DEFAULT_LOCALE`                       | Idioma canônico (`'pt'`) — fonte do roteiro e fallback                          |
| `localeSchema`                         | Schema Zod `{ locale }` para `<Composition schema>` (dropdown no Studio)        |
| `LOCALE_LABEL`                         | Nome legível de cada idioma (logs, nomes de arquivo)                            |
| `defineStrings(dicts)`                 | Liga os dicionários ao contexto → devolve `{ dictionaries, useStrings }` tipado |
| `<LocaleProvider locale dictionaries>` | Embrulha as cenas; resolve o dicionário do idioma (fallback p/ PT)              |
| `useLocale()`                          | Idioma ativo (escolher fonte, formatar números, ramificar layout)               |
| `<FitText maxWidth fontSize maxLines>` | Texto que encolhe p/ caber numa largura fixa — nunca cresce além de `fontSize`  |

**Fluxo numa apresentação (3 passos):**

```typescript
// 1. i18n.ts — dicionários + hook tipado
import { defineStrings } from '../../lib';
export const { dictionaries, useStrings } = defineStrings({
  pt: { hook: 'tudo ou nada' },
  en: { hook: 'all or nothing' },
  es: { hook: 'todo o nada' },
} as const);

// 2. Composition.tsx — locale via schema/defaultProps + provider
import { localeSchema, LocaleProvider, DEFAULT_LOCALE } from '../../lib';
import { dictionaries } from './i18n';
// na <Composition>: schema={localeSchema} defaultProps={{ locale: DEFAULT_LOCALE }}
export const MeuVideo: React.FC<{ locale: Locale }> = ({ locale }) => (
  <AbsoluteFill>
    <LocaleProvider locale={locale} dictionaries={dictionaries}>
      <SequenceBuilder scenes={SCENES} fps={30} />
    </LocaleProvider>
  </AbsoluteFill>
);

// 3. cena — string traduzida + auto-fit
import { FitText } from '../../lib';
import { useStrings } from '../i18n';
const t = useStrings();
<FitText maxWidth={920} fontSize={52} maxLines={2}>{t.hook}</FitText>
```

Render por idioma (ID/saída posicionais — `--composition=` cai no seletor interativo):
`npx remotion render src/index.ts MeuVideo out/en/meu-video.mp4 --props='{"locale":"en"}' --browser-executable=/usr/bin/chromium-browser`
ou, para todos de uma vez: `npm run render:i18n -- MeuVideo meu-video`

## Kit nearest — `src/lib/nearest/`

Busca por vizinho mais próximo (k-NN) num espaço 2D — o visual definitivo de
vector search. Pontos em coordenadas normalizadas (proximidade = similaridade),
a query brilha no centro e um anel de sonar expande até capturar os k vizinhos,
que dão pop pra verde com a linha de distância desenhada.

```tsx
import { NeighborSearch } from '../../lib';

<NeighborSearch
  query={{ x: 0.47, y: 0.5, label: '"tênis de corrida"' }}
  points={[{ x: 0.56, y: 0.41, label: '"sapato esportivo"' }, { x: 0.1, y: 0.9 }, …]}
  k={3} width={980} height={900}
  pointsDelay={6} scanStart={36} scanDuration={54}
/>
```

Preview: composição `NeighborSearchDemo` (registrada no `Root.tsx`).

## Kit fx — `src/lib/fx/`

Polimento visual genérico, aplicável a qualquer cena. Pense em camadas:
**fundo** (`SceneBackground`) → conteúdo → **acabamento** (`FilmGrain`).

| Componente                  | O que faz                                                                                                                                                          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `<SceneBackground variant>` | Atmosfera atrás da cena: `dots` (grid c/ parallax), `grid` (linhas finas tipo terminal + scanline), `particles` (flutuando), `aurora` (blobs desfocados) + vinheta |
| `<GlitchText text>`         | Texto com glitch (RGB-split + fatias) em bursts periódicos                                                                                                         |
| `<FilmGrain>`               | Grão de filme animado + vinheta — última camada da composição                                                                                                      |

```tsx
import { SceneBackground, GlitchText, FilmGrain } from '../../lib';

<AbsoluteFill>
  <SceneBackground variant="aurora" />            {/* atrás de tudo */}
  <SceneLayout bg="transparent">…</SceneLayout>   {/* conteúdo, fundo transparente */}
  <FilmGrain />                                    {/* por cima de tudo */}
</AbsoluteFill>

<GlitchText text="VECTOR SEARCH" fontSize={92} intensity={6} burstEvery={60} />
```

Preview: composição `FxShowcase` (registrada no `Root.tsx`).

## Kit neon — `src/lib/fx/` (look "terminal high-tech")

Aproxima as cenas do destino visual: fundo escuro com grade, **glow neon** em
texto/borda/SVG, **destaque luminoso que troca de cor na ênfase**, **logos como
protagonistas** em cards flutuantes e **foco dirigido** (esmaece tudo menos o
bloco explicado + contorno brilhante). Tudo é **opt-in** — props novas com
default desligado; nenhuma apresentação existente muda de aparência sem pedir.

### Helpers de glow — `neon.ts` (puros, reusáveis)

| Export                                  | O que faz                                                 |
| --------------------------------------- | --------------------------------------------------------- |
| `neonText(color, i?)`                   | Estilo de texto com glow em 3 camadas (núcleo→médio→halo) |
| `neonBox(color, i?)`                    | Borda + box-shadow externo/interno (cards, painéis)       |
| `neonStroke(color, i?)`                 | String `drop-shadow` p/ SVG (arestas, nós, ícones)        |
| `floatIdle(frame, seed?, amp?, speed?)` | Deslocamento Y senoidal p/ card "vivo"                    |
| `neonIntensity(boolean\|number)`        | Normaliza prop `neon` em intensidade numérica             |

`i` escala a intensidade (1 = padrão; 0 = sem glow). Cores neon saturadas em
`NEON` (paleta) e rosa-choque em `HUES.pink` / `palette.pink` (`#ff2e88`).

### Componentes

| Componente                                 | Quando usar                                                                                                             |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `<NeonText text emphasisAt emphasisColor>` | Destaque grande/grosso/brilhante (número ou frase protagonista) que acende e **muda de cor na ênfase** com pulso de luz |
| `<BrandCard logo name color>`              | Logo como protagonista (use `react-icons/si`: `SiNetflix`…) em card neon flutuante                                      |
| `<FocusGroup>` + `<Focusable id>`          | Foco dirigido: `active` (estático) ou `schedule` (temporizado) — fora de foco esmaece, em foco ganha glow outline       |

Props embutidas no kit existente (opt-in): `<CaptionText neon>`,
`<AnimatedCard neon float floatSeed>`, aresta de grafo `{ glow: true }`.

```tsx
import {
  NeonText, BrandCard, FocusGroup, Focusable, SceneBackground, HUES,
} from '../../lib';
import { SiNetflix, SiPostgresql } from 'react-icons/si';

<SceneBackground variant="grid" accents={[HUES.cyan]} />

<NeonText text="230.000.000" fontSize={104}
  color={HUES.cyan} emphasisColor={HUES.pink} emphasisAt={36} />

// foco caminha entre os cards (frames da cena)
<FocusGroup accent={HUES.cyan} schedule={[
  { id: 'netflix', from: 24, to: 60 },
  { id: 'pg',      from: 60, to: 96 },
]}>
  <Focusable id="netflix">
    <BrandCard logo={<SiNetflix />} name="Netflix" color={HUES.red} floatSeed={0} />
  </Focusable>
  <Focusable id="pg">
    <BrandCard logo={<SiPostgresql />} name="Postgres" color={HUES.cyan} floatSeed={1} />
  </Focusable>
</FocusGroup>

// grafo já existente, agora com arestas em glow neon
<AnimatedGraph nodes={…} edges={[{ from: 'a', to: 'b', glow: true, packets: true }]} />
```

Preview: composição `NeonShowcase` (registrada no `Root.tsx`).

## Utils

| Export                  | O que faz                                                         |
| ----------------------- | ----------------------------------------------------------------- |
| `buildTimeline(scenes)` | Converte `durationSec` em `{ from, durationInFrames }`            |
| `totalFrames(timeline)` | Soma total de frames (para `durationInFrames` da `<Composition>`) |
| `databases`             | Dados dos bancos (id, label, abbr, cor, classificação CAP)        |
