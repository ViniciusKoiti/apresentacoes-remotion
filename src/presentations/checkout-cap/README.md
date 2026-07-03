# `CheckoutCapVideo`

> **Formato legado** — anterior às 3 regras obrigatórias do `CLAUDE.md` (sem
> i18n, sem identidade neon). Arquivado aqui em vez de reformatado; se for
> revisar este vídeo, trate como candidato a retrofit completo, não só ajuste.

- **Arquivo:** `src/presentations/checkout-cap/`
- **Formato:** 1080×1350, 34s, 30fps
- **Tema:** Teorema CAP aplicado a e-commerce — o que acontece num checkout quando a rede parte, e como bancos CP vs AP decidem de forma diferente
- **Saída:** `out/checkout-cap.mp4`

**Mapa de cenas:**

| Cena | Frames | Tempo | Conteúdo |
|------|--------|-------|----------|
| 1 | 0–119 | 0–4s | Hook — o que acontece com o seu pedido quando a rede cai? |
| 2 | 120–299 | 4–10s | Fluxo de checkout saudável — gateway→inventário→pagamento |
| 3 | 300–479 | 10–16s | Partição de rede — nós divergem |
| 4 | 480–659 | 16–22s | Decisão — recusar (CP) ou arriscar (AP)? |
| 5 | 660–899 | 22–30s | Bancos reais — onde cada um se posiciona (Postgres, Cassandra, Redis…) |
| 6 | 900–1019 | 30–34s | Conclusão / CTA |

**Cores do tema:** mesmo tokens de `cap-database-choice` (`consistency` `#38bdf8` · `availability` `#fbbf24` · `partition` `#a78bfa`) mais `success` `#34d399` · `danger` `#f87171`
