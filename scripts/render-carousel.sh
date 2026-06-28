#!/usr/bin/env bash
#
# Renderiza um carrossel-PDF (composição dirigida por prop `slide`) em vários
# idiomas: 1 PNG por slide × idioma + 1 PDF montado por idioma. O áudio não se
# aplica (peça estática); só o texto na tela muda por `locale`.
#
# Saída:
#   out/<locale>/<slug>/slide-<N>.png   (1..slideCount)
#   out/<locale>/<slug>.pdf             (slides na ordem)
#
# Uso:
#   scripts/render-carousel.sh <Composicao> <slug> <slideCount> [locale...]
#
# Exemplos:
#   scripts/render-carousel.sh StoragePageCarousel carrossel-dia-01 7
#   scripts/render-carousel.sh StoragePageCarousel carrossel-dia-01 7 en
#
# O frame capturado (já assentado) pode ser trocado via FRAME=NN.
set -euo pipefail

COMPOSITION="${1:?uso: render-carousel.sh <Composicao> <slug> <slideCount> [locale...]}"
SLUG="${2:?informe o slug (ex.: carrossel-dia-01)}"
COUNT="${3:?informe a quantidade de slides (ex.: 7)}"
shift 3
LOCALES=("${@:-pt en es}")
read -r -a LOCALES <<< "${LOCALES[*]}"
FRAME="${FRAME:-60}"

for loc in "${LOCALES[@]}"; do
  dir="out/${loc}/${SLUG}"
  mkdir -p "${dir}"
  pngs=()
  for ((n = 0; n < COUNT; n++)); do
    out="${dir}/slide-$((n + 1)).png"
    echo "▶ ${COMPOSITION} [${loc}] slide $((n + 1))/${COUNT} → ${out}"
    # ID e saída POSICIONAIS (--composition= cai no seletor interativo).
    # Sem --browser-executable: o snap /usr/bin/chromium-browser quebrou no WSL2
    # (timeout ao conectar); o Chrome baixado pelo Remotion funciona — deixar ele.
    npx remotion still src/index.ts "${COMPOSITION}" "${out}" \
      --frame="${FRAME}" \
      --props="{\"slide\":${n},\"locale\":\"${loc}\"}"
    pngs+=("${out}")
  done

  # Monta o PDF (slides na ordem). Embute o IDAT de cada PNG direto como
  # XObject /FlateDecode com predictor PNG — lossless, sem reencodar e sem
  # depender de libjpeg (Pillow tentaria DCTDecode/JPEG e quebra). Só PNG
  # 8-bit RGB sem interlace (o que o Remotion gera).
  pdf="out/${loc}/${SLUG}.pdf"
  python3 - "$pdf" "${pngs[@]}" <<'PY'
import sys, struct

def png_info(path):
    data = open(path, "rb").read()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", f"{path}: não é PNG"
    pos, idat = 8, bytearray()
    w = h = bd = ct = None
    while pos < len(data):
        ln = struct.unpack(">I", data[pos : pos + 4])[0]
        typ = data[pos + 4 : pos + 8]
        chunk = data[pos + 8 : pos + 8 + ln]
        if typ == b"IHDR":
            w, h, bd, ct = struct.unpack(">IIBB", chunk[:10])
        elif typ == b"IDAT":
            idat += chunk
        elif typ == b"IEND":
            break
        pos += 12 + ln
    assert bd == 8 and ct == 2, f"{path}: esperado 8-bit RGB (bd={bd}, ct={ct})"
    return w, h, bytes(idat)

out, *pngs = sys.argv[1:]
objs = {1: b"<< /Type /Catalog /Pages 2 0 R >>"}
pages, num = [], 3
for p in pngs:
    w, h, idat = png_info(p)
    img, cont, page = num, num + 1, num + 2
    num += 3
    pages.append(page)
    objs[img] = (
        f"<< /Type /XObject /Subtype /Image /Width {w} /Height {h} "
        f"/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode "
        f"/DecodeParms << /Predictor 15 /Colors 3 /BitsPerComponent 8 "
        f"/Columns {w} >> /Length {len(idat)} >>\nstream\n"
    ).encode() + idat + b"\nendstream"
    c = f"q {w} 0 0 {h} 0 0 cm /Im0 Do Q".encode()
    objs[cont] = f"<< /Length {len(c)} >>\nstream\n".encode() + c + b"\nendstream"
    objs[page] = (
        f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {w} {h}] /Resources "
        f"<< /XObject << /Im0 {img} 0 R >> >> /Contents {cont} 0 R >>"
    ).encode()
kids = " ".join(f"{p} 0 R" for p in pages)
objs[2] = f"<< /Type /Pages /Kids [{kids}] /Count {len(pages)} >>".encode()

buf = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
off = {}
for n in sorted(objs):
    off[n] = len(buf)
    buf += f"{n} 0 obj\n".encode() + objs[n] + b"\nendobj\n"
xref = len(buf)
mx = max(objs)
buf += f"xref\n0 {mx + 1}\n".encode() + b"0000000000 65535 f \n"
for n in range(1, mx + 1):
    buf += f"{off[n]:010d} 00000 n \n".encode()
buf += f"trailer\n<< /Size {mx + 1} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF".encode()
open(out, "wb").write(buf)
print(f"✓ PDF (lossless): {out} ({len(pages)} slides)")
PY
done

echo "✓ Concluído: ${COMPOSITION} (${COUNT} slides) em ${LOCALES[*]}"
