# `PgvectorVsMilvusVideo`

> **Formato legado** — anterior à regra 1 (i18n) do `CLAUDE.md`; já usa alguns
> elementos neon, mas sem `i18n.ts`. Arquivado aqui em vez de reformatado; se
> for revisar este vídeo, trate como candidato a retrofit de i18n.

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
