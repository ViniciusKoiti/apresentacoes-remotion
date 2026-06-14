#!/usr/bin/env node
/**
 * Gera faixas instrumentais via Suno API (sunoapi.org) e baixa os candidatos.
 *
 * Usa POLLING (não webhook) — roda local sem URL pública. Cada faixa pedida
 * retorna 2 músicas; ambas são baixadas como candidatas para escolha humana.
 *
 * Requer no .env (carregado com --env-file):
 *   SUNO_API_KEY=...
 *   SUNO_API_BASE=https://api.sunoapi.org
 *
 * Uso:
 *   node --env-file=.env scripts/gen-music.mjs \
 *     --out public/music/pgvector-vs-milvus/candidates \
 *     --model V4_5 \
 *     --track "tension:tense minimal dark electronic build-up, no drop, cinematic suspense, steady pulse" \
 *     --track "drop:energetic uplifting electronic drop, driving four-on-the-floor beat, triumphant"
 *
 * Flags:
 *   --out <dir>        diretório de saída (default: public/music/_candidates)
 *   --model <id>       V4 | V4_5 | V4_5PLUS | V5 | V5_5 (default: V4_5)
 *   --track "nome:estilo"   repetível — uma faixa por flag (estilo = prompt de gênero)
 *   --duration <seg>   dica de duração no prompt (Suno não tem param exato; default 30)
 *   --poll-timeout <s> tempo máx. de espera por faixa (default 360)
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const API_KEY = process.env.SUNO_API_KEY;
const API_BASE = process.env.SUNO_API_BASE || 'https://api.sunoapi.org';

if (!API_KEY || API_KEY === 'COLE_SEU_TOKEN_AQUI') {
  console.error('✗ SUNO_API_KEY ausente. Rode com: node --env-file=.env scripts/gen-music.mjs ...');
  process.exit(1);
}

// ── parse de argumentos ──────────────────────────────────────────────────
const args = process.argv.slice(2);
const tracks = [];
let outDir = 'public/music/_candidates';
let model = 'V4_5';
let duration = 30;
let pollTimeout = 360;

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--out') outDir = args[++i];
  else if (a === '--model') model = args[++i];
  else if (a === '--duration') duration = Number(args[++i]);
  else if (a === '--poll-timeout') pollTimeout = Number(args[++i]);
  else if (a === '--track') {
    const raw = args[++i];
    const idx = raw.indexOf(':');
    if (idx === -1) { console.error(`✗ --track inválido (use "nome:estilo"): ${raw}`); process.exit(1); }
    tracks.push({ name: raw.slice(0, idx).trim(), style: raw.slice(idx + 1).trim() });
  }
}

if (tracks.length === 0) {
  console.error('✗ Nenhuma faixa. Passe ao menos um --track "nome:estilo".');
  process.exit(1);
}

// ── helpers de API ───────────────────────────────────────────────────────
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(path, init = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.code !== 200) {
    throw new Error(`API ${path} → ${res.status} ${json.msg || JSON.stringify(json)}`);
  }
  return json.data;
}

async function startGeneration({ style, name }) {
  // customMode + instrumental: usa `style`/`title` para controlar o gênero,
  // sem letra. callBackUrl é exigido pelo schema, mas usamos polling — placeholder.
  const data = await api('/api/v1/generate', {
    method: 'POST',
    body: JSON.stringify({
      customMode: true,
      instrumental: true,
      model,
      style: `${style} (instrumental, ~${duration}s, seamless loop)`.slice(0, 1000),
      title: name.slice(0, 80),
      callBackUrl: 'https://example.com/no-callback',
    }),
  });
  const taskId = data.taskId || data.task_id || data;
  if (!taskId) throw new Error(`sem taskId na resposta: ${JSON.stringify(data)}`);
  return taskId;
}

const DONE = new Set(['SUCCESS']);
const FAIL = new Set([
  'CREATE_TASK_FAILED', 'GENERATE_AUDIO_FAILED', 'CALLBACK_EXCEPTION',
  'SENSITIVE_WORD_ERROR', 'GENERATE_MP3_FAILED',
]);

async function pollUntilReady(taskId) {
  const deadline = Date.now() + pollTimeout * 1000;
  while (Date.now() < deadline) {
    const data = await api(`/api/v1/generate/record-info?taskId=${encodeURIComponent(taskId)}`);
    const status = data.status;
    if (FAIL.has(status)) throw new Error(`geração falhou (${status})`);
    const songs = data?.response?.sunoData || [];
    const allHaveAudio = songs.length > 0 && songs.every((s) => s.audioUrl);
    if (DONE.has(status) && allHaveAudio) return songs;
    process.stdout.write(`  …${status} (${songs.length} prontas)\r`);
    await sleep(8000);
  }
  throw new Error(`timeout após ${pollTimeout}s aguardando taskId=${taskId}`);
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status}: ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

// ── execução ─────────────────────────────────────────────────────────────
await mkdir(outDir, { recursive: true });
console.log(`▶ Gerando ${tracks.length} faixa(s) [${model}] → ${outDir}\n`);

for (const track of tracks) {
  console.log(`■ ${track.name}: "${track.style}"`);
  const taskId = await startGeneration(track);
  console.log(`  taskId=${taskId} — aguardando (até ${pollTimeout}s)…`);
  const songs = await pollUntilReady(taskId);
  console.log(`  ✓ ${songs.length} música(s) prontas. Baixando…`);
  let n = 0;
  for (const song of songs) {
    n++;
    const dest = join(outDir, `${track.name}-${n}.mp3`);
    const bytes = await download(song.audioUrl, dest);
    console.log(`    ↓ ${dest}  (${(bytes / 1024 / 1024).toFixed(1)} MB, ~${Math.round(song.duration || 0)}s)`);
  }
  console.log('');
}

console.log('✓ Concluído. Ouça os candidatos e escolha a faixa final (depois meço o RMS e monto o AudioTrack).');
