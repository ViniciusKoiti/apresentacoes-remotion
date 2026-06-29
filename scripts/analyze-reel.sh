#!/usr/bin/env bash
#
# analyze-reel.sh — coleta MECÂNICA (não interpretativa) de um vídeo de referência
# (Reel/Short) para a skill `analisar-reel`. Só produz dados OBSERVÁVEIS:
# baixa o vídeo (se for link), mede duração/fps/resolução, detecta cortes de cena,
# extrai frames-chave + uma contact-sheet e separa a faixa de áudio.
#
# NÃO transcreve fala (sem whisper neste ambiente) e NÃO faz OCR — a leitura do
# texto na tela / hook visual é feita por VISÃO sobre os frames extraídos, pela
# própria skill. Tudo que sai daqui é "Observado"; nada é inferido.
#
# Uso:
#   scripts/analyze-reel.sh <link-do-instagram | caminho.mp4> [dir-de-saida]
#
# Saída (default: $SCRATCH/analyze-reel/<shortcode|nome>/):
#   video.mp4         ← vídeo baixado/copiado
#   meta.json         ← metadados públicos do yt-dlp (caption, autor, hashtags, duração)
#   probe.txt         ← ffprobe (duração, fps, resolução, codecs)
#   cuts.txt          ← timestamps dos cortes de cena + contagem (= ritmo de edição)
#   frames/           ← frame inicial + 1 frame por corte + amostra a 1fps
#   contact-sheet.png ← mosaico (visão geral pra leitura rápida por visão)
#   audio.m4a         ← faixa de áudio isolada (pra você ouvir / transcrição futura)
#   MANIFEST.txt      ← resumo do que foi coletado
#
set -euo pipefail

err() { printf '\033[31m[analyze-reel] %s\033[0m\n' "$*" >&2; }
log() { printf '\033[36m[analyze-reel]\033[0m %s\n' "$*" >&2; }

[ $# -ge 1 ] || { err "uso: scripts/analyze-reel.sh <link|mp4> [dir-saida]"; exit 2; }
INPUT="$1"

command -v ffmpeg  >/dev/null || { err "ffmpeg não encontrado"; exit 3; }
command -v ffprobe >/dev/null || { err "ffprobe não encontrado"; exit 3; }

# ── resolve dir de saída ──────────────────────────────────────────────────────
SCRATCH="${CLAUDE_SCRATCH:-/tmp}"
SHORTCODE=""
IS_URL=0
case "$INPUT" in
  http://*|https://*) IS_URL=1 ;;
esac

if [ "$IS_URL" -eq 1 ]; then
  # normaliza o link e extrai o shortcode (instagram.com/reel/<code>/ ou /p/<code>/)
  SHORTCODE="$(printf '%s' "$INPUT" | grep -oE '/(reel|reels|p|tv)/[A-Za-z0-9_-]+' | grep -oE '[A-Za-z0-9_-]+$' | head -1 || true)"
  SLUG="${SHORTCODE:-ref}"
else
  [ -f "$INPUT" ] || { err "arquivo não encontrado: $INPUT"; exit 2; }
  SLUG="$(basename "${INPUT%.*}")"
fi

OUTDIR="${2:-$SCRATCH/analyze-reel/$SLUG}"
mkdir -p "$OUTDIR/frames"
log "saída: $OUTDIR"

# ── 1. obter o vídeo ──────────────────────────────────────────────────────────
VIDEO="$OUTDIR/video.mp4"
if [ "$IS_URL" -eq 1 ]; then
  command -v yt-dlp >/dev/null || { err "yt-dlp não encontrado (necessário p/ link)"; exit 3; }
  CLEAN="https://www.instagram.com/reel/${SHORTCODE}/"
  [ -n "$SHORTCODE" ] || CLEAN="$INPUT"

  # ── cookies do Instagram (opcional — destrava o login) ──────────────────────
  # O IG hoje exige sessão até p/ post público. Prioridade:
  #   1) IG_COOKIES_BROWSER=firefox|chrome|...  → yt-dlp lê do perfil do navegador
  #   2) IG_COOKIES=/caminho/cookies.txt         → arquivo Netscape explícito
  #   3) ~/.config/analyze-reel/instagram-cookies.txt   (default recomendado)
  #   4) <repo>/.secrets/instagram-cookies.txt          (alternativa local, gitignored)
  # Cookie de sessão = credencial: NUNCA commitar; tratar como senha; expira.
  COOKIE_ARGS=()
  if [ -n "${IG_COOKIES_BROWSER:-}" ]; then
    COOKIE_ARGS=(--cookies-from-browser "$IG_COOKIES_BROWSER")
    log "cookies: navegador '$IG_COOKIES_BROWSER'"
  else
    for c in "${IG_COOKIES:-}" "$HOME/.config/analyze-reel/instagram-cookies.txt" "$PWD/.secrets/instagram-cookies.txt"; do
      [ -n "$c" ] && [ -f "$c" ] || continue
      COOKIE_ARGS=(--cookies "$c"); log "cookies: $c"; break
    done
  fi
  [ ${#COOKIE_ARGS[@]} -eq 0 ] && log "cookies: nenhum (vai tentar sem login — IG provavelmente bloqueia)"

  log "baixando via yt-dlp: $CLEAN"
  # --write-info-json grava <video>.info.json; --no-warnings p/ ruído.
  # Sem cookies válidos o IG falha aqui — a skill trata como "Indisponível".
  if ! yt-dlp --no-warnings ${COOKIE_ARGS[@]+"${COOKIE_ARGS[@]}"} --write-info-json -o "$OUTDIR/video.%(ext)s" "$CLEAN" >&2; then
    err "yt-dlp não baixou (login/anti-bot?). Configure cookies — veja a skill analisar-reel (seção 'Login do Instagram'). Sem vídeo → nível metadados."
    # ainda assim tenta salvar só os metadados
    yt-dlp --no-warnings ${COOKIE_ARGS[@]+"${COOKIE_ARGS[@]}"} --skip-download --write-info-json -o "$OUTDIR/video.%(ext)s" "$CLEAN" >&2 || true
  fi
  # normaliza nome do vídeo (pode ter vindo .mkv/.webm)
  if [ ! -f "$VIDEO" ]; then
    CAND="$(find "$OUTDIR" -maxdepth 1 -type f \( -name 'video.mp4' -o -name 'video.mkv' -o -name 'video.webm' \) | head -1 || true)"
    [ -n "$CAND" ] && VIDEO="$CAND"
  fi
  # extrai os metadados públicos relevantes do .info.json
  INFO="$(find "$OUTDIR" -maxdepth 1 -name 'video.info.json' | head -1 || true)"
  if [ -n "$INFO" ] && command -v node >/dev/null; then
    node -e '
      const fs=require("fs");const j=JSON.parse(fs.readFileSync(process.argv[1],"utf8"));
      const out={creator:j.uploader||j.channel||j.uploader_id||null,
        caption:j.description||j.title||null,duration_s:j.duration||null,
        like_count:j.like_count??null,comment_count:j.comment_count??null,
        view_count:j.view_count??null,webpage_url:j.webpage_url||null,
        hashtags:[...new Set(((j.description||"").match(/#[\p{L}0-9_]+/gu)||[]))],
        mentions:[...new Set(((j.description||"").match(/@[A-Za-z0-9_.]+/g)||[]))]};
      fs.writeFileSync(process.argv[2],JSON.stringify(out,null,2));
    ' "$INFO" "$OUTDIR/meta.json" || cp "$INFO" "$OUTDIR/meta.json"
  elif [ -n "$INFO" ]; then
    cp "$INFO" "$OUTDIR/meta.json"
  fi
else
  cp "$INPUT" "$VIDEO"
  printf '{"source":"arquivo local","caption":null}\n' > "$OUTDIR/meta.json"
fi

if [ ! -f "$VIDEO" ]; then
  err "sem arquivo de vídeo — coletados só metadados públicos (se houver). Encerrando coleta visual."
  { echo "NÍVEL: metadados apenas (vídeo não acessível)"; echo "meta.json: $([ -f "$OUTDIR/meta.json" ] && echo presente || echo ausente)"; } > "$OUTDIR/MANIFEST.txt"
  cat "$OUTDIR/MANIFEST.txt" >&2
  echo "$OUTDIR"
  exit 0
fi

# ── 2. sondar o vídeo ─────────────────────────────────────────────────────────
log "sondando (ffprobe)…"
ffprobe -hide_banner "$VIDEO" 2> "$OUTDIR/probe.txt" || true
DUR="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VIDEO" 2>/dev/null | cut -d. -f1)"
DUR="${DUR:-0}"
FPS="$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 "$VIDEO" 2>/dev/null | head -1 | tr -d ',')"
RES="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$VIDEO" 2>/dev/null | head -1 | sed 's/x$//')"
log "duração=${DUR}s fps=${FPS} resolução=${RES}"

# ── 3. detectar cortes de cena (ritmo de edição) ──────────────────────────────
log "detectando cortes de cena…"
ffmpeg -hide_banner -nostats -i "$VIDEO" \
  -filter:v "select='gt(scene,0.3)',showinfo" -an -f null - 2>&1 \
  | grep -oE 'pts_time:[0-9.]+' | cut -d: -f2 > "$OUTDIR/cuts.raw" || true
CUTS=$(wc -l < "$OUTDIR/cuts.raw" | tr -d ' ')
{
  echo "# cortes de cena (scene>0.3) — timestamps em segundos"
  echo "# total de cortes detectados: $CUTS"
  if [ "$DUR" -gt 0 ] 2>/dev/null && [ "$CUTS" -gt 0 ]; then
    echo "# ritmo médio: ~$(awk "BEGIN{printf \"%.2f\", $CUTS/$DUR}") cortes/s"
  fi
  cat "$OUTDIR/cuts.raw"
} > "$OUTDIR/cuts.txt"
rm -f "$OUTDIR/cuts.raw"

# ── 4. extrair frames-chave ───────────────────────────────────────────────────
# frame inicial (decisivo p/ hook visual)
ffmpeg -hide_banner -loglevel error -y -ss 0.05 -i "$VIDEO" -frames:v 1 "$OUTDIR/frames/t000_inicial.jpg" || true
# 1 frame por corte de cena
i=0
while read -r ts; do
  [ -n "$ts" ] || continue
  i=$((i+1))
  lbl="$(printf 'cut%02d_t%05.1f' "$i" "$ts" | tr '.' '_')"
  ffmpeg -hide_banner -loglevel error -y -ss "$ts" -i "$VIDEO" -frames:v 1 "$OUTDIR/frames/$lbl.jpg" || true
done < <(grep -E '^[0-9]' "$OUTDIR/cuts.txt" || true)
# amostra regular a 1fps (garante cobertura mesmo sem cortes)
ffmpeg -hide_banner -loglevel error -y -i "$VIDEO" -vf "fps=1,scale=480:-1" "$OUTDIR/frames/sample_%03d.jpg" || true

# ── 5. contact-sheet (visão geral pra leitura por visão) ──────────────────────
log "montando contact-sheet…"
ffmpeg -hide_banner -loglevel error -y -i "$VIDEO" \
  -vf "fps=1,scale=320:-1,tile=5x8" -frames:v 1 "$OUTDIR/contact-sheet.png" 2>/dev/null || \
  err "contact-sheet falhou (vídeo curto?) — use os frames individuais."

# ── 6. isolar áudio (pra ouvir / transcrição futura; NÃO transcrito aqui) ─────
ffmpeg -hide_banner -loglevel error -y -i "$VIDEO" -vn -acodec copy "$OUTDIR/audio.m4a" 2>/dev/null \
  || ffmpeg -hide_banner -loglevel error -y -i "$VIDEO" -vn "$OUTDIR/audio.m4a" 2>/dev/null || true

# ── manifesto ─────────────────────────────────────────────────────────────────
NFRAMES=$(find "$OUTDIR/frames" -type f | wc -l | tr -d ' ')
{
  echo "=== analyze-reel — coleta concluída ==="
  echo "entrada:        $INPUT"
  [ -n "$SHORTCODE" ] && echo "shortcode:      $SHORTCODE"
  echo "vídeo:          $VIDEO"
  echo "duração:        ${DUR}s   fps: ${FPS}   resolução: ${RES}"
  echo "cortes de cena: $CUTS  (ver cuts.txt — = ritmo de edição, OBSERVADO)"
  echo "frames:         $NFRAMES em frames/  (+ contact-sheet.png)"
  echo "áudio:          audio.m4a (NÃO transcrito — sem whisper neste ambiente)"
  echo "metadados:      meta.json"
  echo
  echo "PRÓXIMO PASSO (skill): ler contact-sheet.png + frames/ por VISÃO para"
  echo "  texto-na-tela e hook visual (Observado); ler meta.json para caption/"
  echo "  hashtags (Extraído); a FALA fica Indisponível salvo se o usuário colar."
} > "$OUTDIR/MANIFEST.txt"
cat "$OUTDIR/MANIFEST.txt" >&2

# stdout = só o diretório, pra encadear: DIR=$(scripts/analyze-reel.sh <link>)
echo "$OUTDIR"
