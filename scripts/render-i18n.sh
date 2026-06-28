#!/usr/bin/env bash
#
# Renderiza uma composição localizada em vários idiomas, um arquivo por idioma.
# Passa o idioma via inputProp (`locale`) — o áudio é idêntico em todos (sem
# narração), só o texto na tela muda. Saída: out/<locale>/<slug>.mp4
#
# Uso:
#   scripts/render-i18n.sh <Composicao> <slug> [locale...]
#
# Exemplos:
#   scripts/render-i18n.sh VectorDbPerformanceVideo vector-db-performance
#   scripts/render-i18n.sh VectorDbPerformanceVideo vector-db-performance en es
#
set -euo pipefail

COMPOSITION="${1:?uso: render-i18n.sh <Composicao> <slug> [locale...]}"
SLUG="${2:?informe o slug do arquivo de saída (ex.: vector-db-performance)}"
shift 2
LOCALES=("${@:-pt en es}")
# Quando nenhum idioma é passado, "${@:-pt en es}" vira uma única string —
# normaliza para um array de palavras:
read -r -a LOCALES <<< "${LOCALES[*]}"

for loc in "${LOCALES[@]}"; do
  out="out/${loc}/${SLUG}.mp4"
  mkdir -p "out/${loc}"
  echo "▶ ${COMPOSITION} [${loc}] → ${out}"
  # ID da composição e saída são POSICIONAIS (não use --composition=, que cai
  # no seletor interativo). Sem --browser-executable: o snap /usr/bin/chromium-
  # browser quebrou no WSL2 (timeout/browser-launch); o Chrome do Remotion funciona.
  npx remotion render src/index.ts "${COMPOSITION}" "${out}" \
    --props="{\"locale\":\"${loc}\"}"
done

echo "✓ Concluído: ${COMPOSITION} em ${LOCALES[*]}"
