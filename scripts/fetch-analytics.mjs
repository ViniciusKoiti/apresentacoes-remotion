#!/usr/bin/env node
// Coleta analytics dos canais conectados no Postiz self-host (Fase 3 do fluxo
// de validação — ver docs/fluxo-validacao-videos.md).
//
// IMPORTANTE — limite da API: o endpoint GET /analytics/{integration} retorna
// séries temporais NO NÍVEL DO CANAL (followers, impressions, engagement por
// dia), NÃO métricas por post individual. Logo este script tira um SNAPSHOT do
// canal; a atribuição a uma peça específica é aproximada (publicamos staggered,
// então o salto de impressões no dia da publicação é majoritariamente a peça).
// Números exatos por post (saves/views de UMA peça) = entrada manual.
//
// Lê POSTIZ_API_KEY e POSTIZ_API_URL do .env. Base: <POSTIZ_API_URL>/api/public/v1.
//
// Uso:
//   node scripts/fetch-analytics.mjs --list                 lista canais + ids
//   node scripts/fetch-analytics.mjs --days 30              snapshot de TODOS os canais
//   node scripts/fetch-analytics.mjs --channel instagram --days 7
//   node scripts/fetch-analytics.mjs --days 30 --json       grava snapshot em docs/performance/
//
// Flags:
//   --list                lista canais conectados (id = path param do analytics)
//   --channel <ident|id>  filtra um canal (identifier ou id); default: todos
//   --days <N>            janela de lookback (7|30|90…); default: 30
//   --json               grava docs/performance/snapshot-<data>.json além de imprimir
//   --date <YYYY-MM-DD>   carimbo do snapshot (default: hoje passado por quem chama)

import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT, createPostiz } from './lib/postiz.mjs';

const { api } = createPostiz();

// ── parse de argumentos ───────────────────────────────────────────────────
function parseArgs(argv) {
  const out = { days: '30' };
  for (let i = 0; i < argv.length; i++) {
    const next = () => argv[++i];
    switch (argv[i]) {
      case '--list': out.list = true; break;
      case '--channel': out.channel = next(); break;
      case '--days': out.days = next(); break;
      case '--json': out.json = true; break;
      case '--date': out.date = next(); break;
      default:
        console.error(`✗ Flag desconhecida: ${argv[i]}`);
        process.exit(1);
    }
  }
  return out;
}
const args = parseArgs(process.argv.slice(2));
if (!args.date) args.date = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

// Último ponto de cada métrica + variação reportada pela API.
function summarize(metrics) {
  if (!Array.isArray(metrics)) return [];
  return metrics.map((m) => {
    const series = Array.isArray(m.data) ? m.data : [];
    const last = series[series.length - 1] || {};
    return {
      label: m.label,
      total: last.total ?? null,
      date: last.date ?? null,
      percentageChange: m.percentageChange ?? null,
    };
  });
}

async function main() {
  const integrations = await api('/integrations');

  if (args.list) {
    console.log('Canais conectados (id = path param do /analytics):\n');
    for (const it of integrations) {
      console.log(`  • ${it.name}  —  identifier: ${it.identifier}   id: ${it.id}${it.disabled ? '   (DESABILITADO)' : ''}`);
    }
    return;
  }

  const targets = args.channel
    ? integrations.filter((it) => it.identifier === args.channel || it.id === args.channel)
    : integrations.filter((it) => !it.disabled);

  if (!targets.length) {
    throw new Error(args.channel ? `Canal "${args.channel}" não encontrado (rode --list).` : 'Nenhum canal ativo.');
  }

  const snapshot = { capturado: args.date || null, days: Number(args.days), canais: [] };

  for (const it of targets) {
    process.stdout.write(`\n📊 ${it.name} (${it.identifier}) — últimos ${args.days}d\n`);
    let metrics;
    try {
      metrics = await api(`/analytics/${it.id}?date=${encodeURIComponent(args.days)}`);
    } catch (e) {
      console.log(`   ⚠️  ${e.message}`);
      snapshot.canais.push({ identifier: it.identifier, id: it.id, erro: e.message });
      continue;
    }
    const rows = summarize(metrics);
    if (!rows.length) {
      console.log('   (sem dados — a plataforma pode restringir analytics por janela/verificação)');
    }
    for (const r of rows) {
      const pct = r.percentageChange == null ? '' : `  (${r.percentageChange >= 0 ? '+' : ''}${r.percentageChange}%)`;
      console.log(`   ${String(r.label).padEnd(16)} ${String(r.total ?? '—').padStart(10)}${pct}   @${r.date ?? '—'}`);
    }
    snapshot.canais.push({ identifier: it.identifier, id: it.id, metrics: rows });
  }

  if (args.json) {
    const dir = resolve(ROOT, 'docs/performance');
    mkdirSync(dir, { recursive: true });
    const stamp = args.date || 'snapshot';
    const out = resolve(dir, `snapshot-${stamp}.json`);
    writeFileSync(out, JSON.stringify(snapshot, null, 2) + '\n');
    console.log(`\n💾 snapshot salvo em ${out.replace(ROOT + '/', '')}`);
  }
}

main().catch((e) => {
  console.error(`\n✗ ${e.message}`);
  process.exit(1);
});
