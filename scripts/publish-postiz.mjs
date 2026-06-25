#!/usr/bin/env node
// Publica/agenda posts no Postiz self-host via API pública.
//
// Lê POSTIZ_API_KEY e POSTIZ_API_URL do .env (na raiz do repo). A API pública
// fica atrás do prefixo /api → base efetiva: <POSTIZ_API_URL>/api/public/v1.
//
// SEGURANÇA: por padrão cria como RASCUNHO (--when draft). Nada vai ao ar sem
// você passar --when now ou --when "YYYY-MM-DD HH:MM" explicitamente.
//
// Uso:
//   node scripts/publish-postiz.mjs --list
//   node scripts/publish-postiz.mjs --media out/pt/storage-page.mp4 \
//        --caption-file docs/carrosseis/dia-01-pagina-8kb-legenda.md \
//        --channel linkedin --when draft
//   ... --when now
//   ... --when "2026-06-18 08:00"
//
// Flags:
//   --list                  lista os canais conectados e seus ids (não publica)
//   --media <arquivo...>    1+ arquivos de mídia (mp4/png/jpg). Repetir p/ vários.
//   --caption "<texto>"     legenda inline
//   --caption-file <path>   legenda lida de um arquivo (.txt cru, ou bloco de .md)
//   --channel <identifier>  identifier do canal (default: linkedin)
//   --when draft|now|"<data>"   default: draft
//   --dry-run               monta o payload e mostra, sem chamar a API

import { readFileSync, existsSync } from 'node:fs';
import { basename, extname, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// ── .env loader (mínimo, sem dependência) ─────────────────────────────────
function loadEnv() {
  const p = resolve(ROOT, '.env');
  if (!existsSync(p)) return;
  for (const line of readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    const key = m[1];
    let val = m[2];
    if (/^#/.test(val)) continue;
    val = val.replace(/^["']|["']$/g, '');
    if (!(key in process.env)) process.env[key] = val;
  }
}
loadEnv();

const API_KEY = process.env.POSTIZ_API_KEY;
const API_URL = (process.env.POSTIZ_API_URL || '').replace(/\/$/, '');
if (!API_KEY || !API_URL) {
  console.error('✗ Faltam POSTIZ_API_KEY e/ou POSTIZ_API_URL no .env');
  process.exit(1);
}
const BASE = `${API_URL}/api/public/v1`;

// ── parse de argumentos ───────────────────────────────────────────────────
function parseArgs(argv) {
  const out = { media: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => argv[++i];
    switch (a) {
      case '--list': out.list = true; break;
      case '--media': out.media.push(next()); break;
      case '--caption': out.caption = next(); break;
      case '--caption-file': out.captionFile = next(); break;
      case '--channel': out.channel = next(); break;
      case '--when': out.when = next(); break;
      case '--dry-run': out.dryRun = true; break;
      default:
        console.error(`✗ Flag desconhecida: ${a}`);
        process.exit(1);
    }
  }
  return out;
}
const args = parseArgs(process.argv.slice(2));

async function api(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: { Authorization: API_KEY, ...(opts.headers || {}) },
  });
  const text = await res.text();
  let body;
  try { body = JSON.parse(text); } catch { body = text; }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} em ${path}: ${typeof body === 'string' ? body : JSON.stringify(body)}`);
  }
  return body;
}

// ── comandos ──────────────────────────────────────────────────────────────
async function listChannels() {
  const integrations = await api('/integrations');
  console.log('Canais conectados:\n');
  for (const it of integrations) {
    console.log(`  • ${it.name}`);
    console.log(`    identifier: ${it.identifier}   id: ${it.id}${it.disabled ? '   (DESABILITADO)' : ''}`);
  }
  console.log('');
  return integrations;
}

const MIME = { '.mp4': 'video/mp4', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.pdf': 'application/pdf' };

async function uploadMedia(filePath) {
  const abs = resolve(ROOT, filePath);
  if (!existsSync(abs)) throw new Error(`Mídia não encontrada: ${filePath}`);
  const buf = readFileSync(abs);
  const name = basename(abs);
  const type = MIME[extname(abs).toLowerCase()] || 'application/octet-stream';
  const form = new FormData();
  form.append('file', new Blob([buf], { type }), name);
  console.log(`  ↑ subindo ${name} (${(buf.length / 1e6).toFixed(1)} MB)…`);
  const r = await api('/upload', { method: 'POST', body: form });
  console.log(`    ok → id ${r.id}`);
  return r;
}

// Converte --when em { type, dateISO }
function resolveWhen(when) {
  const w = (when || 'draft').trim();
  if (w === 'draft') return { type: 'draft', date: new Date(Date.now() + 5 * 60_000) };
  if (w === 'now') return { type: 'now', date: new Date(Date.now() + 60_000) };
  // data explícita "YYYY-MM-DD HH:MM" (horário local da máquina)
  const d = new Date(w.replace(' ', 'T'));
  if (isNaN(d.getTime())) throw new Error(`--when inválido: "${when}" (use draft | now | "YYYY-MM-DD HH:MM")`);
  return { type: 'schedule', date: d };
}

async function publish() {
  const channel = args.channel || 'linkedin';
  let caption = args.caption;
  if (!caption && args.captionFile) caption = readFileSync(resolve(ROOT, args.captionFile), 'utf8').trim();
  if (!caption) throw new Error('Faltou a legenda (--caption ou --caption-file).');
  if (!args.media.length) throw new Error('Faltou a mídia (--media <arquivo>).');

  const integrations = await api('/integrations');
  const target = integrations.find((it) => it.identifier === channel || it.id === channel);
  if (!target) {
    throw new Error(`Canal "${channel}" não encontrado. Rode --list para ver os disponíveis.`);
  }
  console.log(`Canal alvo: ${target.name} (${target.identifier})`);

  const { type, date } = resolveWhen(args.when);

  // sobe todas as mídias
  const uploaded = [];
  for (const m of args.media) uploaded.push(await uploadMedia(m));
  const images = uploaded.map((u) => ({ id: u.id, path: u.path }));

  const payload = {
    type,
    date: date.toISOString(),
    shortLink: false,
    tags: [],
    posts: [
      {
        integration: { id: target.id },
        value: [{ content: caption, image: images }],
        group: randomUUID(),
        settings: { __type: target.identifier },
      },
    ],
  };

  if (args.dryRun) {
    console.log('\n[dry-run] payload que seria enviado:\n');
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  console.log(`\nCriando post (${type})…`);
  const r = await api('/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const label = type === 'draft' ? 'RASCUNHO criado' : type === 'now' ? 'PUBLICADO' : `AGENDADO p/ ${date.toLocaleString()}`;
  console.log(`✓ ${label}. Resposta:`, JSON.stringify(r));
  if (type === 'draft') console.log('  → revise/edite no Postiz e publique por lá quando quiser.');
}

// ── main ──────────────────────────────────────────────────────────────────
try {
  if (args.list) await listChannels();
  else await publish();
} catch (e) {
  console.error(`\n✗ ${e.message}`);
  process.exit(1);
}
