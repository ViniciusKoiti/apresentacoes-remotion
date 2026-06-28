// Cliente compartilhado da API pública do Postiz self-host.
//
// Centraliza o que publish-postiz.mjs e fetch-analytics.mjs duplicavam:
// carregar o .env, montar a base <POSTIZ_API_URL>/api/public/v1 e o fetch com
// auth. Cada script importa daqui e cuida só do seu trabalho.

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Raiz do repo (este arquivo mora em scripts/lib/).
export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

// .env loader mínimo, sem dependência (não sobrescreve vars já no ambiente).
export function loadEnv() {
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

// Cria o cliente: carrega o .env, valida as credenciais e devolve { api, BASE }.
// `api(path, opts)` faz fetch com o header Authorization e já parseia JSON/erro.
export function createPostiz() {
  loadEnv();
  const API_KEY = process.env.POSTIZ_API_KEY;
  const API_URL = (process.env.POSTIZ_API_URL || '').replace(/\/$/, '');
  if (!API_KEY || !API_URL) {
    console.error('✗ Faltam POSTIZ_API_KEY e/ou POSTIZ_API_URL no .env');
    process.exit(1);
  }
  const BASE = `${API_URL}/api/public/v1`;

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

  return { api, BASE };
}
