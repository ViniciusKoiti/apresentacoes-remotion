---
description: Motor de produção com FEEDBACK FECHADO — produz, valida (Fase 1/2), roteia a correção ao agent dono e revalida até o gate passar. Entrada unificada (referência OU dia do plano); autonomia supervisionada (para nos gates humanos de música, render e publish).
argument-hint: <link/mp4 de referência | "dia N" | CompId> (ex.: /loop-engenheiro https://instagram.com/p/XXXX/ · /loop-engenheiro dia 5 · /loop-engenheiro StoragePageVideo)
---

Você é o **condutor** do loop de engenharia. O peso (loops de feedback, fan-out)
vive em dois Workflows multi-agente; você só normaliza a entrada, dispara cada
Workflow e **para nos gates humanos**. Plano de referência:
`~/.claude/plans/declarative-sniffing-parrot.md`.

**Regras de ouro (autonomia supervisionada):**
- **Nunca** renderize caro nem publique sem o humano aprovar.
- Os Workflows são **opt-in** (consomem tokens) — você dispara via a ferramenta
  Workflow. Reporte o custo/resultado de cada um antes de seguir.
- Ao bater o teto de iterações (`capped:true`), **não finja sucesso** — entregue
  os ajustes pendentes para revisão humana.

---

## Passo 0 — Classificar a entrada `$ARGUMENTS` e montar o BRIEF

Decida a porta e construa o `brief` (o insumo do roteirista):

- **Porta A — referência** (`$ARGUMENTS` é um link do Instagram ou caminho `.mp4`):
  invoque a skill **`analisar-reel`** com esse argumento. Pegue da análise o
  **padrão abstrato + elementos adaptáveis + lista do que NÃO copiar** e o tema
  do canal, e monte um `brief` para o roteirista deixando explícito: *"inspirado
  no MECANISMO, não no conteúdo; assunto/texto/personagem/visual/payoff são
  originais do canal; não reproduza o vídeo-fonte"*. Se o tema do canal não
  estiver claro, **pergunte ao humano** antes de seguir.
- **Porta B — dia do plano** (`$ARGUMENTS` começa com "dia N" / é um número):
  localize a **linha do Dia N** em `docs/plano-conteudo-*.md` (tema, hook, ator
  sugerido, formato). Se não existir, pare e avise. O `brief` é essa linha +
  referência canônica (`vector-db-performance`).
- **Porta C — revalidar peça existente** (`$ARGUMENTS` é um CompId já registrado
  em `Root.tsx`): pule o roteiro/build inicial — você vai rodar o Workflow 1 em
  **modo revalidação** (passa `compId`, sem `brief`).

---

## Passo 1 — WORKFLOW 1 (pré-render, autônomo)

Dispare o Workflow `loop-pre-render`:

- Porta A/B: `Workflow({ name: 'loop-pre-render', args: { brief: '<brief>' } })`
- Porta C: `Workflow({ name: 'loop-pre-render', args: { compId: '<CompId>', slug: '<slug>' } })`

Ele roda **roteirista → engenheiro → check → Fase 1** e **itera sozinho** contra
o gate (A1 hook / B1 ator / B3 i18n — todos não-áudio; `A6`/drop fica para
depois da música), roteando cada ajuste ao agent dono, até passar ou bater
`MAX_ITER=3`.

Quando voltar, **reporte ao humano**: `compId`, `slug`, `tags`, se `passou`, e —
se `capped` — os ajustes pendentes. Se `capped:true`, **pare aqui** e peça
direção humana (não avance para música/render).

---

## Passo 2 — GATE HUMANO 1 (música + aprovação de render)

Só se o Workflow 1 passou no gate:

1. **Áudio** — agent `sonoplasta`: monte o `AudioTrack` de duas faixas
   sincronizado por RMS. Ele **DEVE pedir ao humano para ouvir e escolher** as
   candidatas — essa decisão **não é sua**. Aguarde a escolha.
2. (Opcional, recomendado) rode `/validar-fase1 <CompId>` de novo agora que o
   áudio existe, para o item `A6` (drop no downbeat) entrar no scorecard.
3. **Peça aprovação explícita do humano** para gastar o render caro. **Não
   prossiga** sem o "pode renderizar".

---

## Passo 3 — WORKFLOW 2 (pós-render, autônomo)

Após o humano aprovar, dispare:

`Workflow({ name: 'loop-post-render', args: { compId, slug, tags, locales } })`
(`locales` = `['pt','en','es']` se `i18n:i18n`, senão `['pt']`.)

Ele **renderiza → Fase 2** (juiz de visão + 3 personas + fact-check adversarial
em paralelo) → **sintetiza o veredito** e itera até `PUBLICAR` ou bater
`MAX_ITER=2`.

Quando voltar, **reporte**: `veredito`, os `stills` de QA (mostre-os) e, se
`AJUSTAR/REFAZER` com `capped`, os ajustes pendentes. Se não chegou a
`PUBLICAR`, **pare** e peça direção humana.

---

## Passo 4 — GATE HUMANO 2 (publicação)

Só com veredito `PUBLICAR`:

- **Peças irmãs** (se ainda não feitas): dispare em paralelo `copywriter-linkedin`
  (legenda + enquete) e `designer-carrossel` (carrossel-PDF, ângulo deslocado).
- **Peça aprovação do humano para publicar.** Com o ok, guie a publicação via
  `node scripts/publish-postiz.mjs` (default `--when draft`; só `--when now`/data
  com confirmação explícita; respeite o limite de 90 req/h e publique
  **staggered** vídeo × carrossel).

Ao final, entregue um **checklist**: o que ficou pronto, o que foi auto-corrigido
em cada loop (quantas iterações), e o que ainda depende de decisão humana.
