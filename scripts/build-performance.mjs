#!/usr/bin/env node
// Fase 3 do fluxo de validação — gera um Excel dos vídeos para análise.
// Ver docs/fluxo-validacao-videos.md.
//
// O catálogo é AUTO-DESCOBERTO de `meta.tags` (src/presentations/*/index.ts) —
// você nunca lista vídeo na mão. As MÉTRICAS (predição scoreA/B + resultado real
// views/saves/comments) ficam em docs/performance/pecas.json, keyed por CompId;
// o Excel é catálogo ⟕ métricas. Na 1ª rodada, semeia o pecas.json como template
// (entradas vazias por vídeo) para você preencher.
//
//   npm run performance        # gera docs/performance/videos.xlsx
//
// Fontes de número real (preencher pecas.json): `npm run analytics --json`
// (snapshot do canal) ou entrada manual. O endpoint do Postiz é por CANAL/dia,
// não por post — ver nota na Fase 3 do doc.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeXlsx } from './lib/xlsx.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PERF_DIR = resolve(ROOT, 'docs/performance');
const PECAS = resolve(PERF_DIR, 'pecas.json');
const OUT = resolve(PERF_DIR, 'videos.xlsx');

// ── 1. descobrir o catálogo das metas ──────────────────────────────────────
function tagVal(tags, dim) {
  const hit = tags.find((t) => t.startsWith(`${dim}:`));
  return hit ? hit.slice(dim.length + 1) : '';
}

function discoverCatalog() {
  const presDir = resolve(ROOT, 'src/presentations');
  const out = [];
  for (const name of readdirSync(presDir)) {
    const idx = resolve(presDir, name, 'index.ts');
    if (!existsSync(idx)) continue;
    const src = readFileSync(idx, 'utf8');
    // Cada `export const xMeta = { ... }` é um bloco; pegamos os que têm tags.
    for (const block of src.split('export const').slice(1)) {
      if (!/satisfies FormatTag/.test(block)) continue;
      const id = block.match(/id:\s*'([^']+)'/)?.[1];
      if (!id) continue;
      const fps = Number(block.match(/fps:\s*(\d+)/)?.[1] || 30);
      const dur = Number(block.match(/durationInFrames:\s*(\d+)/)?.[1] || 0);
      const tagsRaw = block.match(/tags:\s*\[([\s\S]*?)\]\s*satisfies/)?.[1] || '';
      const tags = [...tagsRaw.matchAll(/'([^']+)'/g)].map((m) => m[1]);
      out.push({
        id,
        apresentacao: name,
        formato: tagVal(tags, 'formato'),
        serie: tagVal(tags, 'serie'),
        i18n: tagVal(tags, 'i18n'),
        estrutura: tags.filter((t) => t.startsWith('estrutura:')).map((t) => t.slice(10)).join(' · '),
        par: tagVal(tags, 'par'),
        duracaoS: dur && fps ? +(dur / fps).toFixed(1) : '',
      });
    }
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

// ── 2. métricas por peça (pecas.json) ───────────────────────────────────────
const EMPTY = {
  publicado: '',
  plataforma: '',
  scoreA: null,
  scoreB: null,
  impressoes: null,
  saves: null,
  comments: null,
  fonte: '',
  obs: '',
};

function loadOrSeedPecas(catalog) {
  mkdirSync(PERF_DIR, { recursive: true });
  let pecas = {};
  if (existsSync(PECAS)) {
    pecas = JSON.parse(readFileSync(PECAS, 'utf8'));
  }
  // Garante uma entrada por CompId do catálogo (sem apagar o que já existe).
  let added = 0;
  for (const c of catalog) {
    if (!pecas[c.id]) {
      pecas[c.id] = { ...EMPTY };
      added++;
    }
  }
  if (added) {
    writeFileSync(PECAS, JSON.stringify(pecas, null, 2) + '\n');
    console.log(`  ${existsSync(PECAS) ? '↻' : '+'} pecas.json: ${added} entrada(s) nova(s) para preencher`);
  }
  return pecas;
}

// ── 3. snapshot mais recente do canal (contexto, aba separada) ──────────────
function latestSnapshot() {
  if (!existsSync(PERF_DIR)) return null;
  const snaps = readdirSync(PERF_DIR).filter((f) => /^snapshot-.*\.json$/.test(f)).sort();
  if (!snaps.length) return null;
  return JSON.parse(readFileSync(resolve(PERF_DIR, snaps[snaps.length - 1]), 'utf8'));
}

// ── montar e escrever ───────────────────────────────────────────────────────
const catalog = discoverCatalog();
const pecas = loadOrSeedPecas(catalog);

const HEAD = [
  'Comp', 'Apresentação', 'Formato', 'Série', 'i18n', 'Estrutura', 'Par',
  'Duração (s)', 'scoreA', 'scoreB', 'Publicado', 'Plataforma',
  'Impressões/Views', 'Saves', 'Comentários', 'Fonte', 'Obs',
];
const rows = [HEAD];
for (const c of catalog) {
  const m = pecas[c.id] || EMPTY;
  rows.push([
    c.id, c.apresentacao, c.formato, c.serie, c.i18n, c.estrutura, c.par,
    c.duracaoS, m.scoreA, m.scoreB, m.publicado, m.plataforma,
    m.impressoes, m.saves, m.comments, m.fonte, m.obs,
  ]);
}

const sheets = [{ name: 'Vídeos', rows }];

const snap = latestSnapshot();
if (snap) {
  const sRows = [['Canal', 'Métrica', 'Total', 'Data', 'Δ%']];
  for (const ch of snap.canais || []) {
    for (const mt of ch.metrics || []) {
      sRows.push([ch.identifier, mt.label, mt.total ?? '', mt.date ?? '', mt.percentageChange ?? '']);
    }
    if (!(ch.metrics || []).length) sRows.push([ch.identifier, ch.erro || '(sem dados)', '', '', '']);
  }
  sheets.push({ name: 'Snapshots', rows: sRows });
}

writeXlsx(OUT, sheets);
console.log(`✓ ${catalog.length} vídeos → ${OUT.replace(ROOT + '/', '')}${snap ? ' (+ aba Snapshots)' : ''}`);
console.log(`  preencha as métricas reais em ${PECAS.replace(ROOT + '/', '')} e rode de novo.`);
