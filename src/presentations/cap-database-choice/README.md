# `CapDatabaseChoiceVideo`

> **Formato legado** — anterior às 3 regras obrigatórias do `CLAUDE.md` (sem
> i18n, sem identidade neon). Arquivado aqui em vez de reformatado; se for
> revisar este vídeo, trate como candidato a retrofit completo, não só ajuste.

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
