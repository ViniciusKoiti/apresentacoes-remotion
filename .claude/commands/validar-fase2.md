---
description: Validação pós-render (Fase 2) — visão dos frames-chave + 3 personas + fact-check → veredito PUBLICAR/AJUSTAR/REFAZER.
argument-hint: <CompId> <slug> (ex.: /validar-fase2 DynamicPricingVideoReel dynamic-pricing-reel)
---

Rode a **Fase 2** do fluxo (`docs/fluxo-validacao-videos.md`) sobre **$1** — a
checagem pós-render que o estático (Fase 1) não pega: legibilidade REAL no pixel,
força do hook por quem assiste, e correção técnica. **Pré-requisito:** a peça já
passou no gate da Fase 1 (`/validar-fase1 $1`); se não passou, pare e diga pra
ajustar antes de gastar render.

### 1. Contexto (tags + frames)
Leia `meta.tags` da apresentação dona de `$1` e o mapa de cenas dela no `CLAUDE.md`.
Anote: `formato:` (reel/feed × carrossel), se tem `estrutura:loop`, e se é
`i18n:i18n`. Pegue os frames da **virada/drop** e do **CTA** no mapa de cenas.

### 2. Capture os stills (NÃO reusar render antigo — capture limpo)
- **Vídeo (`formato:reel`/`feed`):** stills nos beats com a sintaxe POSICIONAL
  (trava do seletor interativo):
  ```bash
  npx remotion still src/index.ts $1 out/_qa/$2/f<NNN>.png \
    --frame=<N> --browser-executable=/usr/bin/chromium-browser
  ```
  Frames: **0** (hook), **45** (~1,5s, o gate da distribuição), **<virada>**,
  **<cta>**. Se `estrutura:loop`, capture **também o último frame**
  (`durationInFrames-1`) p/ o check de loop. Se `i18n:i18n`, recapture o frame 45
  e um frame denso de texto com `--props='{"locale":"en"}'` (tradução longa cabe?).
- **Carrossel (`formato:carrossel`):** os slides JÁ são os stills —
  `npm run render:carousel -- $1 $2 <nSlides> pt` e use os PNGs gerados.

### 3. Três avaliações independentes (dispare em paralelo)
Cada uma recebe os PNGs (via Read — são vistos visualmente) + o mapa de cenas.

- **a) Juiz de visão** (agent `revisor-editorial`, Modo inspeção): por still emita
  `{frame, legivel, tofu_emoji, overflow, hook_punch:0-2, glow_fere, obs}`. Se
  `estrutura:loop`, adicione `{loop_casa, frame_final_desbotou}` comparando frame 0
  × último. Reprovar tofu/emoji on-screen, overflow de texto, glow ferindo leitura.
- **b) Painel de 3 personas** (3 agents `general-purpose` em paralelo, lentes
  distintas — a diversidade é o ponto, não rode as 3 no mesmo agent):
  - *Scroller distraído*: "no frame 0 você para de rolar? por quê?" → proxy de alcance.
  - *Dev cético*: "isso te ensina algo concreto/salvável ou é raso?" → proxy de valor.
  - *Recrutador LinkedIn*: "salvaria/compartilharia? parece autoridade?" → proxy de saves.
  Cada um: `{para_rolar, salvaria, aprendi, nota:0-2, motivo}`.
- **c) Fact-check técnico** (agent `general-purpose`, adversarial): leia as claims
  de engenharia em `i18n.ts`/cenas e TENTE refutar cada uma (default cético:
  `refutado:true` se não confirmar). Por claim: `{claim, refutado, evidencia,
  severidade:alta|media|baixa}`.

### 4. Veredito (agregue)
- **REFAZER** — qualquer claim de **severidade alta refutado**, OU `hook_punch=0`
  no frame 0, OU tofu/overflow, OU (`estrutura:loop` e `loop_casa=false`).
- **AJUSTAR** — itens parciais/nota 1; liste correções com o agent dono.
- **PUBLICAR** — limpo nos dois eixos.

### 5. Saída
JSON do veredito + a lista de stills gerados:
```jsonc
{
  "comp": "$1", "veredito": "PUBLICAR|AJUSTAR|REFAZER",
  "visao": [ /* por frame */ ], "personas": [ /* 3 */ ], "factcheck": [ /* claims */ ],
  "stills": ["out/_qa/$2/f000.png", "..."],
  "ajustes": [{ "item": "...", "frame": 0, "correcao": "...", "agent": "engenheiro-remotion" }]
}
```
Não edite nada — só valida e reporta.
