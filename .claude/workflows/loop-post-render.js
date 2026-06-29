export const meta = {
  name: 'loop-post-render',
  description:
    'Loop de engenharia PÓS-render: renderiza a composição e roda a Fase 2 (juiz de visão + 3 personas + fact-check adversarial em PARALELO), sintetiza o veredito e itera até PUBLICAR — ou bater o teto. Roda DEPOIS dos gates humanos (música escolhida + render aprovado).',
  phases: [{ title: 'Render' }, { title: 'QA' }, { title: 'Síntese' }],
}

// ── Config ───────────────────────────────────────────────────────────────────
// Teto baixo: render é caro. Ao bater, entrega capped:true p/ revisão humana.
const MAX_ITER = 2

// ── Schemas ──────────────────────────────────────────────────────────────────
// Juiz de visão (revisor-editorial, Modo inspeção) — por still.
const VISAO_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['stills'],
  properties: {
    stills: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['frame', 'legivel', 'hook_punch'],
        properties: {
          frame: { type: 'number' },
          legivel: { type: 'boolean' },
          tofu_emoji: { type: 'boolean', description: 'há emoji/tofu (□) on-screen?' },
          overflow: { type: 'boolean', description: 'texto estourou o container?' },
          hook_punch: { type: 'number', description: '0-2: força do hook no frame (só relevante no frame 0).' },
          glow_fere: { type: 'boolean', description: 'glow neon ferindo a legibilidade?' },
          loop_casa: { type: 'boolean', description: 'só p/ estrutura:loop — último frame casa com o 0?' },
          frame_final_desbotou: { type: 'boolean' },
          obs: { type: 'string' },
        },
      },
    },
  },
}

// Persona (general-purpose) — uma lente.
const PERSONA_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['nota', 'motivo'],
  properties: {
    persona: { type: 'string' },
    para_rolar: { type: 'boolean', description: 'pararia de rolar no frame 0?' },
    salvaria: { type: 'boolean' },
    aprendi: { type: 'boolean', description: 'aprendeu algo concreto/salvável?' },
    nota: { type: 'number', description: '0-2.' },
    motivo: { type: 'string' },
  },
}

// Fact-check adversarial (general-purpose) — tenta REFUTAR cada claim.
const FACT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['claims'],
  properties: {
    claims: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['claim', 'refutado', 'severidade'],
        properties: {
          claim: { type: 'string' },
          refutado: { type: 'boolean', description: 'default cético: true se não confirmar.' },
          evidencia: { type: 'string' },
          severidade: { type: 'string', enum: ['alta', 'media', 'baixa'] },
        },
      },
    },
  },
}

// Veredito sintetizado (revisor-editorial) — espelha validar-fase2.md.
const FASE2_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['comp', 'veredito', 'ajustes'],
  properties: {
    comp: { type: 'string' },
    veredito: { type: 'string', enum: ['PUBLICAR', 'AJUSTAR', 'REFAZER'] },
    motivo: { type: 'string' },
    stills: { type: 'array', items: { type: 'string' } },
    ajustes: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['item', 'correcao', 'agent'],
        properties: {
          item: { type: 'string' },
          frame: { type: 'number' },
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
  return (list || []).map((a) => `- [${a.item}${a.frame != null ? ' @f' + a.frame : ''}] ${a.correcao}`).join('\n')
}

// ── Entrada ──────────────────────────────────────────────────────────────────
// O runtime entrega `args` como STRING JSON (não objeto). Normaliza.
const A = typeof args === 'string' ? JSON.parse(args) : args || {}
const compId = A && A.compId
const slug = (A && A.slug) || (compId || 'peca').toLowerCase()
const locales = (A && A.locales) || ['pt']
if (!compId) return { error: 'loop-post-render exige args.compId', capped: true }

const stillsDir = `out/_qa/${slug}/`

let iter = 0
let veredito = 'REFAZER'
let synth = null

while (iter < MAX_ITER) {
  // ── Render (deliverable; já aprovado pelo humano antes deste workflow) ──────
  phase('Render')
  await agent(
    `Renderize a composição ${compId} (slug ${slug}) usando a sintaxe POSICIONAL correta (ID e saída como argumentos posicionais) e \`--browser-executable=/usr/bin/chromium-browser\` — siga a skill renderizar / scripts/render-i18n.sh / render-carousel.sh conforme o formato. Idiomas: ${locales.join(' ')}. Reporte os caminhos de saída.`,
    { agentType: 'general-purpose', phase: 'Render' }
  )

  // ── Captura de stills de QA (barata) p/ os juízes lerem por visão ───────────
  phase('QA')
  await agent(
    `Capture os stills de QA da composição ${compId} em ${stillsDir} usando 'npx remotion still' (sintaxe posicional + --browser-executable=/usr/bin/chromium-browser) nos frames-chave: 0 (hook), 45 (~1,5s, gate de distribuição), o frame da virada/drop e o do CTA (veja o mapa de cenas no CLAUDE.md). Se a peça for estrutura:loop, capture TAMBÉM o último frame (durationInFrames-1). Se i18n:i18n, recapture o frame 45 com --props='{"locale":"en"}'. Apenas capture e liste os caminhos — não avalie.`,
    { agentType: 'general-purpose', phase: 'QA' }
  )

  // ── Fan-out paralelo: visão + 3 personas + fact-check (lentes distintas) ────
  const results = await parallel([
    () =>
      agent(
        `Juiz de visão (Modo inspeção): leia os PNGs em ${stillsDir} (via Read — você os vê) e o mapa de cenas de ${compId}. Por still, emita {frame, legivel, tofu_emoji, overflow, hook_punch, glow_fere, obs}; se estrutura:loop, inclua {loop_casa, frame_final_desbotou} comparando o frame 0 com o último. Reprove tofu/emoji on-screen, overflow de texto e glow ferindo leitura.`,
        { agentType: 'revisor-editorial', phase: 'QA', schema: VISAO_SCHEMA }
      ),
    () =>
      agent(
        `Você é a persona "scroller distraído" do Instagram. Veja o still do frame 0 (e o do frame 45) em ${stillsDir}. No frame 0 você PARA de rolar? Por quê? Responda {persona:"scroller", para_rolar, salvaria, aprendi, nota:0-2, motivo}.`,
        { agentType: 'general-purpose', phase: 'QA', schema: PERSONA_SCHEMA }
      ),
    () =>
      agent(
        `Você é a persona "dev cético". Veja os stills em ${stillsDir}. Isso te ensina algo concreto/salvável ou é raso? Responda {persona:"dev", para_rolar, salvaria, aprendi, nota:0-2, motivo}.`,
        { agentType: 'general-purpose', phase: 'QA', schema: PERSONA_SCHEMA }
      ),
    () =>
      agent(
        `Você é a persona "recrutador/lead técnico no LinkedIn". Veja os stills em ${stillsDir}. Você salvaria/compartilharia? Parece autoridade? Responda {persona:"recrutador", para_rolar, salvaria, aprendi, nota:0-2, motivo}.`,
        { agentType: 'general-purpose', phase: 'QA', schema: PERSONA_SCHEMA }
      ),
    () =>
      agent(
        `Fact-check técnico ADVERSARIAL de ${compId}: leia as claims de engenharia no i18n.ts/cenas e TENTE refutar cada uma (default cético: refutado:true se não confirmar). Por claim: {claim, refutado, evidencia, severidade:alta|media|baixa}.`,
        { agentType: 'general-purpose', phase: 'QA', schema: FACT_SCHEMA }
      ),
  ])
  const [visao, persScroller, persDev, persRecr, fact] = results

  // ── Síntese do veredito (revisor-editorial agrega; regras da Fase 2) ────────
  phase('Síntese')
  synth = await agent(
    `Sintetize o VEREDITO da Fase 2 de ${compId} a partir destes resultados independentes.\n\n` +
      `VISÃO: ${JSON.stringify(visao)}\n` +
      `PERSONAS: ${JSON.stringify([persScroller, persDev, persRecr].filter(Boolean))}\n` +
      `FACT-CHECK: ${JSON.stringify(fact)}\n\n` +
      `REGRAS DE AGREGAÇÃO:\n` +
      `- REFAZER se: qualquer claim de severidade ALTA refutado, OU hook_punch=0 no frame 0, OU tofu/overflow em qualquer still, OU (estrutura:loop e loop_casa=false).\n` +
      `- AJUSTAR se: itens parciais (nota 1 / observações menores), sem nenhum gatilho de REFAZER.\n` +
      `- PUBLICAR se: limpo nos dois eixos.\n` +
      `Emita SÓ o JSON {comp, veredito, motivo, stills, ajustes:[{item,frame,correcao,agent}]}. Liste os stills de ${stillsDir}.`,
    { agentType: 'revisor-editorial', schema: FASE2_SCHEMA }
  )
  veredito = (synth && synth.veredito) || 'REFAZER'
  log(`Fase 2 (iter ${iter + 1}/${MAX_ITER}): veredito ${veredito}`)
  if (veredito === 'PUBLICAR') break

  // ── Roteamento das correções ao agent dono ─────────────────────────────────
  // SEQUENCIAL de propósito: o engenheiro escreve em src/ — evita escrita
  // concorrente de dois agents no mesmo arquivo.
  const byAgent = groupByAgent(synth && synth.ajustes)
  const agentsToRun = Object.keys(byAgent)
  for (let i = 0; i < agentsToRun.length; i++) {
    const ag = agentsToRun[i]
    await agent(
      `Corrija (pós-render, Fase 2) na composição ${compId}:\n${fmtAjustes(byAgent[ag])}`,
      { agentType: ag }
    )
  }
  iter++
}

const ok = veredito === 'PUBLICAR'
if (!ok) {
  log(`⚠️ Fase 2 não chegou a PUBLICAR em ${MAX_ITER} iterações (veredito ${veredito}) — revisão humana.`)
}

return {
  compId,
  slug,
  veredito,
  stills: (synth && synth.stills) || [],
  ajustes: (synth && synth.ajustes) || [],
  capped: !ok,
}
