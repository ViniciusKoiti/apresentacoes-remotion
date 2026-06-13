# Apresentações — Remotion + React + TypeScript

Monorepo de vídeos técnicos curtos (LinkedIn / Instagram) gerados com
[Remotion](https://remotion.dev). Cada apresentação é uma composição React
animada frame a frame, montada a partir de uma biblioteca compartilhada de
hooks, componentes e kits de visualização.

## Requisitos

- Node.js >= 18
- npm >= 9
- Chromium/Chrome para renderizar (ver nota de ambiente abaixo)

## Instalação

```bash
npm install
```

## Comandos

```bash
npm run studio   # Preview interativo no browser (Remotion Studio)
npm run render   # Render da composição padrão

# Render de uma composição específica
npm run render -- --composition=CapDatabaseChoiceVideo --output=out/cap-database-choice.mp4

# Variante Reels/Stories (9:16) — sufixo "Reel" no id
npm run render -- --composition=VectorDbPerformanceVideoReel --output=out/vector-db-performance-reel.mp4

# Verificar tipos (sem emitir)
npx tsc --noEmit
```

> **Ambiente (WSL2):** os scripts já embutem `--browser-executable=/usr/bin/chromium-browser`.
> O Chrome Headless Shell baixado pelo Remotion não funciona neste ambiente (falta `libnspr4.so`).

## Apresentações

Todas em 1080×1350 (4:5), 30fps, com variante `…Reel` (1080×1920) registrada no `Root.tsx`.

| Composição | Tema | Duração |
|-----------|------|---------|
| `CapDatabaseChoiceVideo` | Teorema CAP — escolha de banco como decisão arquitetural | 30s |
| `CheckoutCapVideo` | CAP aplicado a um checkout de e-commerce sob partição | 34s |
| `DbInternalsVideo` | Propriedades ACID, uma a uma | 30s |
| `VectorDbPerformanceVideo` | Força bruta O(N) vs índice HNSW O(log N) | 27s |
| `PgvectorVsMilvusVideo` | Extensão embutida vs banco vetorial dedicado | 30s |
| `AlgoritmoGeneticoVideo` | Algoritmo genético — evoluir soluções vs força bruta | 30s |

O mapa de cenas, cores de tema e detalhes de áudio de cada vídeo estão em
[`CLAUDE.md`](CLAUDE.md).

## Estrutura

```
src/
  index.ts                  ← registerRoot (entrypoint do Remotion)
  Root.tsx                  ← registra todas as <Composition> (+ variantes Reel)
  lib/                      ← primitivos reutilizáveis (ver COMPONENTS.md)
  presentations/<nome>/     ← uma pasta por vídeo (Composition + scenes + theme)
public/
  sfx/                      ← SFX genéricos reutilizáveis
  music/<nome>/             ← trilhas por apresentação
out/                        ← MP4s e stills renderizados (não versionado)
docs/                       ← documentação e plano de conteúdo
```

## Biblioteca compartilhada — `src/lib/`

Importar sempre de `../../lib` antes de reimplementar animações. API completa em
[`src/lib/COMPONENTS.md`](src/lib/COMPONENTS.md).

### Hooks

| Hook | Retorna |
|------|---------|
| `useAnimateIn(delay?, duration?, distance?)` | `{ opacity, translateY, style }` (fade-in + slide-up) |
| `useSpringIn(delay?, config?)` | `number 0→1` com física de mola |
| `useStagger(count, gap?, startDelay?)` | `number[]` de delays escalonados |
| `useCountUp(delay, duration, from, to)` | `number` inteiro animado (HUDs/contadores) |

### Componentes de cena

| Componente | Quando usar |
|-----------|-------------|
| `<SceneLayout>` | Container mínimo, layout 100% custom |
| `<VideoScene title sub>` | Layout com título animado no topo |
| `<CaptionText text sub size>` | Texto animado (headline/title/body) |
| `<AnimatedCard delay accentColor>` | Card com spring + radial glow |
| `<CodeBadge value color>` | Chip monospace para valores |
| `<DatabaseCapCard db>` | Card de banco com ícone + classificação CAP |
| `<SequenceBuilder scenes fps>` | Monta `<Sequence>` por duração em segundos |
| `<ReelFrame>` | Enquadra uma composição 4:5 na área segura de Reels 9:16 |

### Kits de visualização

- **`graph/`** — grafos animados declarativos (`<AnimatedGraph nodes edges>`):
  rede, replicação, partição, pacotes fluindo.
- **`complexity/`** — `<ComplexityChart curves>`: comparação Big-O com draw-on,
  labels anti-colisão e clipPath.
- **`charts/`** — `<BarChart bars>`: barras animadas com count-up (vertical/horizontal).
- **`genetic/`** — `<Chromosome genes>` (fita de genes) + `<Population individuals>`
  (grade com stagger, ordenação e destaque de elite).

### Utils

```ts
const timeline = buildTimeline([
  { id: 'intro',  durationSec: 4 },
  { id: 'middle', durationSec: 6 },
]);
// timeline[0] → { from: 0,   durationInFrames: 120 }
// timeline[1] → { from: 120, durationInFrames: 180 }
const total = totalFrames(timeline); // frames totais
```

## Adicionando uma nova apresentação

1. Criar `src/presentations/<nome>/Composition.tsx`.
2. Criar `src/presentations/<nome>/index.ts` exportando o componente e o `meta`:
   ```ts
   export { MinhaComposicao } from './Composition';
   export const minhaMeta = {
     id: 'MinhaComposicao',   // único em Root.tsx
     fps: 30,
     durationInFrames: 900,   // 30s
     width: 1080,
     height: 1350,            // 4:5
   };
   ```
3. Registrar a `<Composition>` (e a variante Reel) em `src/Root.tsx`.

As diretrizes editoriais para vídeos novos (estrutura narrativa, ritmo, áudio)
estão em [`CLAUDE.md`](CLAUDE.md).

## Documentação

- [`CLAUDE.md`](CLAUDE.md) — guia completo: comandos, arquitetura, mapa de cenas de cada vídeo, diretrizes de conteúdo.
- [`src/lib/COMPONENTS.md`](src/lib/COMPONENTS.md) — API detalhada da biblioteca.
- [`docs/plano-conteudo-30-dias.md`](docs/plano-conteudo-30-dias.md) — plano editorial de 30 dias (LinkedIn × Instagram).
