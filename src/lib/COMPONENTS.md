# `src/lib/` — API da biblioteca compartilhada

Primitivos reutilizáveis entre apresentações. Importar sempre de `../../lib`.

## Hooks

| Hook            | Assinatura                                | Retorna                                                                                                                                    |
| --------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `useAnimateIn`  | `(delay?, duration?, distance?, easing?)` | `{ opacity, translateY, style }` — easing default: ease-out cúbico (o seguro do guia)                                                      |
| `useSpringIn`   | `(delay?, config?, durationInFrames?)`    | `number 0→1` com física de mola (duração default 40 frames)                                                                                |
| `useStagger`    | `(count, gap?, startDelay?)`              | `number[]` de delays em frames                                                                                                             |
| `useCountUp`    | `(delay, duration, from, to, easing?)`    | `number` inteiro animado — contadores/HUDs sincronizados com a cena                                                                        |
| `useFadeToLoop` | `(fadeOutAt, duration?)`                  | `number 1→0` — fade pro fundo puro no fim da cena (loop invisível do Reel, diretriz 5). O `<CtaScene>` já embute; use em cena final custom |

## Componentes de cena

| Componente                                             | Quando usar                                                                                                                                                                                                 |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<SceneLayout justify bg font>`                        | Container mínimo sem título — layout 100% custom                                                                                                                                                            |
| `<VideoScene title sub>`                               | Layout com título animado fixo no topo                                                                                                                                                                      |
| `<CaptionText text sub size>`                          | Texto animado (headline/title/body) em qualquer posição                                                                                                                                                     |
| `<AnimatedCard delay accentColor>`                     | Card com spring entrance e radial glow                                                                                                                                                                      |
| `<CodeBadge value color delay>`                        | Chip monospace para valores de dados                                                                                                                                                                        |
| `<DatabaseCapCard db delay>`                           | Card de banco de dados com ícone e classificação CAP                                                                                                                                                        |
| `<SequenceBuilder scenes fps transition>`              | Monta `<Sequence>` automaticamente por duração em segundos; `transition="slide"` aplica o push horizontal entre TODAS as cenas (cena marca `transition: 'cut'` pra virada com drop — corte seco deliberado) |
| `<ReelFrame top bottom bg contentWidth contentHeight>` | Enquadra uma composição 4:5 na área segura de Reels/Stories (9:16) — escala preservando proporção (fit, sem stretch) e centraliza; passe `contentWidth/Height` (= `meta.width/height`) para o fit correto   |
| `<SceneSlide enter exitAt>`                            | Push horizontal entre cenas (entra da direita / sai pela esquerda) — casa com o whoosh (diretriz 7)                                                                                                         |
| `<PayoffReveal oldValue newValue delay>`               | Beat de payoff `~~velho~~ → novo` (valor riscado → virada) num beat só (diretriz 3)                                                                                                                         |
| `<CtaScene question cta>`                              | Cena final padrão: pergunta de dois lados + fade pro fundo pro loop do Reel (diretriz 5)                                                                                                                    |
| `<StampMark mark at color>`                            | Carimbo ✓/✗ com snap-spring sobre o conteúdo (hook invertido, diretriz 1)                                                                                                                                   |
| `<CodeBlock code highlight revealByLine>`              | Bloco de código mono com reveal por linha e highlight de token opcionais                                                                                                                                    |
| `<SpeechCard text color delay tailSide>`               | Balão de fala ancorado ao lado de um ator (ex.: `<Unit>`) com cauda apontando pra ele — a linha do beat sai do personagem em vez de flutuar solta na tela                                                   |
| `<Hud label value color>`                              | Chip de HUD: rótulo pequeno + valor grande com glow — o "contador que conta a história" (diretriz 6). Quem anima é o chamador (`useCountUp` + `toLocaleString`)                                             |
| `<TerminalWindow lines title prompt>`                  | Janela de terminal com digitação caractere a caractere, output em bloco e cursor piscando — o dispositivo da identidade "terminal neon" (série CLI-IA)                                                      |
| `<CodeWalkthrough code steps>`                         | Código com FOCO DIRIGIDO por passos: grupo de linhas acende (barra + tint) e o resto esmaece, com anotação por passo — o padrão Fireship                                                                    |
| `<CallStack frames caption>`                           | Pilha de chamadas animada: push (spring) / pop (sobe e some), caso-base verde e valor de retorno no pop — recursão visível (série Entendendo Algoritmos)                                                    |
| `<VersusSplit left right winner winnerAt>`             | O layout A × B do canal numa tag: dois painéis com título/cor, divisor, e o beat do VENCEDOR (acende + perdedor esmaece) — RLE×Huffman, pgvector×Milvus, input×output                                       |
| `<Pipeline stages itemColor>`                          | Esteira horizontal de estágios com itens de luz fluindo (estilo ByteByteGo em 9:16) — movimento contínuo que segura o olho entre beats                                                                      |
| `<Odometer to delay duration>`                         | Contador com dígitos que ROLAM (hodômetro): unidades rápidas, dezenas lentas, assenta no final — upgrade de todo payoff numérico; `groupSeparator` por locale                                               |
| `<MemoryStrip mode cells swaps pointers>`              | "Prateleira da memória" (array × lista) + extensões de ALGORITMO: `swaps` em arco (a célula VIAJA — FLIP, endereços fixos) e `pointers` nomeados (lo/mid/hi) deslizando por keyframes                       |
| `<TokenStream tokens mode>`                            | Tokens de LLM aparecendo: `sequential` (decode, um por vez — caro) ou `parallel` (prefill, todos juntos — barato); variant text/chip. Promovido do output-vs-input                                          |
| `<ContextWindow capacity segments>`                    | A janela de contexto enchendo: segmentos cached (verde 0,1×) / new (âmbar) + beat de INVALIDAÇÃO (`invalidateFrom`/`invalidateAt` — o cache cai dali em diante)                                             |
| `<TxTimeline lanes>`                                   | Transações paralelas no tempo: faixas T1/T2 com ops posicionadas (`t` 0–1), anomalia pulsando em vermelho + linha tracejada pra causa (`linkTo`) — isolamento/D19                                           |
| `<DpGrid values highlights>`                           | Tabela de programação dinâmica preenchendo célula a célula (row-major) com beats de destaque (dependência âmbar → resposta verde) — Cap 9 mochila                                                           |
| `<Gauge max to zones>`                                 | Medidor radial: zonas verde→âmbar→vermelho com draw-on (@remotion/paths), agulha varrendo de `from` a `to` e valor central pulsando na zona de perigo — a dor de hook analógica                             |
| `<Marker kind at width>` (kit fx)                      | Anotação "de caneta" sobre qualquer alvo: `circle`/`underline`/`strike`/`arrow` com draw-on (`evolvePath`) e jitter de mão (`warpPath`) — o gesto humano na ênfase; usar 1–2 por vídeo                      |

### `<SceneSlide>` / `<PayoffReveal>` / `<CtaScene>` — props

```tsx
// Transição: entra deslizando da direita, sai pela esquerda no frame exitAt
<SceneSlide enter exitAt={172}>…</SceneSlide>
// props: enter? (bool), exitAt? (frame), distance? (px, default 70),
//        axis? ('x'|'y', default 'x'), mode? ('push'|'dissolve'|'zoom', default 'push')
// constantes exportadas: SLIDE_ENTER_FRAMES (10) / SLIDE_EXIT_FRAMES (8)
// SequenceBuilder repassa via slideAxis/slideMode/slideDistance

// Política de transição declarativa — o builder embrulha cada cena no
// <SceneSlide> (entra da direita, sai pela esquerda); a virada marca 'cut'
// e fica em corte seco pro drop musical (diretriz 7). Preferir isto a
// embrulhar cena a cena à mão em apresentações novas.
<SequenceBuilder transition="slide" scenes={[
  { id: 'hook',     durationSec: 4, component: <Scene1 /> },
  { id: 'problema', durationSec: 6, component: <Scene2 /> },
  { id: 'virada',   durationSec: 6, component: <Scene3 />, transition: 'cut' },
  { id: 'cta',      durationSec: 3, component: <Scene4 /> },
]} />

// HUD — rótulo + valor grande com glow; o número anima no chamador
const steps = useCountUp(30, 90, 0, 30);
<Hud label="passos" value={steps.toLocaleString(INTL_LOCALE[locale])}
  color="#34d399" delay={12} />
// props: label?, value, color?, labelColor?, size? (58), labelSize? (34),
//        mono?, neon? (bool|0–1, default true), delay?, labelAfter?, style?

// Terminal — timing AUTO-SEQUENCIAL (cada linha após a anterior); uma linha
// pode fixar typeAt pra casar com um beat/SFX. Linhas `out` chegam prontas.
<TerminalWindow title="~/projeto" lines={[
  { text: 'claude "resuma este repo"' },              // digita char a char
  { text: 'Lendo 42 arquivos…', out: true },          // output em bloco
  { text: '✓ resposta em 3,2s', out: true, color: '#34d399' },
]} />
// props: lines, title?, prompt? ('$'), promptColor?, delay?, typeSpeed? (1.4
//        chars/frame), lineGap? (8), width? (880), minBodyHeight?, fontSize?,
//        neon? (0.35), cursor? (true), accent?, bg?, style?

// Walkthrough — passos de foco (1-indexado, inclusivo); antes do 1º passo
// tudo aceso. `highlight` colore tokens SEMPRE (como no CodeBlock).
<CodeWalkthrough
  code={`def busca(lista, alvo):\n  lo, hi = 0, len(lista) - 1`}
  highlight={[{ token: 'mid', color: '#fbbf24' }]}
  steps={[
    { at: 45, lines: [2, 2], note: 'dois ponteiros' },
    { at: 90, lines: [3, 4], note: 'corta a metade', color: '#a78bfa' },
  ]}
/>
// props: code, steps, delay?, highlight?, dimOpacity? (0.28), accent?,
//        lineNumbers? (true), fontSize? (22), bg?, style?

// CallStack — a ordem do array É a ordem de push (frames[0] na base).
<CallStack caption="call stack" frames={[
  { label: 'fib(4)', pushAt: 10 },
  { label: 'fib(3)', pushAt: 30 },
  { label: 'fib(1)', pushAt: 70, base: true, popAt: 105, returns: '1' },
]} />
// props: frames ({label, pushAt, popAt?, base?, returns?, color?}), width?
//        (460), frameHeight? (78), gap?, caption?, baseColor?, accent?,
//        fontSize?, style?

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
`label?` (**peso/custo** no meio da aresta em chip — Dijkstra, latência, fluxo),
`labelColor?`, `labelOffset?` (-20; sinal = lado), `labelFontSize?` (20),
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

## Kit cinematográfico 3D — `src/lib/three/`

Herói com acabamento "render de produto" via **Three.js** (`@remotion/three` +
`@react-three/fiber` + `drei` + `postprocessing`). Renderiza determinístico no
Chrome headless (WebGL funciona — sem `--browser-executable`). **Opt-in como o
kit neon** e mais pesado que o 2D → usar nos beats de **hook/payoff**, não no
vídeo inteiro.

**Princípio de layering:** o 3D é só o **herói** (a camada de fundo); títulos,
HUDs e legendas continuam **2D Remotion POR CIMA** (`CaptionText`/`NeonText`,
texto nítido, clareza didática). Por frame → sync de áudio/i18n preservado.

```tsx
<AbsoluteFill>
  <CinematicStage env="neon" dolly={1.6}>
    <CinematicCard
      material="darkChrome"
      face="320"
      faceColor={HUES.cyan}
      delay={6}
    />
  </CinematicStage>
  <AbsoluteFill>
    {/* overlay 2D nítido */}
    <NeonText text="memória" />
  </AbsoluteFill>
</AbsoluteFill>
```

| Componente            | O que faz                                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `<CinematicStage>`    | Envelope: canvas + tone mapping ACES + ambiente (reflexo) + sombra de contato + bloom/vinheta/DoF + câmera (dolly · órbita · target)  |
| `<CinematicCard>`     | Herói: material `copper`/`gold`/`darkChrome`/`glass`, **valor na face** (o "dado"), entrada (spring) e SAÍDA (`exitAt`), rotação idle |
| `<StudioEnvironment>` | Presets de iluminação `neon` (canal) · `studio` (neutro/premium) · `warm` (estádio)                                                   |

**`<CinematicStage>` props:** `env` · `bloom` · `vignette` · `dof` (bokeh, 0 off) ·
`dofTarget` (ponto de foco em mundo; default = `target`) · `shadow` · `shadowY` ·
`shadowOpacity` · `cameraZ` · `cameraY` (câmera alta/baixa) · `target` (lookAt) ·
`fov` · `dolly` (unidades extras de afastamento no frame 0) · `dollyFrames` ·
`orbit` (arco em graus ao redor do target; negativo inverte) · `orbitFrames` ·
`ambient` · `keyLight` (`{position, intensity, color}`) · `exposure` · `background`.

> **Enquadramento em 9:16:** o campo HORIZONTAL é estreito (largura visível ≈
> altura×9/16) — pra 2 heróis lado a lado, afaste a câmera (`cameraZ` 8–10) ou
> aproxime os `position` do eixo X central.

**`<CinematicCard>` props:** `material` · `size` · `radius` · `spin` (rotação idle) ·
`spinAxis` (`'x'|'y'|'z'`) · `spinPeriod` (frames) · `tilt` (inclinação fixa em X) ·
`delay` (entrada) · `exitAt`/`exitFrames` (saída — encolhe e some) · `position` ·
`face` (valor exibido) · `faceColor` · `backdrop` (barras neon que o `glass`
refrata; liga sozinho p/ material `glass`) · `backdropColors`.

Previews: `CinematicShowcase` (layering herói+overlay) e **`Cinematic3DDemo`**
(comparação lado a lado dos recursos de câmera: 1·dolly baseline · 2·órbita+target ·
3·DoF em 2 planos · 4·entrada→saída), ambos no `Root.tsx`.

## Kit de áudio — `src/lib/audio/`

O padrão duas-faixas (diretrizes 8–10) e o mapa de SFX, componentizados — o
sonoplasta continua dono do downbeat (medir por RMS!) e da mixagem fina; isto
elimina as ~60 linhas de boilerplate de cada `AudioTrack`.

```tsx
<MusicBed
  tension={staticFile('music/apr/tension.mp3')} tensionStartFrom={240}
  drop={staticFile('music/apr/drop.mp3')} dropStartFrom={414} // downbeat RMS
  dropAt={360}                       // frame da virada visual (corte seco)
  riser={staticFile('sfx/riser.mp3')} // sobe nos 20 frames pré-drop
/>
// dip automático da tensão sob o riser (dipFrames=20 → dipTo=0.12);
// sem `drop` = modo faixa-única calma (fade in/out). fadeOutAt default =
// 12 frames antes do fim (loop invisível).

<SfxTrack cues={[
  { at: 50,  src: staticFile('sfx/whoosh.mp3'), volume: 0.4 },
  { at: 120, src: staticFile('sfx/card-pop.mp3'), volume: 0.55 },
]} />
```

`<SparkBurst at color radius>` (kit fx) — fagulhas neon radiais + anel de
choque em ~16 frames no beat de conquista (lock, ✓, payoff); determinístico,
posicione num wrapper `position:relative` sobre o herói.

Demo com áudio: composição `ComponentesLote2Demo` (o `MusicBed`/`SfxTrack`
tocam a própria demo — drop @360 na cena do Odometer).

## Kit de movimento — `src/lib/motion/`

Camada de **movimento "de vídeo-propaganda" em puro 2D** (sem 3D). Opt-in,
compõe com qualquer cena. Determinístico por frame.

```tsx
<ParallaxScene zoom={0.16}>
  <ParallaxLayer depth={0.3} blur={7}>
    <SceneBackground variant="grid" />           {/* fundo: longe + DoF */}
  </ParallaxLayer>
  <ParallaxLayer depth={1}>
    <Tilt2p5D delay={4}>
      <MemoryStrip … />                           {/* herói: entra em 2.5D */}
    </Tilt2p5D>
    <LightSweep delay={34} duration={44} />       {/* glint varrendo */}
  </ParallaxLayer>
</ParallaxScene>
```

| Componente        | O que faz                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `<ParallaxScene>` | A câmera compartilhada (push-in + deriva) via context: `zoom` · `driftX/Y` · `freqX/Y` (períodos da deriva)             |
| `<ParallaxLayer>` | Camada por profundidade: `depth` (0 fundo parado … 1 frente cheia) · `blur` (DoF) · `opacity` · `phase` (dessincroniza) |
| `<CameraRig>`     | Câmera virtual avulsa (push-in + deriva) p/ 1 camada — equivale a um `ParallaxLayer depth=1`; `freqX/Y`/`phase` opt-in  |
| `<CameraShake>`   | Tremor de impacto: `at` (frame ou array) · `amplitude` · `decayFrames` · `rotate` · `seed` — pro beat do 503/✗/partição |
| `<Tilt2p5D>`      | Entrada com rotação em perspectiva que assenta reto: `delay` · `fromDeg` · `axis`                                       |
| `<LightSweep>`    | Faixa de brilho que varre a área: `delay` · `duration` · `angle` · `color` · `loop`                                     |

Helpers: `cameraDrift(frame, opts)` — a deriva senoidal compartilhada (era
duplicada em CameraRig/ParallaxLayer); `PARALLAX_DEPTHS` — profundidades
canônicas `{ far: 0.25, mid: 0.6, near: 1 }` pra receita de 3 camadas sem
engenharia por cena.

> **Parallax = `<ParallaxScene>` + `<ParallaxLayer depth>`** (declarativo, uma
> câmera / N camadas) em vez de aninhar `<CameraRig>` na mão. Preview: composição
> `MotionDemo`; render de referência `out/motion-demo.mp4`.

> **Receita de retrofit (o salto "slide → vídeo"):** herói/conteúdo central num
> `<CameraRig zoom={0.10–0.14} rampFrames={duração da cena}>`, texto que precisa
> ficar nítido FORA do rig (overlay 2D), `<CameraShake at>` só no beat de
> impacto. Referência: `entendendo-selection-sort` (todas as cenas).

## Utils

| Export                  | O que faz                                                         |
| ----------------------- | ----------------------------------------------------------------- |
| `buildTimeline(scenes)` | Converte `durationSec` em `{ from, durationInFrames }`            |
| `totalFrames(timeline)` | Soma total de frames (para `durationInFrames` da `<Composition>`) |
| `databases`             | Dados dos bancos (id, label, abbr, cor, classificação CAP)        |
