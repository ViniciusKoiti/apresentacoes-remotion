# Apresentações — Remotion + React + TypeScript

Monorepo de vídeos técnicos gerados com [Remotion](https://remotion.dev).

## Requisitos

- Node.js >= 18
- npm >= 9

## Instalação

```bash
npm install
```

## Comandos

```bash
# Preview interativo no browser (Remotion Studio)
npm run studio

# Renderizar um vídeo específico
npm run render -- --composition=CapDatabaseChoiceVideo --output=out/cap-database-choice.mp4

# Renderizar todos (usa o ID padrão da composição)
npm run render
```

## Apresentações

### `CapDatabaseChoiceVideo`

**Caminho:** `src/presentations/cap-database-choice/`

Vídeo técnico de 30 segundos sobre escolha de banco de dados e Teorema CAP.

- **Formato:** 1080×1350 (4:5, LinkedIn)
- **Duração:** 30 segundos / 900 frames / 30fps
- **Tema:** Por que escolher banco de dados é uma decisão arquitetural sobre comportamento em falhas, não popularidade

**Cenas:**

| Cena | Tempo | Conteúdo |
|------|-------|----------|
| 1 | 0–4s   | Ícones de banco de dados — "Não é escolher o mais popular" |
| 2 | 4–8s   | Nós distribuídos — "É sobre como o sistema falha" |
| 3 | 8–13s  | Replicação saudável — `pedido.status = "PAGO"` |
| 4 | 13–18s | Partição de rede — dados divergem |
| 5 | 18–25s | Trade-off: Consistência vs Disponibilidade |
| 6 | 25–30s | Triângulo CAP — conclusão arquitetural |

**Estrutura de arquivos:**

```
src/presentations/cap-database-choice/
  Composition.tsx          — composição principal com Sequence
  theme.ts                 — cores e tokens visuais
  databaseIcons.ts         — definição dos bancos (PostgreSQL, MongoDB, Redis, MySQL, Cassandra)
  components/
    SceneContainer.tsx     — wrapper de cena com fundo e padding
    CaptionText.tsx        — texto animado com fade-in
    DatabaseIconCard.tsx   — card de banco com ícone ou fallback textual
    DatabaseIconCloud.tsx  — grid de cards com stagger
    DistributedNodes.tsx   — SVG: nós conectados em rede saudável
    NetworkPartition.tsx   — SVG: rede particionada com dados divergentes
    TradeoffCards.tsx      — dois cards: Consistência vs Disponibilidade
    CapTriangle.tsx        — triângulo CAP com vértices C, A, P
  scenes/
    Scene1Intro.tsx        — apresentação dos bancos
    Scene2Failure.tsx      — comportamento em falha
    Scene3Working.tsx      — sistema funcionando
    Scene4Partition.tsx    — partição de rede
    Scene5Tradeoffs.tsx    — trade-offs CAP
    Scene6Cap.tsx          — conclusão
```

**Renderizar MP4:**

```bash
npm run render -- \
  --composition=CapDatabaseChoiceVideo \
  --output=out/cap-database-choice.mp4
```

## Biblioteca compartilhada — `src/lib/`

Primitivos para criar novos vídeos sem reimplementar animações do zero.

### Hooks

| Hook | Uso | Retorna |
|------|-----|---------|
| `useAnimateIn(delay?, duration?, distance?)` | Fade-in + slide-up | `{ opacity, translateY, style }` |
| `useSpringIn(delay?, config?)` | Spring entrance | `number 0→1` |
| `useStagger(count, gap?, startDelay?)` | Delays escalonados para listas | `number[]` |

### Componentes

| Componente | Propósito |
|-----------|-----------|
| `<VideoScene title sub titleDelay>` | Layout completo: título animado + área de conteúdo |
| `<AnimatedCard delay accentColor>` | Card com spring entrance e radial glow |
| `<CodeBadge value color delay>` | Chip monospace para valores de dados |
| `<SequenceBuilder scenes fps>` | Monta `<Sequence>` automaticamente |

### Utils

```typescript
// Converte segundos → frames com `from` acumulado
const timeline = buildTimeline([
  { id: 'intro',   durationSec: 4 },
  { id: 'middle',  durationSec: 6 },
  { id: 'final',   durationSec: 5 },
]);
// timeline[0] → { id:'intro',  from:0,   durationInFrames:120 }
// timeline[1] → { id:'middle', from:120, durationInFrames:180 }
// timeline[2] → { id:'final',  from:300, durationInFrames:150 }

const total = totalFrames(timeline); // 450 frames = 15s
```

### Exemplo mínimo com a lib

```tsx
import { Composition } from 'remotion';
import { SequenceBuilder, VideoScene, AnimatedCard, useAnimateIn } from '../../lib';

const MyVideo: React.FC = () => (
  <SequenceBuilder scenes={[
    { id: 's1', durationSec: 5, component: (
      <VideoScene title="Título da cena" sub="Subtítulo opcional">
        <AnimatedCard delay={20} accentColor="#38bdf8">
          Conteúdo do card
        </AnimatedCard>
      </VideoScene>
    )},
  ]} />
);
```

---

## Adicionando uma nova apresentação

1. Criar `src/presentations/<nome>/Composition.tsx`
2. Criar `src/presentations/<nome>/index.ts` exportando o componente e o objeto `meta`:
   ```ts
   export const minhaMeta = {
     id: 'MinhaApresentacao',
     fps: 30,
     durationInFrames: 900,
     width: 1080,
     height: 1350,
   };
   ```
3. Registrar a `<Composition>` em `src/Root.tsx`
