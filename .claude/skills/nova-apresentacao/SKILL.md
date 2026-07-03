---
name: nova-apresentacao
description: Cria uma nova apresentação/vídeo Remotion neste repositório seguindo TODOS os padrões obrigatórios — multi-idioma (i18n) desde o início, um ator (protagonista visual único atravessando as cenas) e a identidade visual neon/terminal do canal. Use quando o usuário pedir um vídeo/apresentação novo, ou para revisar um existente contra os padrões.
---

# Nova apresentação — padrão obrigatório do repositório

Toda apresentação nova segue estas TRÊS regras inegociáveis (ver também
"Regras obrigatórias" no CLAUDE.md). Se uma cena precisar violar alguma,
justifique no comentário da cena.

## Regra 1 — Multi-idioma desde o início (nunca hardcode texto)

Nenhuma string de texto fica hardcoded numa cena/componente. Desde o primeiro
commit:

1. Crie `src/presentations/<nome>/i18n.ts` com `defineStrings({ pt, en, es })`
   (kit `src/lib/i18n/`). Só texto traduzível — termos técnicos (HNSW, SQL,
   nomes de produto, O(N)) ficam fora. Termos-protagonistas em `terms` e
   compostos nas frases que os reusam.
2. `Composition.tsx` recebe `locale?: Locale` (default `DEFAULT_LOCALE`) e
   envolve as cenas em `<LocaleProvider locale dictionaries>`. Também aceita
   `music?: boolean` (gateia a trilha; **default ligado, inclusive no Reel** —
   regra 10; só desligue se o dono pedir o Reel mudo).
3. Cenas/componentes leem `const t = useStrings()`. Texto de largura fixa usa
   `CaptionText fitWidth={…}` ou `<FitText>` (encolhe, nunca cresce → traduções
   longas cabem no mesmo espaço/tempo). Números via
   `toLocaleString(INTL_LOCALE[locale])`.

Referência canônica: `src/presentations/vector-db-performance/`.

## Regra 2 — Um ator (protagonista visual único)

Um mesmo objeto/dado atravessa as cenas e carrega a narrativa (diretriz 2).
Ex.: a query `"tênis de corrida"` (vector-db); o dataset `1M→1B vetores`
(pgvector). Defina o ator ANTES de escrever cenas e garanta que ele:
- aparece no hook (na dor concreta),
- reaparece transformado nas cenas do meio,
- protagoniza o payoff concentrado (um beat só).
Cenas que não carregam o ator viram slides soltos — refaça.

## Regra 3 — Identidade visual neon/terminal

O canal tem uma cara fixa (diretriz 3 do CLAUDE.md). Toda apresentação nova
liga conscientemente: fundo `SceneBackground variant="grid"`, destaques
luminosos (`neonText`/`neonBox`/`neonStroke`), números/frases-chave em
`<NeonText>` que trocam de cor na ênfase, logos como protagonistas em
`<BrandCard>`, `<AnimatedGraph>` com arestas `glow`+`packets`, e foco dirigido
(`<FocusGroup>`/`<Focusable>`) onde houver diagrama com partes a explicar.
Componentes são opt-in — ligar sem exagerar o glow a ponto de ferir a
legibilidade. Kit: `src/lib/fx/`. Referência: composição `NeonShowcase`.

## Passos

1. **Defina o ator e o arco** (hook invertido → meio → payoff → CTA). Confirme
   com o usuário o ator e a dor do hook antes de codar (decisão criativa).
2. **Scaffold:**
   - `src/presentations/<nome>/{Composition.tsx, theme.ts, i18n.ts, AudioTrack.tsx, index.ts}`
   - `scenes/` e `components/`
   - `index.ts` exporta o componente e `<camelCase>Meta` (id único, fps, durationInFrames, width 1080, height 1350).
3. **Cenas** seguindo as diretrizes editoriais do CLAUDE.md: hook invertido
   (dor no frame 0), 1 ideia por beat, payoff concentrado, sem conclusão
   redundante (última cena = CTA de 2 lados + fade pro loop). Transições com
   `SceneSlide` (push) — exceção: a virada problema→solução é corte seco + drop.
   **Alternância de profundidade:** varie o nível por beat — 3D
   (`src/lib/three/`) só no hook e no payoff, 2.5D (`src/lib/motion/`) em
   transições/beats médios, 2D puro no resto. Nunca deixe o vídeo inteiro num
   nível só.
4. **Registre** em `src/Root.tsx` (composição 4:5 + variante `<id>Reel` dentro de
   `<ReelFrame contentWidth={meta.width} contentHeight={meta.height}>` — passe as
   dimensões pro fit sem distorção). **A variante Reel renderiza COM trilha**
   (`music` ligado por padrão — regra 10); o antigo `music={false}` no Reel está
   **deprecado**. Só desligue se o dono pedir o Reel mudo explicitamente.
5. **Áudio:** use a skill `gerar-musica` (duas faixas: tensão→drop na virada).
6. **Valide:** `npx tsc --noEmit`, depois stills dos beats-chave
   (`npx remotion still src/index.ts <Comp> out/_smoke/x.png --frame=N`).
7. **Render:** use a skill `renderizar`.
8. **Documente** a apresentação no CLAUDE.md (mapa de cenas, ator, áudio, cores).
9. **Peça irmã — carrossel-PDF (ativo primário do LinkedIn).** "Duas peças, um
   conceito": além do Reel (motor de alcance no Instagram), todo conceito ganha
   um carrossel-PDF, que é o **formato de maior engajamento no LinkedIn** (ver
   CLAUDE.md, "Como montar uma postagem"). Composição dirigida por `slide` +
   `locale` (ref.: `StoragePageCarousel`/`OutputVsInputCarousel`), **i18n
   compartilhado com o Reel** (sem fork de strings), estrutura canônica de slides
   (hook → virada → 1 ideia/slide → coração salvável → fecho), com **ângulo
   deslocado** do vídeo. Render: `npm run render:carousel`. Publicar **staggered**
   do vídeo (dias diferentes). É trabalho do agent `designer-carrossel`.
