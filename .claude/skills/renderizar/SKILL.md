---
name: renderizar
description: Renderiza composições Remotion neste repositório com a sintaxe correta (evita o travamento do seletor interativo) e nos formatos/idiomas certos. Use quando o usuário quiser renderizar/exportar um vídeo, um Reel, ou a matriz multi-idioma.
---

# Renderizar vídeos

## Regra de ouro — ID e saída são POSICIONAIS

NUNCA use `--composition=…` nem `--output=…`: o Remotion ignora, cai no seletor
interativo e **trava esperando input** (já queimou horas de render aqui). O ID
da composição e o caminho de saída são argumentos **posicionais**, e
`--browser-executable` é obrigatório (o chrome-headless-shell do Remotion não
roda neste WSL2 — falta `libnspr4.so`).

## Render de uma composição

```bash
npx remotion render src/index.ts <CompId> out/<slug>.mp4 \
  --browser-executable=/usr/bin/chromium-browser
```

Com idioma (apresentações multi-idioma):
```bash
npx remotion render src/index.ts <CompId> out/en/<slug>.mp4 \
  --props='{"locale":"en"}' --browser-executable=/usr/bin/chromium-browser
```

Reel 9:16 (sufixo `Reel` no id — música entra pela biblioteca do Instagram):
```bash
npx remotion render src/index.ts <CompId>Reel out/<slug>-reel.mp4 \
  --browser-executable=/usr/bin/chromium-browser
```

## Matriz multi-idioma (PT/EN/ES de uma vez)

```bash
npm run render:i18n -- <CompId> <slug>          # os três
npm run render:i18n -- <CompId> <slug> en es     # só alguns
```
Saída: `out/<locale>/<slug>.mp4`.

## Dicas

- **Sempre rode em background** (`run_in_background`) — sem `timeout`; 900 frames
  levam ~1–2 min, mas o timeout mascara erros como o do seletor interativo.
- **Confirme o progresso** lendo o output e filtrando `Rendered N/900` (o
  Remotion usa `\r` — converta com `tr '\r' '\n'`). Se aparecer "Select
  composition", você usou `--composition=` por engano.
- **Valide barato com stills** antes do render completo:
  `npx remotion still src/index.ts <CompId> out/_smoke/x.png --frame=N --browser-executable=/usr/bin/chromium-browser`.
- `out/` é gitignored — não versionar.
