# Fluxo de validação de vídeos — desenho completo

> Status: **desenho** (pré-implementação). Objetivo: um fluxo que valide cada peça
> em dois eixos honestos — **(A) potencial de views/alcance** e **(B) se o vídeo é
> realmente construtivo** — antes de publicar, e que **se calibre com dados reais**
> ao longo do tempo. Este doc é o plano; nada aqui foi codado ainda.

## Princípio que guia tudo

"Ter views" e "ser construtivo" são **alavancas diferentes** e misturá-las produz
um validador que mente. Pior: **previsão absoluta de views é chute** enquanto não
houver dados próprios. Por isso o desenho:

1. **Não cospe número mágico** ("isso vai dar 50k views"). Pontua *aderência às
   alavancas validadas* (`CLAUDE.md` §"Como montar uma postagem" + §6 do que NÃO usar).
2. **Separa os dois eixos** em notas independentes — uma peça pode ser
   tecnicamente impecável (B alto) e ter hook fraco (A baixo), e vice-versa.
3. **Ancora o eixo A em performance real** (Fase 3). Sem isso, A é só "seguiu o
   playbook?"; com isso, A vira "seguiu o que *comprovadamente* performou *pra nós*".

O que já existe e é reusado: o agente `revisor-editorial` (QA estrutural contra as
2 regras + diretrizes) e `scripts/find-downbeat.mjs` (sync de áudio). O fluxo
**estende** isso, não substitui.

---

## Os dois eixos, decompostos

### Eixo A — Potencial de views (distribuição/alcance)

Alavancas que **sobreviveram** à verificação adversarial (`CLAUDE.md` §6 lista o
que falhou — não pontuar por aquilo):

| Sinal | O que medir | Onde |
|-------|-------------|------|
| **Força do hook** | frame 0 tem dor/conflito concreto (hook invertido), não title-card abstrato; conflito visual mais forte no primeiro ~1,5s | frames 0 e ~45 |
| **Loop invisível** | fade pro fundo puro nos últimos ~12 frames (emenda do Reel) | frames finais |
| **Legibilidade real** | texto cabe (sem overflow); fonte ≥24px; glow não fere leitura; sem tofu/emoji | todos os beats |
| **Completion** | sem repetição penúltima-cena→conclusão; última cena = CTA; ritmo apertado | mapa de cenas |
| **Fit formato↔plataforma** | Reel otimizado p/ alcance; carrossel slide 1 = hook (não capa) | composição |
| **CTA de 2 lados** | pergunta com dois lados defensáveis (gera comentário) | última cena |

### Eixo B — Construtivo (valor/qualidade)

| Sub-checagem | Pergunta | Método |
|--------------|----------|--------|
| **Correção técnica** | a claim de engenharia está *certa*? (ensinar errado = anti-construtivo + comentário tóxico de correção) | fact-check adversarial |
| **Densidade de valor** | ensina algo concreto/salvável ou é raso/óbvio? | painel de personas |
| **Clareza didática** | passa em uma vista? o ator único carrega a narrativa? 1 ideia/beat? | `revisor-editorial` + visão |
| **Ângulo deslocado** (carrossel) | dá algo NOVO a quem já viu o Reel irmão? | `revisor-editorial` |

---

## Tags de formato — o rubric é CONDICIONAL

Um rubric único julgando toda peça gera **falso negativo**: cobra drop de vídeo
calmo, i18n de série PT-only, fade de loop de quem não é loop, checks de carrossel
num Reel. A correção é tornar cada item do rubric **condicional a uma tag** —
o validador roda só o que vale para aquela peça.

**A tag é o contrato** entre quem produz e quem valida:

```
roteirista  →  declara as tags no roteiro (item 0 da saída dele)
   ↓
meta.tags (index.ts: tags: FormatTag[])   ←  legível por máquina, tipado por tsc
   ↓
Fase 1 / 2 / 3  →  cada fase lê as mesmas tags e (de)liga checks
```

Vocabulário canônico e tipado em **`src/lib/validation/tags.ts`** (tsc pega typo).
Dimensões adotadas (namespaced `dimensão:valor`):

| Dimensão | Valores | (De)liga na validação |
|----------|---------|------------------------|
| `formato:` | `reel` · `carrossel` · `feed` | bloco do container — `carrossel` liga slide 1 hook / coração salvável |
| `estrutura:` | `loop` · `hook-invertido` · `payoff-concentrado` | **`loop`** → fade + frame final casa com o 0; `payoff-concentrado` → "num beat só" |
| `i18n:` | `i18n` · `pt-only` | `i18n` → sem hardcode + Fase 2 renderiza EN p/ overflow; `pt-only` → pula o gate de tradução |
| `serie:` | `copa` · `cli-ia` · `banco-por-dentro` | rastreabilidade + ângulo deslocado do par |
| `par:` | `video-irmao` · `carrossel-irmao` | "duas peças, um conceito" → checa o ângulo NOVO da irmã |
| `funil:` | `topo` · `meio` · `fundo` | **informacional** — não liga nenhum check de rubric. `topo` = conceito único/hook forte/alcance amplo (a maioria dos Reels hoje); `meio` = aprofunda e constrói confiança (ex.: carrossel-PDF, ângulo deslocado do Reel irmão); `fundo` = alta intenção pra quem já segue (ex.: o "coração" do carrossel, conteúdo mais denso/tutorial). Serve pra rastrear o mix de produção do canal ao longo do tempo. |

> **Áudio NÃO é tag.** O modo (duas-faixas × faixa-única) é **detectado do código**
> (o validador lê `AudioTrack.tsx`: importa dois arquivos? tem `startFrom`?). Só
> então o check "drop no downbeat" liga — vídeo de faixa única não é penalizado.

## Arquitetura em 3 fases

```
┌─ FASE 1 (pré-render, barata) ──────────────────────────────┐
│  Scorecard estático  →  GATE no hook                       │
│  (estende revisor-editorial; lê código, não renderiza)     │
└────────────────────────────────────────────────────────────┘
            │ passou no gate → vale o custo de renderizar
            ▼
┌─ FASE 2 (pós-render, antes de publicar) ───────────────────┐
│  Visão (frames-chave) + Painel de personas + Fact-check    │
│  →  veredito: PUBLICAR / AJUSTAR / REFAZER                  │
└────────────────────────────────────────────────────────────┘
            │ publicado
            ▼
┌─ FASE 3 (contínua) ────────────────────────────────────────┐
│  Tracking de performance real  →  calibra pesos da Fase 1  │
│  (transforma "seguiu o playbook" em "performou pra nós")   │
└────────────────────────────────────────────────────────────┘
```

---

## Fase 1 — Scorecard estático (gate pré-render)

**Quando:** depois do `sonoplasta`, antes de gastar o render completo.
**Custo:** baixo (um agente lendo `Composition.tsx` + `i18n.ts` + mapa de cenas no
`CLAUDE.md`). **Reusa:** o `revisor-editorial` quase inteiro — esta fase é ele
**emitindo nota numérica por eixo** em vez de só checklist ✅/⚠️.

### Rubric (cada item 0–2: 0 falha · 1 parcial · 2 ok)

Itens marcados **⟨tag⟩** só entram se a peça carregar a tag — senão são **N/A**
(não pontuam, não penalizam). Ver "Tags de formato" acima.

**Eixo A (peso maior no hook):**
- A1. Hook invertido no frame 0 (dor concreta, não abstração) — **×2**
- A2. CTA de 2 lados na última cena
- A3. Sem repetição penúltima→conclusão (completion)
- A4. Fade-loop nos últimos ~12 frames — **⟨`estrutura:loop`⟩**
- A5. Fonte ≥24px / glow só ≥40px (heurística no código)
- A6. Drop no downbeat (`startFrom` bate com o frame da virada) — **⟨áudio duas-faixas, detectado do código⟩**

**Eixo B:**
- B1. Ator único atravessa as cenas (regra 2)
- B2. 1 ideia legível por beat (não empilha título+sub+badge)
- B3. i18n sem hardcode (regra 1) — `grep` por literais em `scenes/` — **⟨`i18n:i18n`⟩**
- B4. Payoff concentrado num beat só — **⟨`estrutura:payoff-concentrado`⟩**
- B5. Ângulo deslocado do Reel irmão — **⟨`formato:carrossel` + `par:video-irmao`⟩**

### Saída (schema)

```jsonc
{
  "comp": "DynamicPricingVideoReel",
  "eixoA": { "score": 0.0-1.0, "itens": [{ "id": "A1", "nota": 0|1|2, "nota_obs": "..." }] },
  "eixoB": { "score": 0.0-1.0, "itens": [...] },
  "gate":  { "passou": true|false, "motivo": "A1 (hook) < 2 → reprovado" },
  "ajustes": [{ "item": "A1", "frame": 0, "correcao": "...", "agent": "engenheiro-remotion" }]
}
```

### Gate

**Reprova automática** (não renderiza) se **A1 (hook) < 2** ou qualquer item das
**regras obrigatórias** (B1 ator, B3 i18n) = 0. O resto vira lista de ajustes
endereçada ao agent dono — não bloqueia, mas conta na nota.

### Como rodaria

Slash command novo `/validar-fase1 <CompId>` → invoca o `revisor-editorial`
(estendido) com instrução de emitir o JSON acima. Sem render. Decisão de seguir
pro render é do humano vendo o gate.

---

## Fase 2 — Visão + personas + fact-check (pós-render)

**Quando:** depois do render (i18n/Reel), antes de publicar via Postiz.
**Por quê pós-render:** legibilidade *real* (overflow, tofu, glow ferindo leitura,
contraste) só aparece no pixel — o código não revela. É o que a Fase 1 não pega.

### 2a. Análise visual dos frames-chave

Extrai 4 stills com a sintaxe correta (`revisor-editorial` já documenta):
```bash
npx remotion still src/index.ts <CompId> out/_qa/<comp>/f<NNN>.png \
  --frame=<N> --browser-executable=/usr/bin/chromium-browser
```
Frames: **0** (hook), **~45** (1,5s — o gate da distribuição), **o drop/payoff**,
**o CTA**. Para i18n, repetir com `--props='{"locale":"en"}'` (tradução longa cabe?).

Um modelo **com visão** julga cada still:
```jsonc
{ "frame": 0, "legivel": true, "tofu_emoji": false, "overflow": false,
  "hook_punch": 0-2, "glow_fere": false, "obs": "..." }
```

**Check de loop — ⟨`estrutura:loop`⟩.** Para peças tagueadas `loop`, extrair
**também** o último frame e o frame 0 e o juiz de visão confirma que **casam** (a
emenda do Reel é invisível: o fim já desbotou pro fundo de onde o hook entra). Sem
a tag, não roda.
```jsonc
{ "loop_casa": true, "frame_final_desbotou": true, "obs": "..." }
```

### 2b. Painel de 3 personas (lentes diversas)

Cada persona recebe os 4 stills + o mapa de cenas e responde independente:

| Persona | Pergunta-lente |
|---------|----------------|
| **Scroller distraído** | "no frame 0 você para de rolar? por quê?" → **proxy de alcance** |
| **Dev cético** | "isso te ensina algo concreto/salvável ou é raso?" → **proxy de valor** |
| **Recrutador LinkedIn** | "salvaria/compartilharia? parece autoridade?" → **proxy de saves** |

Diversidade de lente pega modos de falha que um juiz só não pega (padrão
perspective-diverse verify). Saída por persona: `{ para_rolar, salvaria, aprendi,
nota 0-2, motivo }`.

### 2c. Fact-check técnico adversarial

Um agente tenta **refutar** cada claim de engenharia do roteiro/`i18n.ts`
(ex.: "output custa ~5× input porque decode é sequencial limitado por memória";
"índice guarda só `(página, item)`"). Default cético: marca `refutado=true` se
não conseguir confirmar. Claim que sobrevive = construtivo.
```jsonc
{ "claim": "...", "refutado": false, "evidencia": "...", "severidade": "alta|media|baixa" }
```

### Veredito da Fase 2

Agrega 2a+2b+2c num veredito único:
- **REFAZER** — qualquer claim de severidade alta refutado, OU hook_punch=0 no frame 0, OU tofu/overflow.
- **AJUSTAR** — itens parciais; lista correções por agent dono.
- **PUBLICAR** — limpo nos dois eixos.

Slash command `/validar-fase2 <CompId> <slug>` orquestra render-de-stills →
visão → personas → fact-check → veredito (workflow determinístico).

---

## Fase 3 — Tracking empírico (o que ancora "views")

Sem isso, o eixo A é só "seguiu o playbook". Com isso, vira "seguiu o que
*comprovadamente* performou **pra nós**" — e os pesos do rubric da Fase 1 deixam
de ser chute.

### O que a API do Postiz dá (e o que NÃO dá) — verificado

`GET /public/v1/analytics/{integration}?date=<dias>` (auth: header `Authorization:
<api-key>`, sem `Bearer`; `{integration}` = o `id` de `GET /integrations`).
Resposta = **array de séries no nível do CANAL**:
```jsonc
[ { "label": "Impressions", "data": [{ "total": "1234", "date": "2026-06-20" }, …],
    "percentageChange": 12 }, … ]   // métricas: followers, impressions, engagement (varia por plataforma)
```

> ⚠️ **Limitação que define o desenho:** isso é métrica **por canal/dia**, **não
> por post**. Não existe "views/saves/comments desta peça" nesse endpoint. Logo:
> - **Automatizável:** snapshot diário de impressions/engagement/followers do canal.
> - **Atribuição por peça:** como publicamos **staggered** (≈1 peça/dia), o *salto*
>   de impressões no dia da publicação é majoritariamente aquela peça — sinal
>   ruidoso mas direcional, suficiente pra ranquear peças entre si.
> - **Número exato por post** (saves de um carrossel, views de um Reel): **entrada
>   manual** (3 números, barato) ou API nativa da plataforma num passo futuro.

### Coleta (implementado)

`scripts/fetch-analytics.mjs` (`npm run analytics`) reusa o env-loader e o helper
`api()` do `publish-postiz.mjs`:
```bash
npm run analytics -- --list                       # canais + ids
npm run analytics -- --days 30                     # snapshot legível de todos os canais
npm run analytics -- --channel instagram --days 7  # um canal
npm run analytics -- --days 30 --json              # grava docs/performance/snapshot-<data>.json
```

Artefatos versionados em `docs/performance/`:

1. **`snapshot-<data>.json`** — saída crua do `analytics` (canal/dia). Histórico do canal.
2. **`pecas.json`** — métricas por peça (keyed por CompId), ligando **predição → resultado**:
```jsonc
{ "DynamicPricingVideo": {
    "publicado": "2026-06-20", "plataforma": "instagram",
    "scoreA": 0.82, "scoreB": 0.91,          // da Fase 1/2
    "impressoes": 0, "saves": 0, "comments": 0,  // preenchidos depois (snapshot/manual)
    "fonte": "snapshot|manual", "obs": "" } }
```
3. **`videos.xlsx`** — o Excel de análise (gerado, não editado à mão).

### O Excel (`npm run performance`)

`scripts/build-performance.mjs` + o escritor zero-dep `scripts/lib/xlsx.mjs`
(ZIP store + CRC32 + OOXML mínimo — mesma filosofia do PDF do carrossel, sem
dependência nova). O **catálogo é auto-descoberto** das `meta.tags` — você nunca
lista vídeo na mão:

```bash
npm run performance   # → docs/performance/videos.xlsx
```
- Aba **Vídeos**: uma linha por composição (catálogo ⟕ `pecas.json`) — Comp,
  formato, série, i18n, estrutura, duração, **scoreA/scoreB**, publicado,
  plataforma, **impressões/views, saves, comentários**, fonte, obs.
- Aba **Snapshots**: o último `snapshot-*.json` do canal (contexto de tendência).
- Na 1ª rodada **semeia** `pecas.json` (entradas vazias por vídeo) pra você
  preencher; vídeos novos aparecem como linha automaticamente na rodada seguinte.
- `scoreA/scoreB` saem da Fase 1/2; `impressoes` = delta do canal na janela da
  peça (snapshot, publicação staggered); `saves/comments` = manual.

### Calibração

Quando houver ~15–20 peças, rodar uma análise simples (não precisa de ML):
- correlacionar cada **item do rubric** (A1…A5) com views/saves reais;
- itens que **não** correlacionam → baixar peso ou cortar (igual fizemos com os
  claims refutados na §6 do CLAUDE.md);
- itens que correlacionam forte → subir peso no gate.

O resultado realimenta o rubric da **Fase 1**. É o loop que fecha o sistema.

---

## Plano de implementação (ordem sugerida)

1. ✅ **Tags de formato** — vocabulário tipado (`src/lib/validation/tags.ts`),
   `roteirista` emite, catálogo retro-tagueado (`meta.tags` em todas as apresentações).
2. ✅ **Fase 1** — `revisor-editorial` ganhou o "Modo Fase 1" (rubric condicional às
   tags + JSON de scorecard + gate) e o slash **`/validar-fase1 <CompId>`**.
3. ✅ **Fase 2** — slash **`/validar-fase2 <CompId> <slug>`**: captura stills
   (vídeo nos beats / carrossel = slides), 3 avaliações independentes (juiz de visão
   via `revisor-editorial` + 3 personas `general-purpose` + fact-check adversarial) →
   veredito PUBLICAR/AJUSTAR/REFAZER. Check de loop ⟨`estrutura:loop`⟩, render EN ⟨`i18n:i18n`⟩.
4. ✅ **Fase 3** — coletor `npm run analytics` + Excel `npm run performance`
   (`videos.xlsx`, catálogo auto-descoberto ⟕ `pecas.json`). Falta só **preencher**
   as métricas reais e a **calibração** (depois de ter ~15–20 peças com dados).
5. **Integrar ao `/publicar-dia`** — Fase 1 como gate antes do render; Fase 2 antes
   da publicação; gravar scoreA/B no JSON de performance ao publicar.

## Decisões em aberto (pra você bater o martelo)

- **Gate rígido ou consultivo?** Proposta: rígido só no hook (A1) e nas 2 regras;
  resto consultivo. (Evita travar produção por nota estética.)
- **Personas: 3 fixas (acima) ou incluir uma 4ª** específica do tema técnico?
- **Postiz expõe métricas reais?** Se não, assumimos entrada manual na Fase 3.
- **Onde mora a nota:** só no JSON de performance, ou também num comentário no topo
  da `Composition.tsx`? Proposta: só no JSON (não poluir o código).
```
