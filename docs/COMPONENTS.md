# Biblioteca compartilhada — `src/lib/`

Primitivos reutilizáveis entre apresentações. Todos os componentes e hooks são independentes de tema: cores, fontes e tamanhos são passados como props com defaults dark.

Importar sempre de `../../lib` antes de reimplementar do zero.

---

## Hooks

### `useAnimateIn(delay?, duration?, distance?)`

Fade-in + slide-up linear. Retorna `{ opacity, translateY, style }`.

| Parâmetro   | Tipo     | Default | Descrição                            |
|-------------|----------|---------|--------------------------------------|
| `delay`     | `number` | `0`     | Frame em que a animação começa       |
| `duration`  | `number` | `18`    | Frames até completar (~0.6s a 30fps) |
| `distance`  | `number` | `24`    | Deslocamento inicial em px           |

```tsx
const { style } = useAnimateIn(10);
<p style={style}>Texto que aparece suavemente</p>
```

---

### `useSpringIn(delay?, config?)`

Spring entrance com física de mola. Retorna `number 0→1`.

| Parâmetro | Tipo                    | Default                                    |
|-----------|-------------------------|--------------------------------------------|
| `delay`   | `number`                | `0`                                        |
| `config`  | `Partial<SpringConfig>` | `{ damping: 20, stiffness: 100, mass: 0.9 }` |

```tsx
const scale = useSpringIn(10);
<div style={{ transform: `scale(${scale})`, opacity: scale }}>
```

---

### `useStagger(count, gap?, startDelay?)`

Retorna array de delays para animar N elementos em sequência.

| Parâmetro    | Tipo     | Default | Descrição                          |
|--------------|----------|---------|------------------------------------|
| `count`      | `number` | —       | Número de elementos                |
| `gap`        | `number` | `10`    | Frames entre cada elemento         |
| `startDelay` | `number` | `0`     | Delay antes do primeiro elemento   |

```tsx
const delays = useStagger(5, 10, 8); // → [8, 18, 28, 38, 48]
items.map((item, i) => <Card key={i} delay={delays[i]} />)
```

> **Atenção:** nunca chame dentro de `.map()` — hooks devem ser chamados no topo do componente.

---

## Componentes de layout

### `<SceneLayout>`

Wrapper mínimo de cena: `<AbsoluteFill>` com padding e flexbox vertical. Use quando o layout é completamente custom.

| Prop      | Tipo            | Default          |
|-----------|-----------------|------------------|
| `justify` | `FlexJustify`   | `'center'`       |
| `bg`      | `string`        | `'#111318'`      |
| `font`    | `string`        | system-ui stack  |
| `padding` | `string`        | `'72px 64px'`    |
| `style`   | `CSSProperties` | —                |

```tsx
<SceneLayout justify="space-between">
  <MeuHeader />
  <MeuDiagrama />
</SceneLayout>
```

---

### `<VideoScene>`

Layout de cena com título animado fixo no topo e área de conteúdo flexível abaixo.

| Prop         | Tipo               | Default     |
|--------------|--------------------|-------------|
| `title`      | `string`           | obrigatório |
| `sub`        | `string`           | —           |
| `titleDelay` | `number`           | `0`         |
| `bg`         | `string`           | `'#111318'` |
| `titleColor` | `string`           | `'#f5f7fa'` |
| `subColor`   | `string`           | `'#aab2c0'` |
| `titleSize`  | `number`           | `52`        |
| `align`      | `'center' \| 'left'` | `'center'`  |
| `font`       | `string`           | system-ui   |

```tsx
<VideoScene title="Como funciona o cache?" sub="Uma visão de 30s">
  <MeuDiagrama />
</VideoScene>
```

---

## Componentes de conteúdo

### `<CaptionText>`

Bloco de texto animado com fade-in + slide-up. Três escalas prontas e subtítulo opcional.

| Prop       | Tipo                             | Default     |
|------------|----------------------------------|-------------|
| `text`     | `string`                         | obrigatório |
| `sub`      | `string`                         | —           |
| `delayIn`  | `number`                         | `0`         |
| `size`     | `'headline' \| 'title' \| 'body'` | `'title'`   |
| `align`    | `'center' \| 'left'`             | `'center'`  |
| `color`    | `string`                         | `'#f5f7fa'` |
| `subColor` | `string`                         | `'#aab2c0'` |
| `style`    | `CSSProperties`                  | —           |

Escala tipográfica:

| size       | fontSize | fontWeight |
|------------|----------|------------|
| `headline` | 72px     | 800        |
| `title`    | 52px     | 700        |
| `body`     | 36px     | 500        |

```tsx
<CaptionText
  text="Escolher banco não é hype."
  sub="É decisão arquitetural."
  size="headline"
  delayIn={10}
/>
```

---

### `<AnimatedCard>`

Card com spring entrance (escala + fade + slide). Com `accentColor`, adiciona borda colorida, sombra e radial glow automáticos.

| Prop          | Tipo              | Default       |
|---------------|-------------------|---------------|
| `delay`       | `number`          | `0`           |
| `accentColor` | `string`          | —             |
| `bg`          | `string`          | `'#1b1f2a'`   |
| `radius`      | `number`          | `20`          |
| `width`       | `number \| string` | `'100%'`      |
| `minHeight`   | `number`          | —             |
| `style`       | `CSSProperties`   | —             |

```tsx
<AnimatedCard delay={20} accentColor="#38bdf8" width={400} minHeight={300}>
  <p>Conteúdo</p>
</AnimatedCard>
```

---

### `<CodeBadge>`

Chip monospace para exibir valores técnicos inline (status codes, queries, estados de sistema).

| Prop       | Tipo     | Default     |
|------------|----------|-------------|
| `value`    | `string` | obrigatório |
| `color`    | `string` | `'#34d399'` |
| `bg`       | `string` | `'#1e2535'` |
| `delay`    | `number` | `0`         |
| `fontSize` | `number` | `18`        |

```tsx
<CodeBadge value='pedido.status = "PAGO"' color="#34d399" delay={30} />
<CodeBadge value="500 Internal Server Error" color="#f87171" />
<CodeBadge value="QUORUM" color="#a78bfa" fontSize={24} />
```

---

### `<DatabaseCapCard>`

Card técnico animado para apresentar um banco de dados com sua classificação CAP, garantia e sacrifício. Suporta layout vertical (padrão) e horizontal (para ocupar largura total de cena).

| Prop         | Tipo          | Default  | Descrição                                                  |
|--------------|---------------|----------|------------------------------------------------------------|
| `db`         | `DatabaseDef` | obrigatório | Objeto com dados do banco (ver seção Dados abaixo)      |
| `delay`      | `number`      | `0`      | Delay de entrada em frames                                 |
| `width`      | `number`      | `460`    | Largura do card em px                                      |
| `horizontal` | `boolean`     | `false`  | Layout em linha: ícone + nome à esquerda, garante/sacrifica à direita. Use `width={880}` em cenas de largura total. |

```tsx
// Vertical — para cenas de intro isoladas
<DatabaseCapCard db={databases[0]} delay={0} width={700} />

// Horizontal — para cenas com diagrama ao lado
<DatabaseCapCard db={databases[0]} delay={0} width={880} horizontal />
```

---

### `<SequenceBuilder>`

Monta `<Sequence>` automaticamente a partir de cenas com duração em segundos. Calcula `from` e `durationInFrames` acumulados.

| Prop     | Tipo          | Default | Descrição               |
|----------|---------------|---------|-------------------------|
| `scenes` | `SceneDef[]`  | —       | Array de cenas          |
| `fps`    | `number`      | `30`    | Frames por segundo      |

```tsx
<SequenceBuilder scenes={[
  { id: 'intro',  durationSec: 4, component: <Scene1 /> },
  { id: 'meio',   durationSec: 6, component: <Scene2 /> },
  { id: 'final',  durationSec: 5, component: <Scene3 /> },
]} fps={30} />
```

---

## Utilitários

### `buildTimeline(scenes, fps?)` / `totalFrames(timeline)`

Converte durações em segundos para `from` + `durationInFrames` acumulados. Use quando precisar do total para passar ao `<Composition>`.

```tsx
const tl = buildTimeline([
  { id: 'intro', durationSec: 4 },
  { id: 'meio',  durationSec: 6 },
]);
// tl[0] → { from: 0,   durationInFrames: 120 }
// tl[1] → { from: 120, durationInFrames: 180 }

const total = totalFrames(tl); // 300 frames = 10s
```

---

## Dados

### `databases` / `DatabaseDef`

Array com os 5 bancos da série. Importar diretamente de `../../lib`.

```tsx
import { databases } from '../../lib';
// databases[0] → PostgreSQL (CP)
// databases[1] → MySQL     (CP)
// databases[2] → Cassandra (AP)
// databases[3] → MongoDB   (AP)
// databases[4] → Redis     (AP)
```

Interface:

```ts
interface DatabaseDef {
  id: string;
  label: string;
  color: string;         // cor da marca
  Icon: IconType | null; // react-icons component
  abbr: string;          // fallback textual (ex: "C*")
  capClass: 'CP' | 'AP';
  guarantee: string;     // o que o banco garante
  sacrifice: string;     // o que o banco sacrifica
}
```

---

## Quando usar cada componente

| Situação                                       | Use                    |
|------------------------------------------------|------------------------|
| Cena com título fixo no topo                   | `<VideoScene>`         |
| Layout completamente custom                    | `<SceneLayout>`        |
| Texto animado em qualquer posição              | `<CaptionText>`        |
| Card com entrance animada                      | `<AnimatedCard>`       |
| Chip técnico inline (código, status, valor)    | `<CodeBadge>`          |
| Card de banco com CAP, garante e sacrifica     | `<DatabaseCapCard>`    |
| Montar sequências a partir de segundos         | `<SequenceBuilder>`    |
| Calcular total de frames para `<Composition>`  | `buildTimeline`        |
| Delays para N elementos em sequência           | `useStagger`           |
