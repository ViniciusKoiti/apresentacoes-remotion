#!/usr/bin/env node
/**
 * Acha o downbeat (primeiro tempo forte) de uma faixa, por RMS — para
 * sincronizar o corte tensão→drop no frame exato da virada (diretriz 8).
 *
 * Decodifica o áudio em mono f32le via ffmpeg, calcula o envelope RMS em
 * janelas curtas e reporta: o pico de energia e o primeiro onset forte
 * (downbeat candidato), em segundos e em frames.
 *
 * Uso:
 *   node scripts/find-downbeat.mjs public/music/<apr>/drop.mp3 [--fps 30] [--threshold 0.6]
 */
import { spawnSync } from 'node:child_process';

const file = process.argv[2];
if (!file) { console.error('uso: find-downbeat.mjs <arquivo.mp3> [--fps 30] [--threshold 0.6]'); process.exit(1); }
const arg = (name, def) => {
  const i = process.argv.indexOf(name);
  return i === -1 ? def : Number(process.argv[i + 1]);
};
const fps = arg('--fps', 30);
const threshold = arg('--threshold', 0.6); // fração do pico que conta como "forte"

const SR = 2000;       // taxa de amostragem da análise (Hz)
const HOP_MS = 25;     // janela RMS

// Decodifica para mono float32 little-endian @ SR Hz
const res = spawnSync('ffmpeg', [
  '-hide_banner', '-loglevel', 'error', '-i', file,
  '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-',
], { maxBuffer: 1 << 30 });
if (res.status !== 0) { console.error('ffmpeg falhou:', res.stderr?.toString()); process.exit(1); }

const samples = new Float32Array(
  res.stdout.buffer, res.stdout.byteOffset,
  Math.floor(res.stdout.length / 4),
);
const hop = Math.round((HOP_MS / 1000) * SR);
const rms = [];
for (let i = 0; i + hop <= samples.length; i += hop) {
  let s = 0;
  for (let j = i; j < i + hop; j++) s += samples[j] * samples[j];
  rms.push(Math.sqrt(s / hop));
}
const peak = Math.max(...rms);
const tOf = (idx) => (idx * hop) / SR;

// Pico de energia
const peakIdx = rms.indexOf(peak);

// Primeiro onset forte: primeira janela que cruza o limiar vinda de baixo
let downbeatIdx = peakIdx;
for (let i = 1; i < rms.length; i++) {
  if (rms[i] >= threshold * peak && rms[i - 1] < threshold * peak) { downbeatIdx = i; break; }
}

const dur = samples.length / SR;
const fmt = (t) => `${t.toFixed(2)}s (frame ${Math.round(t * fps)})`;
console.log(`Arquivo:   ${file}`);
console.log(`Duração:   ${dur.toFixed(1)}s  @ análise ${SR}Hz / ${HOP_MS}ms`);
console.log(`Pico RMS:  ${fmt(tOf(peakIdx))}  (energia máx.)`);
console.log(`Downbeat:  ${fmt(tOf(downbeatIdx))}  (1º onset ≥ ${(threshold * 100).toFixed(0)}% do pico)`);
console.log('');
console.log(`→ Para alinhar o downbeat ao frame do corte: startFrom ≈ ${Math.round(tOf(downbeatIdx) * fps)} frames.`);
