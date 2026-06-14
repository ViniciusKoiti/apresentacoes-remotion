#!/usr/bin/env bash
#
# Transforma uma faixa existente — para REUSAR em vez de gerar música nova.
# Nem toda apresentação precisa de trilha gerada por IA: uma faixa já no projeto,
# "slowed"/acelerada/revertida, costuma resolver (o sfx/riser.mp3 é o whoosh
# revertido + esticado).
#
# Uso:
#   scripts/transform-music.sh <modo> <entrada.mp3> <saida.mp3> [fator]
#
# Modos:
#   slow     <fator<1>   mais lento, MESMO pitch        (atempo)   ex.: 0.85
#   fast     <fator>1>   mais rápido, MESMO pitch       (atempo)   ex.: 1.15
#   slowed   <fator<1>   "slowed" — lento + pitch baixo (asetrate) ex.: 0.85
#   spedup   <fator>1>   acelerado + pitch alto         (asetrate) ex.: 1.2
#   reverse              reverte a faixa                (areverse)
#
set -euo pipefail

MODE="${1:?uso: transform-music.sh <slow|fast|slowed|spedup|reverse> <in.mp3> <out.mp3> [fator]}"
IN="${2:?informe o arquivo de entrada}"
OUT="${3:?informe o arquivo de saída}"
F="${4:-0.85}"
SR=44100

case "$MODE" in
  slow|fast)    FILTER="atempo=${F}" ;;
  slowed)       FILTER="asetrate=${SR}*${F},aresample=${SR}" ;;
  spedup)       FILTER="asetrate=${SR}*${F},aresample=${SR}" ;;
  reverse)      FILTER="areverse" ;;
  *) echo "modo inválido: $MODE"; exit 1 ;;
esac

echo "▶ ${MODE} (${FILTER}) : ${IN} → ${OUT}"
ffmpeg -hide_banner -loglevel error -y -i "$IN" -filter:a "$FILTER" "$OUT"
echo "✓ ${OUT}"
echo "→ Remeça o downbeat: node scripts/find-downbeat.mjs ${OUT}"
