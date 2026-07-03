# Série "Entendendo Algoritmos" — Shorts de YouTube (canal novo)

Série de **Shorts (9:16)** com afiliado do livro, 1 capítulo = 1 Short, na ordem
do livro. Monetização: link de afiliado do livro na bio/descrição + topo de funil
pro conteúdo denso do canal. Publicar no **canal YouTube novo** (ver `postiz-youtube.md`,
mirar pelo `id` do canal novo, não pelo `identifier`).

- **Livro:** *Entendendo Algoritmos — Um Guia Ilustrado para Programadores e Outros
  Curiosos*, Aditya Y. Bhargava (Novatec / Manning *Grokking Algorithms*). **1ª ed
  PT-BR, 11 capítulos.**
- **PDF:** se disponível, colocar em `docs/LivrosDev/` para roteirizar com os
  exemplos/números exatos do livro.

## Ator único da temporada — `root` (robô-guia terminal)

Personagem fixo que atravessa os 11 Shorts (decisão do dono: série com personagem
pra fidelizar, como mascote dev). Construir como componente reutilizável em
`src/lib/` (tipo o `<HeroToken>` da série Copa).

- **Look:** cabeça de robô em SVG (retângulo arredondado + `neonBox`), **visor**
  como "cara" (muda de conteúdo por estado), antena com bolinha que pulsa. Só a
  cabeça, grande, na zona segura do Short. **Zero emoji** (vira tofu no render
  WSL2 — usar SVG/`react-icons`).
- **Nome:** `root` (trocadilho: raiz da árvore · super-usuário/guia · origem).
  Nº de série "UNIT-0" como easter egg no visor.
- **4 estados (tokens de cor do canal):**
  | Estado | Cor | Visor |
  |---|---|---|
  | `pensando` | ciano `#38bdf8` | `· · ·` pulsando |
  | `procurando` | âmbar `#fbbf24` | olhos varrendo `◴` |
  | `achou` | verde `#34d399` | `✓` + glow forte |
  | `erro/beco` | vermelho `#f87171` | `✗` + leve shake |
- **API alvo:** `<Unit state="achou" size delay />` — cada capítulo só troca o `state`.
- **Arco:** acorda perdido (1) → aprende a organizar (2–4) → ganha memória/
  teletransporte (5) → explora o mundo-grafo (6–7) → aceita "bom o bastante" e não
  repete trabalho (8–9) → acha a turma dele (10) → se forma (11). De perdido a mestre.

## Mapa dos 11 capítulos

Cada Short segue as regras do canal: hook invertido (dor no frame 0), ator único
(`root`), identidade neon, i18n pt/en/es, payoff num beat só, CTA + fade-pro-loop.
No YouTube o **título** ranqueia — escrever título com a palavra-chave (não só a
pergunta-CTA).

| Cap | Tema | Âncora do livro | Hook → Payoff | Asset reusável | Custo |
|----|------|------|------|------|------|
| 1 | Busca binária + Big O | nome na lista telefônica | 1 bilhão → **30 passos** O(log n) | `ComplexityChart` | Baixo |
| 2 | Ordenação por seleção (+ array × lista) | ordenar músicas por plays | ler O(1) × inserir O(n); sort O(n²) | `BarChart` | Baixo |
| 3 | Recursão | caixas dentro de caixas; pilha de chamadas | "não trava pra sempre?" → caso-base | pilha custom (`AnimatedCard`/spring) | Médio |
| 4 | Quicksort | dividir a fazenda; pivô | n² → **n log n** | `BarChart` + partição | Médio |
| 5 | Tabelas hash | agenda; cache; votação | busca 30 → hash **1** (O(1)) | kit `storage-page` (baldes) | Médio |
| 6 | Pesquisa em largura (BFS) | vendedor de manga na rede | o mais **próximo** em ondas | `AnimatedGraph` + `packets` | Baixo |
| 7 | Dijkstra | trocar até um **piano** | menos paradas → mais **barato** (pesos) | `AnimatedGraph` ponderado | Baixo |
| 8 | Algoritmos gulosos | cobrir estados com rádios; mochila; NP | 2⁵⁰ → guloso "bom o bastante" | `AnimatedGraph`/`BarChart` | Médio |
| 9 | Programação dinâmica | **mochila** (violão/som/laptop); LCS | força bruta 2ⁿ → tabela 1× | grade custom + `BarChart` | Médio-alto |
| 10 | K-vizinhos (KNN) | laranja × toranja; recomendação | "de que turma é esse dado?" vota nos K | **reusa `vector-db-performance`** | Baixo |
| 11 | Próximos passos | árvores, Bloom, MapReduce, SHA, Diffie-Hellman | **finale:** "10 algoritmos depois deste" | montagem (árvore do Huffman + cards) | Alto |

> Cap 2 tem 2 ideias (memória/array×lista **e** selection sort) — uma ideia por
> beat (diretriz 6): liderar com selection sort; array×lista vira **Short bônus**.
> Cap 11 é baú: árvores, filtro de Bloom, MapReduce, Diffie-Hellman — cada um
> rende **Short solo** depois (temporada 2 / spin-offs).

## Ordem de execução (construir ≠ publicar)

- **Publicar:** na ordem do livro (1 → 11) — é a promessa da série.
- **Construir:** de-riscar pelos baratos e de hook forte primeiro —
  **1, 6, 7, 10** (asset quase pronto) → validar tração → custom (3, 9, 11).

## Status de produção

- ✅ **`<Unit>` (`root`)** construído em `src/lib/components/Unit.tsx` (4 estados +
  glow). Preview no Studio: composição `UnitShowcase`.
- ✅ **Cap 1 — Busca Binária + Big O** construído e renderizado em **PT + EN**
  (ES disponível pelo mesmo comando). Composição `EntendendoBuscaBinariaVideo`
  (`src/presentations/entendendo-busca-binaria/`), Short nativo 9:16, 19s, trilha
  embutida. Saídas em `out/<locale>/entendendo-cap01-busca-binaria.mp4`. Detalhes
  no CLAUDE.md (seção da apresentação).
  - Pendente: legenda/título-YouTube otimizado + publish `--when draft` no canal
    novo (mirar pelo `id` do canal, não `identifier` — ver `postiz-youtube.md`).
- ✅ **Cap 1 — Carrossel-PDF (LinkedIn)** construído: `EntendendoBuscaBinariaCarousel`
  (7 slides, i18n pt/en/es compartilhado com o Reel, ângulo de engenharia/gotchas).
  Saída PT em `out/pt/carrossel-cap01-busca-binaria.pdf`. Peça de LinkedIn (staggered,
  dias após o Short). Pendente: legenda + hashtags + publish (Postiz).
- ✅ **Cap 2 — Selection Sort** construído em **inglês** (decisão do dono; strings
  em `strings.ts`, sem i18n por enquanto). Composição `EntendendoSelectionSortVideo`
  (`src/presentations/entendendo-selection-sort/`), Short nativo 9:16, 19s, trilha
  embutida. Saída `out/entendendo-cap02-selection-sort.mp4`. Primeira peça a usar o
  **kit de movimento 2.5D** (`src/lib/motion/`) e o herói **`<MemoryStrip>`**.
  Recorte "só selection sort" — **array×lista** fica pro **Short bônus**.
  - Pendente: publish rascunho no YouTube (título/descrição já escritos em
    `docs/youtube/cap02-selection-sort.md`); e o Short bônus de array×lista
    reusando `<MemoryStrip>` no modo `list`.
- ✅ **`<SpeechCard>`** (balão de fala ancorado ao lado de um ator) prototipado nas
  cenas Hook/CTA do Cap 2 e promovido pro kit compartilhado
  (`src/lib/components/SpeechCard.tsx`) — disponível pros próximos capítulos.
- ✅ **Cap 2 — Carrossel-PDF (LinkedIn)** construído: `EntendendoSelectionSortCarousel`
  (7 slides, **PT-BR only** — `carouselStrings.ts` separado do `strings.ts` em
  inglês do Short —, ângulo de engenharia/gotchas, usa `<SpeechCard>` no slide 1).
  Saída PT em `out/pt/carrossel-cap02-selection-sort.pdf`. Legenda pronta em
  `docs/carrosseis/cap02-selection-sort-linkedin.txt`. Pendente: agendar no Postiz
  (staggered, dias após o Short).

## Próximos passos

1. Revisar Cap 1 no Studio (`npm run studio` → `EntendendoBuscaBinariaVideo`) e
   ajustar o que o dono pedir; renderizar ES se for publicar nos 3 idiomas.
2. Escrever título + descrição YouTube (palavra-chave "busca binária"/"binary
   search") com link de afiliado, e publicar como rascunho no canal novo.
3. Seguir a ordem de-riscada (Cap 6 BFS, 7 Dijkstra, 10 KNN — assets quase
   prontos) reusando o mesmo `<Unit>` e o mesmo esqueleto desta composição.
