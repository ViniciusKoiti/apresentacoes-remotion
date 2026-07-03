#!/usr/bin/env node
// Busca e BAIXA assets royalty-free do Pixabay (imagens agora; vídeos/b-roll
// preparado) para usar como fundo/recurso visual nas apresentações Remotion.
//
// Por que baixar (e não hotlink): a licença da API exige (1) creditar a origem
// quando exibir resultados e (2) servir os arquivos do SEU servidor — as URLs do
// Pixabay expiram em ~24h. Então este script baixa pra public/ e escreve um
// CREDITS.md com autor + link de cada asset (cole na descrição do post).
//
// ⚠️ A API do Pixabay cobre IMAGENS e VÍDEOS — NÃO tem endpoint de música.
//    Para áudio, siga o pipeline do projeto (reusar/transformar → Incompetech →
//    Suno; skill `gerar-musica`). Pixabay Music só por download manual do site.
//
// Lê PIXABAY_API_KEY do .env. Pega sua chave em https://pixabay.com/api/docs/.
//
// Uso:
//   npm run pixabay -- images "maracana stadium crowd" --count 5
//   npm run pixabay -- images "data center servers" --orientation horizontal --out public/images/copa
//   npm run pixabay -- videos "stadium night" --count 3        # b-roll (preparado)
//
// Flags:
//   <tipo>                images | videos  (posicional, obrigatório)
//   "<query>"             termo de busca   (posicional; ≤100 chars)
//   --count <N>           quantos baixar (3–200; default 5)
//   --out <dir>           diretório de saída (default: public/images/<slug> ou public/footage/<slug>)
//   --orientation <o>     horizontal | vertical | all  (default all)
//   --min-width <N>       largura mínima (imagens)
//   --order <o>           popular | latest  (default popular)
//   --lang <code>         idioma da busca (pt, en, es…; default pt)
//   --safe               só conteúdo seguro (safesearch=true)
//   --page <N>            página de resultados (default 1)
//   --dry                só lista os hits (não baixa)

import { mkdir, writeFile, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadEnv } from './lib/postiz.mjs';

loadEnv();
const API_KEY = process.env.PIXABAY_API_KEY;
if (!API_KEY || API_KEY === 'COLE_SUA_CHAVE_AQUI') {
  console.error('✗ PIXABAY_API_KEY ausente no .env (pegue em https://pixabay.com/api/docs/).');
  process.exit(1);
}

// ── parse de argumentos (posicionais + flags, estilo gen-music.mjs) ─────────
const argv = process.argv.slice(2);
const positionals = [];
const opts = {
  count: 5,
  orientation: 'all',
  order: 'popular',
  lang: 'pt',
  safe: false,
  page: 1,
  dry: false,
  minWidth: 0,
  out: null,
};
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--count') opts.count = Number(argv[++i]);
  else if (a === '--out') opts.out = argv[++i];
  else if (a === '--orientation') opts.orientation = argv[++i];
  else if (a === '--min-width') opts.minWidth = Number(argv[++i]);
  else if (a === '--order') opts.order = argv[++i];
  else if (a === '--lang') opts.lang = argv[++i];
  else if (a === '--page') opts.page = Number(argv[++i]);
  else if (a === '--safe') opts.safe = true;
  else if (a === '--dry') opts.dry = true;
  else if (a.startsWith('--')) { console.error(`✗ Flag desconhecida: ${a}`); process.exit(1); }
  else positionals.push(a);
}

const [type, query] = positionals;
if (type !== 'images' && type !== 'videos') {
  console.error('✗ Primeiro argumento deve ser "images" ou "videos".');
  console.error('  ex.: npm run pixabay -- images "maracana stadium crowd" --count 5');
  process.exit(1);
}
if (!query) { console.error('✗ Faltou a query de busca.'); process.exit(1); }
if (query.length > 100) { console.error('✗ Query excede 100 caracteres (limite da API).'); process.exit(1); }

const count = Math.max(1, opts.count || 5); // quantos BAIXAR
const perPage = Math.min(200, Math.max(3, count)); // API exige per_page 3–200
const slug = query.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const outDir = opts.out || join('public', type === 'images' ? 'images' : 'footage', slug);

// ── chamada à API ───────────────────────────────────────────────────────────
const BASE = type === 'images' ? 'https://pixabay.com/api/' : 'https://pixabay.com/api/videos/';

function buildUrl() {
  const p = new URLSearchParams({
    key: API_KEY,
    q: query,
    per_page: String(perPage),
    page: String(opts.page),
    order: opts.order,
    lang: opts.lang,
    safesearch: String(opts.safe),
  });
  if (opts.orientation && opts.orientation !== 'all') p.set('orientation', opts.orientation);
  if (type === 'images') {
    p.set('image_type', 'photo');
    if (opts.minWidth) p.set('min_width', String(opts.minWidth));
  }
  return `${BASE}?${p.toString()}`;
}

async function search() {
  const res = await fetch(buildUrl());
  const remaining = res.headers.get('X-RateLimit-Remaining');
  if (res.status === 429) throw new Error('rate limit excedido (HTTP 429). Tente mais tarde.');
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  const json = await res.json();
  if (remaining != null) console.log(`  (rate limit restante: ${remaining})`);
  return json;
}

// Escolhe a melhor URL de download de um hit.
function pickAsset(hit) {
  if (type === 'images') {
    return { url: hit.largeImageURL || hit.webformatURL, ext: 'jpg' };
  }
  const v = hit.videos || {};
  const best = v.large || v.medium || v.small || v.tiny;
  return { url: best?.url, ext: 'mp4' };
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status}: ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

// ── execução ─────────────────────────────────────────────────────────────────
console.log(`▶ Pixabay ${type}: "${query}" → ${outDir}\n`);
const data = await search();
const hits = (data.hits || []).slice(0, count);
if (!hits.length) { console.error('✗ Nenhum resultado. Tente outra query/idioma/orientação.'); process.exit(1); }
console.log(`  ${hits.length} resultado(s) de ${data.totalHits} disponíveis.\n`);

if (opts.dry) {
  for (const hit of hits) {
    const { url } = pickAsset(hit);
    console.log(`  • #${hit.id}  by ${hit.user}\n    ${hit.pageURL}\n    ${url}`);
  }
  console.log('\n(--dry: nada baixado.)');
  process.exit(0);
}

await mkdir(join(ROOT, outDir), { recursive: true });
const creditsPath = join(ROOT, outDir, 'CREDITS.md');
if (!existsSync(creditsPath)) {
  await writeFile(creditsPath, `# Créditos — Pixabay (royalty-free)\n\nMostre a origem ao publicar. Licença: https://pixabay.com/service/license-summary/\n\n`);
}

let ok = 0;
for (const hit of hits) {
  const { url, ext } = pickAsset(hit);
  if (!url) { console.log(`  ⚠️  #${hit.id} sem URL de download — pulando.`); continue; }
  const file = `${slug}-${hit.id}.${ext}`;
  const dest = join(ROOT, outDir, file);
  try {
    const bytes = await download(url, dest);
    await appendFile(creditsPath, `- \`${file}\` — by **${hit.user}** · ${hit.pageURL}\n`);
    console.log(`  ↓ ${file}  (${(bytes / 1024 / 1024).toFixed(1)} MB)`);
    ok++;
  } catch (e) {
    console.log(`  ⚠️  #${hit.id}: ${e.message}`);
  }
}

console.log(`\n✓ ${ok}/${hits.length} baixado(s) em ${outDir}`);
console.log(`  Créditos em ${join(outDir, 'CREDITS.md')} — referencie os arquivos com staticFile('${type === 'images' ? 'images' : 'footage'}/${slug}/…').`);
