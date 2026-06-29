export const meta = {
  name: 'loop-pre-render',
  description:
    'Loop de engenharia PRÉ-render: produz roteiro→código→check e itera contra o gate da Fase 1 (scorecard estático) até passar — ou bater o teto —, roteando cada ajuste ao agent dono (roteirista/engenheiro). Não renderiza nem escolhe música (gates humanos vêm depois).',
  phases: [{ title: 'Roteiro' }, { title: 'Build' }, { title: 'Gate' }],
}

// ── Config ───────────────────────────────────────────────────────────────────
// Teto de iterações do loop de correção. Ao bater, entrega `capped:true` para
// revisão humana com os ajustes pendentes — NUNCA silencia o truncamento.
const MAX_ITER = 3

// ── Schemas (espelham .claude/commands/validar-fase1.md — fonte da verdade) ──
// Saída do engenheiro-remotion após implementar/corrigir a composição.
const BUILD_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['compId', 'tscOk', 'checkOk'],
  properties: {
    compId: {
      type: 'string',
      description:
        'ID base da composição registrada no Root.tsx (ex.: StoragePageVideo). NÃO o sufixo Reel.',
    },
    reelId: { type: 'string', description: 'ID da variante Reel, se houver (ex.: StoragePageVideoReel).' },
    slug: { type: 'string', description: 'slug kebab-case de saída para render (ex.: storage-page).' },
    tags: { type: 'array', items: { type: 'string' }, description: 'meta.tags declaradas no index.ts.' },
    locales: { type: 'array', items: { type: 'string' }, description: "['pt','en','es'] se i18n:i18n; senão ['pt']." },
    files: { type: 'array', items: { type: 'string' }, description: 'arquivos criados/editados.' },
    tscOk: { type: 'boolean', description: 'tsc --noEmit passou sem erros.' },
    checkOk: { type: 'boolean', description: 'npm run check (typecheck+lint+format) verde.' },
    errors: { type: 'array', items: { type: 'string' }, description: 'erros residuais, se houver.' },
    notes: { type: 'string' },
  },
}

const FASE1_ITEM = {
  type: 'object',
  additionalProperties: false,
  required: ['id', 'nota'],
  properties: {
    id: { type: 'string', description: 'A1..A6 / B1..B5.' },
    nota: { type: 'number', description: '0, 1 ou 2 (A1/hook usa 0-2; demais 0-1).' },
    obs: { type: 'string' },
  },
}
const FASE1_EIXO = {
  type: 'object',
  additionalProperties: false,
  required: ['itens'],
  properties: {
    score: { type: 'number' },
    itens: { type: 'array', items: FASE1_ITEM },
  },
}
// Scorecard estático da Fase 1 (revisor-editorial, Modo Fase 1).
const FASE1_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['comp', 'gate', 'ajustes'],
  properties: {
    comp: { type: 'string' },
    tags: { type: 'array', items: { type: 'string' } },
    audio: {
      type: 'string',
      enum: ['duas-faixas', 'faixa-unica', 'sem-audio', 'pendente'],
      description: "Modo de áudio detectado. Pré-sonoplasta normalmente 'pendente'/'sem-audio' — o item A6 (drop no downbeat) NÃO é bloqueante nesta fase.",
    },
    eixoA: FASE1_EIXO,
    eixoB: FASE1_EIXO,
    gate: {
      type: 'object',
      additionalProperties: false,
      required: ['passou'],
      properties: {
        passou: { type: 'boolean', description: 'Reprova só por: A1<2, OU B1=0, OU (i18n:i18n & B3=0). Áudio/A6 NÃO bloqueia aqui.' },
        motivo: { type: 'string' },
      },
    },
    ajustes: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['item', 'correcao', 'agent'],
        properties: {
          item: { type: 'string' },
          correcao: { type: 'string' },
          agent: { type: 'string', enum: ['roteirista', 'engenheiro-remotion', 'sonoplasta'] },
        },
      },
    },
  },
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function groupByAgent(ajustes) {
  const m = {}
  const list = ajustes || []
  for (let i = 0; i < list.length; i++) {
    const a = list[i]
    const k = a && a.agent ? a.agent : 'engenheiro-remotion'
    if (!m[k]) m[k] = []
    m[k].push(a)
  }
  return m
}
function fmtAjustes(list) {
  return (list || []).map((a) => `- [${a.item}] ${a.correcao}`).join('\n')
}

// ── Entrada ──────────────────────────────────────────────────────────────────
// Dois modos:
//   PRODUZIR  — args.brief (do condutor: padrão abstrato do analisar-reel OU linha do plano)
//   REVALIDAR — args.compId sem brief: pula roteiro+build inicial e vai direto ao gate
//               (re-valida + auto-corrige uma peça existente; usado também no dry-run de teste)
// O runtime entrega `args` como STRING JSON (não objeto). Normaliza.
const A = typeof args === 'string' ? JSON.parse(args) : args || {}
const brief = (A && A.brief) || ''
const existingId = A && A.compId

// Fail-safe: sem brief (produzir) E sem compId (revalidar) não há o que fazer.
// NUNCA cair em produção com brief vazio (senão o roteirista improvisa do plano).
if (!brief && !existingId) {
  return {
    error:
      'loop-pre-render exige args.brief (modo produzir) OU args.compId (modo revalidar). Nenhum recebido — abortando para não produzir de um brief vazio.',
    capped: true,
  }
}

let roteiro = ''
let build

if (existingId && !brief) {
  log(`Modo revalidação: ${existingId} (pula roteiro/build inicial)`)
  build = { compId: existingId, slug: (A && A.slug) || '', files: [] }
} else {
  phase('Roteiro')
  roteiro = await agent(brief, { agentType: 'roteirista' })
  if (!roteiro) return { error: 'roteirista não retornou roteiro', capped: true }

  phase('Build')
  build = await agent(
    `Implemente a composição Remotion a partir deste ROTEIRO, seguindo as 3 regras obrigatórias (i18n, ator único, identidade neon) e registrando no Root.tsx (4:5 + variante Reel com trilha por default). Deixe \`npm run check\` verde. Retorne o JSON com o compId base, slug, tags e status do check.\n\nROTEIRO:\n${roteiro}`,
    { agentType: 'engenheiro-remotion', schema: BUILD_SCHEMA }
  )
  if (!build) return { error: 'build inicial falhou', capped: true }
}

// ── Loop do gate (Fase 1) ────────────────────────────────────────────────────
phase('Gate')
let iter = 0
let f1 = null
while (iter < MAX_ITER) {
  f1 = await agent(
    `Rode a Fase 1 (scorecard estático, SEM render) sobre a composição ${build.compId}. Leia meta.tags + AudioTrack (se houver) e pontue o rubric condicional. Lembre: o áudio/A6 ainda NÃO existe nesta fase — não bloqueie por isso; o gate reprova só por A1<2, B1=0, ou (i18n:i18n & B3=0). Emita SÓ o JSON do scorecard.`,
    { agentType: 'revisor-editorial', schema: FASE1_SCHEMA }
  )
  if (f1 && f1.gate && f1.gate.passou) break

  const byAgent = groupByAgent(f1 && f1.ajustes)
  log(`Fase 1 reprovou (iter ${iter + 1}/${MAX_ITER}): ${(f1 && f1.gate && f1.gate.motivo) || 'ajustes pendentes'}`)

  // 1) ajustes de roteiro → roteirista revisa o roteiro
  if (byAgent['roteirista'] && byAgent['roteirista'].length) {
    roteiro = await agent(
      `Revise o ROTEIRO endereçando estes ajustes da Fase 1:\n${fmtAjustes(byAgent['roteirista'])}\n\nROTEIRO ATUAL:\n${roteiro || '(peça existente ' + build.compId + ' — leia o i18n.ts/cenas dela)'}`,
      { agentType: 'roteirista' }
    )
  }

  // 2) ajustes de código (engenheiro + eventuais de sonoplasta tratados como código) → engenheiro corrige
  const engFixes = (byAgent['engenheiro-remotion'] || []).concat(byAgent['sonoplasta'] || [])
  const next = await agent(
    `Aplique as correções da Fase 1 na composição ${build.compId} e deixe \`npm run check\` verde. Retorne o JSON atualizado.${roteiro ? '\n\nROTEIRO ATUALIZADO:\n' + roteiro : ''}\n\nAJUSTES:\n${fmtAjustes(engFixes.length ? engFixes : f1.ajustes)}`,
    { agentType: 'engenheiro-remotion', schema: BUILD_SCHEMA }
  )
  if (next) build = next
  iter++
}

const passou = !!(f1 && f1.gate && f1.gate.passou)
if (!passou) {
  log(`⚠️ Gate da Fase 1 NÃO passou em ${MAX_ITER} iterações — entregando para revisão humana com os ajustes pendentes.`)
}

return {
  compId: build.compId,
  reelId: build.reelId,
  slug: build.slug,
  tags: build.tags,
  locales: build.locales,
  files: build.files,
  scorecard: f1,
  passou,
  capped: !passou,
}
