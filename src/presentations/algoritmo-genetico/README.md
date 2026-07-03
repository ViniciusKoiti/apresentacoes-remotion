# `AlgoritmoGeneticoVideo`

> **Formato legado** — anterior às 3 regras obrigatórias do `CLAUDE.md` (sem
> i18n, sem `AudioTrack`); já usa alguns elementos neon. Arquivado aqui em vez
> de reformatado; se for revisar este vídeo, trate como candidato a retrofit
> completo, não só ajuste.

- **Arquivo:** `src/presentations/algoritmo-genetico/`
- **Formato:** 1080×1350, 30s, 30fps
- **Tema:** Algoritmo genético — evoluir soluções (seleção → crossover → mutação) em vez de testar todas por força bruta
- **Saída:** `out/algoritmo-genetico.mp4`
- **Áudio:** sem trilha por enquanto (sem `AudioTrack`)
- **Narrativa:** metáfora visual **gene verde = correto**. O protagonista é o cromossomo (`<Chromosome>`): a combinação-alvo toda verde aparece no hook, a população começa colorida (errada), a seleção destaca a elite verde, o crossover gera um filho mais verde e a convergência fecha tudo verde. Exercita os kits novos `genetic` (`Chromosome`/`Population`) e `charts` (`BarChart`).

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook — força bruta explode (`8×10³⁸`) → combinação-alvo (toda verde) |
| 2 | 120–284 | 4–9.5s | População inicial — `<Population>` com fitness baixo/variado |
| 3 | 285–434 | 9.5–14.5s | Seleção — `highlightTop={2}` (glow de elite) + resto esmaecido |
| 4 | 435–614 | 14.5–20.5s | Crossover — Pai A + Pai B → Filho com gene mutado (↺) |
| 5 | 615–794 | 20.5–26.5s | Convergência — `<BarChart>` fitness G1→G20 + alvo resolvido (payoff `20 gerações, não 8×10³⁸`) |
| 6 | 795–899 | 26.5–30s | CTA — "Algoritmo genético ou força bruta?" + fade pro loop |

**Cores do tema:** `correct`/`elite` `#34d399` (verde — gene certo) · `geneRed` `#f87171` · `geneAmber` `#fbbf24` · `geneBlue` `#38bdf8` · `genePurple` `#a78bfa`
