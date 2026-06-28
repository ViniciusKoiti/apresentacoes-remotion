#!/usr/bin/env node
// Busca e BAIXA áudio Creative Commons do Freesound (apiv2) para usar como SFX
// ou cama de música nas apresentações. Foco do Freesound: efeitos sonoros e
// loops/samples — ótimo pra public/sfx/. Para faixas musicais completas o acervo
// é mais limitado; o pipeline preferencial de TRILHA segue sendo reusar/
// transformar → Incompetech → Suno (skill `gerar-musica`).
//
// ⚠️ Licença POR ARQUIVO (varia!): CC0 (sem atribuição), CC-BY e CC-BY-NC
//    (exigem creditar autor + link + licença). Este script grava CREDITS.md com a
//    licença de cada item — confira antes de publicar. CC-BY-NC = uso não
//    comercial; se o canal monetiza, evite esses.
//
// ⚠️ O que baixa: o PREVIEW HQ (mp3 ~128k) — basta um token simples. O arquivo
//    ORIGINAL em qualidade máxima exige OAuth2 (fluxo de usuário), fora do escopo
//    deste script. Para background/SFX o preview HQ costuma servir.
//
// Lê FREESOUND_API_KEY do .env. Pegue em https://freesound.org/apiv2/apply/.
//
// Uso:
//   npm run freesound -- "whoosh transition" --count 5
//   npm run freesound -- "crowd cheer stadium" --license cc0 --out public/sfx/copa
//   npm run freesound -- "ambient drone loop" --min-duration 20 --dry
//
// Flags:
//   "<query>"             termo de busca (posicional, obrigatório)
//   --count <N>           quantos baixar (default 5)
//   --out <dir>           saída (default: public/sfx/<slug>)
//   --license <l>         filtra licença: cc0 | by | by-nc  (default: qualquer)
//   --min-duration <s>    duração mínima em segundos
//   --max-duration <s>    duração máxima em segundos
//   --sort <s>            score | downloads | rating | created  (default score)
//   --page <N>            página de resultados (default 1)
//   --dry                só lista os hits (não baixa)

import { mkdir, writeFile, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadEnv } from './lib/postiz.mjs';

loadEnv();
const API_KEY = process.env.FREESOUND_API_KEY;
if (!API_KEY || API_KEY === 'COLE_SUA_CHAVE_AQUI') {
  console.error('✗ FREESOUND_API_KEY ausente no .env (pegue em https://freesound.org/apiv2/apply/).');
  process.exit(1);
}

// ── parse de argumentos ──────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const positionals = [];
const opts = { count: 5, out: null, license: null, minDur: 0, maxDur: 0, sort: 'score', page: 1, dry: false };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--count') opts.count = Number(argv[++i]);
  else if (a === '--out') opts.out = argv[++i];
  else if (a === '--license') opts.license = argv[++i];
  else if (a === '--min-duration') opts.minDur = Number(argv[++i]);
  else if (a === '--max-duration') opts.maxDur = Number(argv[++i]);
  else if (a === '--sort') opts.sort = argv[++i];
  else if (a === '--page') opts.page = Number(argv[++i]);
  else if (a === '--dry') opts.dry = true;
  else if (a.startsWith('--')) { console.error(`✗ Flag desconhecida: ${a}`); process.exit(1); }
  else positionals.push(a);
}

const query = positionals.join(' ').trim();
if (!query) {
  console.error('✗ Faltou a query. ex.: npm run freesound -- "whoosh transition" --count 5');
  process.exit(1);
}

const count = Math.max(1, opts.count || 5);
const slug = query.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const outDir = opts.out || join('public', 'sfx', slug);

// Mapeia o atalho de licença para o token do campo `license` do Freesound.
const LICENSE_FILTER = {
  cc0: 'license:"Creative Commons 0"',
  by: 'license:"Attribution"',
  'by-nc': 'license:"Attribution NonCommercial"',
};

// Ordenação aceita pela API.
const SORT = { score: 'score', downloads: 'downloads_desc', rating: 'rating_desc', created: 'created_desc' };

// ── chamada à API ────────────────────────────────────────────────────────────
const BASE = 'https://freesound.org/apiv2/search/text/';

function buildUrl() {
  const filters = [];
  if (opts.license) {
    const f = LICENSE_FILTER[opts.license];
    if (!f) { console.error(`✗ --license inválido: ${opts.license} (use cc0 | by | by-nc)`); process.exit(1); }
    filters.push(f);
  }
  if (opts.minDur || opts.maxDur) {
    const lo = opts.minDur || 0;
    const hi = opts.maxDur || '*';
    filters.push(`duration:[${lo} TO ${hi}]`);
  }
  const p = new URLSearchParams({
    query,
    page: String(opts.page),
    page_size: String(Math.min(150, count)),
    sort: SORT[opts.sort] || 'score',
    fields: 'id,name,username,license,duration,previews',
    token: API_KEY,
  });
  if (filters.length) p.set('filter', filters.join(' '));
  return `${BASE}?${p.toString()}`;
}

async function search() {
  const res = await fetch(buildUrl());
  if (res.status === 401 || res.status === 403) throw new Error('token inválido/sem permissão (HTTP ' + res.status + ').');
  if (res.status === 429) throw new Error('rate limit excedido (HTTP 429). Tente mais tarde.');
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

async function download(url, dest) {
  // o preview já vem assinado; mas mandar o token não atrapalha
  const res = await fetch(url, { headers: { Authorization: `Token ${API_KEY}` } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

// ── execução ─────────────────────────────────────────────────────────────────
console.log(`▶ Freesound: "${query}"${opts.license ? ` [${opts.license}]` : ''} → ${outDir}\n`);
const data = await search();
const hits = (data.results || []).slice(0, count);
if (!hits.length) { console.error('✗ Nenhum resultado. Ajuste query/licença/duração.'); process.exit(1); }
console.log(`  ${hits.length} resultado(s) de ${data.count} disponíveis.\n`);

if (opts.dry) {
  for (const h of hits) {
    console.log(`  • #${h.id}  "${h.name}"  by ${h.username}  [${h.license.split('/').slice(-3, -1).join('/')}]  ${h.duration?.toFixed(1)}s`);
    console.log(`    https://freesound.org/s/${h.id}/`);
  }
  console.log('\n(--dry: nada baixado.)');
  process.exit(0);
}

await mkdir(join(ROOT, outDir), { recursive: true });
const creditsPath = join(ROOT, outDir, 'CREDITS.md');
if (!existsSync(creditsPath)) {
  await writeFile(creditsPath, `# Créditos — Freesound (Creative Commons)\n\nCC-BY/CC-BY-NC exigem creditar autor + link + licença. CC0 não exige.\nCC-BY-NC = só uso NÃO comercial — verifique antes de monetizar.\n\n`);
}

let ok = 0;
for (const h of hits) {
  const url = h.previews?.['preview-hq-mp3'] || h.previews?.['preview-lq-mp3'];
  if (!url) { console.log(`  ⚠️  #${h.id} sem preview — pulando.`); continue; }
  const file = `${slug}-${h.id}.mp3`;
  const dest = join(ROOT, outDir, file);
  try {
    const bytes = await download(url, dest);
    await appendFile(creditsPath, `- \`${file}\` — "${h.name}" by **${h.username}** · ${h.license} · https://freesound.org/s/${h.id}/\n`);
    console.log(`  ↓ ${file}  (${(bytes / 1024 / 1024).toFixed(2)} MB, ${h.duration?.toFixed(1)}s, ${h.license.split('/').slice(-3, -1).join('/')})`);
    ok++;
  } catch (e) {
    console.log(`  ⚠️  #${h.id}: ${e.message}`);
  }
}

console.log(`\n✓ ${ok}/${hits.length} baixado(s) em ${outDir}`);
console.log(`  Créditos (com licença por arquivo) em ${join(outDir, 'CREDITS.md')}.`);
console.log(`  Preview HQ = mp3 128k. Original em qualidade máxima → OAuth2 (não coberto).`);
