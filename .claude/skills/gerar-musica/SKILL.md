---
name: gerar-musica
description: Monta o AudioTrack de duas faixas (tensão→drop) de uma apresentação, sincronizado por RMS. Prefira REUSAR/TRANSFORMAR faixas existentes (slowed, pitch, reverse) antes de gerar nova por IA (Suno). Use quando o usuário quiser criar/adicionar/ajustar a trilha de uma apresentação.
---

# Áudio de duas faixas — reusar primeiro, gerar só se preciso

Padrão de áudio do repositório (diretriz 8): **duas faixas** — tensão na fase do
problema, corte seco para o drop no frame da virada (medido por RMS, não no
olho) — + riser nos ~20 frames antes. Áudio é agnóstico de idioma (sem
narração), então serve todas as línguas sem mudança.

## Caminho preferido: REUSAR / TRANSFORMAR (não precisa gerar toda vez)

**Nem toda apresentação precisa de música nova.** Antes de gastar geração por
IA, considere reusar uma faixa já existente no projeto
(`public/music/*/`) — possivelmente **transformada** para soar diferente. O
projeto já faz isso (o `sfx/riser.mp3` é o `whoosh` revertido + esticado).

Use `scripts/transform-music.sh` (ou ffmpeg direto):

```bash
scripts/transform-music.sh slow   in.mp3 out.mp3 0.85   # mais lento, MESMO pitch (atempo)
scripts/transform-music.sh slowed in.mp3 out.mp3 0.85   # "slowed" — lento + pitch baixo (asetrate)
scripts/transform-music.sh fast   in.mp3 out.mp3 1.15   # acelera
scripts/transform-music.sh reverse in.mp3 out.mp3       # reverte (bom p/ riser/transições)
```

Receitas ffmpeg equivalentes:
- slow (mantém pitch): `-filter:a "atempo=0.85"` (encadeie p/ <0.5 ou >2)
- slowed (baixa pitch junto): `-filter:a "asetrate=44100*0.85,aresample=44100"`
- reverse: `-filter:a "areverse"`

Depois de transformar, **meça o downbeat de novo** (o tempo muda os frames) e
siga para a montagem do AudioTrack abaixo. Uma faixa "slowed" vira ótima trilha
de tensão a partir de um drop existente.

Alternativa sem IA e sem reuso: royalty-free (Incompetech, CC-BY, creditar).

## Caminho alternativo: GERAR por IA (Suno)

## Pré-requisitos

- Token Suno em `.env` (`SUNO_API_KEY`). Valide o saldo (não gasta geração):
  ```bash
  set -a; source .env; set +a
  curl -s -H "Authorization: Bearer $SUNO_API_KEY" "$SUNO_API_BASE/api/v1/generate/credit"
  ```

## Passos

1. **Gere candidatas** (2 por faixa) — prompts instrumentais de tensão e virada:
   ```bash
   npm run music:gen -- \
     --out public/music/<apresentação>/candidates \
     --model V4_5 \
     --track "tension:<estilo de tensão, build-up, sem drop>" \
     --track "drop:<estilo de virada, energético, batida forte>"
   ```
   O Suno ignora duração no prompt — as faixas saem longas; a gente recorta.
2. **Peça ao usuário ouvir e escolher** uma `tension` e uma `drop` (não dá pra
   julgar áudio sozinho). Mova as escolhidas:
   `public/music/<apr>/{tension,drop}.mp3`.
3. **Meça o downbeat** do drop (e da tensão se útil):
   ```bash
   node scripts/find-downbeat.mjs public/music/<apr>/drop.mp3
   ```
   Use o `startFrom ≈ N frames` reportado para alinhar o tempo forte ao frame
   do corte da virada.
4. **Monte `AudioTrack.tsx`** (modelo: `vector-db-performance/AudioTrack.tsx`):
   - Faixa 1 (tensão): `<Sequence from={0} durationInFrames={VIRADA}>` com
     `volume` em fade-in e mergulho (dip) nos últimos ~20 frames.
   - Faixa 2 (drop): `<Sequence from={VIRADA}>` com `startFrom={downbeat}` e
     envelope de volume (~0.7, dips sob SFX).
   - Riser `sfx/riser.mp3` nos ~20 frames antes da virada; `network-break`/snap
     no impacto; whooshes casando com `SceneSlide`; pops nos cards; click no CTA.
   - Tudo envolto em `{music && (...)}` (a prop `music` gateia a trilha; **default
     ligado, inclusive no Reel** — regra 10; só desligue se o dono pedir Reel mudo).
5. **Limpe** `public/music/<apr>/candidates/` após escolher (é gitignored).

## Licença

Suno concede direitos comerciais da saída nos planos pagos — confirme o plano
da conta antes de publicar (posts são uso comercial). Alternativa sem IA:
Incompetech (CC-BY, creditar).
