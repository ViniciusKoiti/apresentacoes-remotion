---
name: analisar-reel
description: Analisa um Reel/Short de REFERÊNCIA (por link do Instagram, link + descrição manual, ou arquivo .mp4) para extrair hook, estrutura narrativa, mecanismos de retenção e elementos ADAPTÁVEIS — separando sempre Observado / Extraído / Inferido / Indisponível — e então aciona o roteirista para escrever um roteiro ORIGINAL do canal (não cópia). Use quando o usuário mandar um link/arquivo de Reel pedindo "analisa esse reel", "que hook é esse", "quero um roteiro inspirado nisso", "extrai a estrutura desse vídeo".
---

# analisar-reel — análise de referência → roteiro original

Duas fases: **(1)** dissecar um Reel de referência com honestidade intelectual
brutal sobre o que foi de fato observado; **(2)** converter os *mecanismos
abstratos* (não o conteúdo literal) em um roteiro ORIGINAL do canal, acionando o
agent `roteirista`. O produto final é um roteiro que respeita as 3 regras
obrigatórias do `CLAUDE.md` (ator único, i18n, identidade neon) e **nunca copia**
o vídeo-fonte.

## Princípio inegociável: não alegar acesso que não ocorreu

Toda afirmação é rotulada por fonte. Nunca diga "no vídeo acontece…", "aos 3s…",
"o primeiro frame mostra…" sem ter realmente visto. Categorias:

| Rótulo | Significado |
|--------|-------------|
| **Observado** | Visto direto por mim — frames extraídos, cortes/duração do ffmpeg, mosaico. |
| **Extraído** | Metadado público (caption, autor, hashtags do `meta.json`) ou dado que o usuário forneceu (marque "fonte: usuário"). |
| **Inferido** | Hipótese a partir do observado/extraído. Sempre com confiança (baixa/média/alta). |
| **Indisponível** | Não dá pra verificar com as entradas atuais (ex.: **a fala** sem whisper; retenção/métricas privadas). |

Outras travas: não prometer viralização ("isto pode favorecer retenção", não
"isto viralizou"); não tratar snippet como transcrição integral; **não gerar
cópia** (extrair padrão abstrato, mudar assunto/texto/personagem/visual/payoff);
não burlar login/anti-bot/scraping não autorizado do Instagram.

## Capacidade REAL neste ambiente (o que vira "Observado")

`scripts/analyze-reel.sh` faz a coleta mecânica. Disponível aqui:

- **Baixar o Reel a partir do link** (`yt-dlp`) → vira vídeo de verdade +
  caption/autor/hashtags/duração reais **se houver cookies de sessão**
  configurados (ver "Login do Instagram" abaixo — o IG bloqueia anônimo). Sem
  cookies, o download falha → cai pra **nível metadados** (honesto, sem fingir).
- **Duração, fps, resolução, cortes de cena e ritmo de edição** (`ffmpeg`/
  `ffprobe`) — dados concretos, **Observado**, não palpite.
- **Texto na tela + hook visual + segmentação por cena** — eu **leio os frames /
  a contact-sheet por VISÃO** (cobre o "OCR" sem tesseract).
- **GAP honesto — a FALA.** Sem `whisper`, não transcrevo áudio. O hook *verbal*
  fica **Indisponível**, salvo se o usuário colar a frase (Caso B) ou já vier em
  legenda embutida. O `audio.m4a` é separado pra você ouvir, mas eu não "ouço".

## Login do Instagram (destravar o download automático)

O Instagram hoje exige **sessão logada** mesmo para post público → sem cookies, o
`yt-dlp` falha e a análise cai para nível-metadados. Para destravar, forneça
cookies de uma sessão sua **uma vez** (o script acha automático). Cookie de
sessão é **credencial**: já está gitignored (`.secrets/`, `*cookies*.txt`),
**nunca commitar**, tratar como senha, e ele **expira** (re-exporte quando voltar
a falhar).

**Caminho recomendado (WSL2) — exportar `cookies.txt`:**

1. No navegador onde você está **logado no Instagram**, instale a extensão
   **"Get cookies.txt LOCALLY"** (Chrome/Edge/Firefox).
2. Abra `instagram.com` logado → clique na extensão → **Export** (formato
   Netscape). Vai baixar um `*.txt`.
3. Salve nesse caminho (o script procura aqui por default):
   ```bash
   mkdir -p ~/.config/analyze-reel
   mv /caminho/do/cookies-exportado.txt ~/.config/analyze-reel/instagram-cookies.txt
   ```
   (No WSL2, o download cai em `/mnt/c/Users/<você>/Downloads/` — mova de lá.)

Pronto: `scripts/analyze-reel.sh <link>` passa a baixar o vídeo de verdade
(Caso C completo). Onde o script procura cookies, em ordem:

| Prioridade | Origem |
|---|---|
| 1 | `IG_COOKIES_BROWSER=firefox` (ou `chrome`…) → lê direto do perfil do navegador (só funciona se o perfil estiver acessível no WSL — costuma não estar) |
| 2 | `IG_COOKIES=/caminho/cookies.txt` (variável de ambiente) |
| 3 | `~/.config/analyze-reel/instagram-cookies.txt` ← **default recomendado** |
| 4 | `<repo>/.secrets/instagram-cookies.txt` (alternativa local) |

> Eu (assistente) **não** tenho como logar no IG por você nem capturar seu
> cookie — esse passo é manual e fica na sua máquina. Depois de salvo, eu uso
> automaticamente.

## Fluxo

### Fase 0 — Classificar a entrada e rodar a coleta

Identifique o caso e rode o script (ele aceita link OU caminho de mp4):

```bash
DIR=$(scripts/analyze-reel.sh "<link-do-instagram | caminho.mp4>")
```

- **Caso A — só link:** rode o script; ele tenta baixar. Se baixar → você tem
  vídeo (trate como Caso C). Se NÃO baixar → só `meta.json` (nível metadados).
- **Caso B — link + descrição/frase do usuário:** rode o script E incorpore o que
  o usuário deu, marcando **"fonte: usuário"**. A frase colada destrava o hook
  verbal (sai de Indisponível).
- **Caso C — arquivo .mp4:** passe o caminho; análise audiovisual completa
  (menos a fala falada — Indisponível sem whisper).

Depois leia o que o script produziu em `$DIR`:
- `MANIFEST.txt` (resumo), `meta.json` (caption/autor/hashtags → **Extraído**),
- `cuts.txt` (cortes + ritmo → **Observado**), `probe.txt` (duração/fps/res),
- **`contact-sheet.png` e `frames/`** → leia com a ferramenta Read (visão) para
  texto-na-tela, hook visual, segmentação e payoff visual → **Observado**.

### Fase 1 — Extrair os sinais criativos

Com base no que foi coletado, monte a análise:

1. **Hook** — verbal (categorize: pergunta / erro comum / alerta / contradição /
   opinião / confissão / resultado antecipado / história interrompida / promessa
   / lista / comparação / segredo / desafio / imperativo / demonstração),
   visual (close, movimento inesperado, antes/depois, texto grande, quebra de
   padrão…) e textual (1ª frase na tela, nº de palavras, número, negação,
   urgência). Marque a fonte de cada um.
2. **Mecanismos psicológicos** — `curiosity_gap`, `open_loop`,
   `withheld_identity`, `error_correction`, `social_proof`, `authority`,
   `transformation`, `surprise`, `contrast`, `pattern_interrupt`, etc. Cada um
   com **evidência + confiança + fonte** (não liste mecanismo sem evidência).
3. **Estrutura narrativa** — segmente (Hook → contexto → tensão → desenvolvimento
   → revelação → payoff → CTA). **Com vídeo:** use timestamps reais dos cortes.
   **Sem vídeo:** rotule como "estrutura provável" (Inferido).
4. **Fatores de retenção** — open loops, revelação adiada, frequência de corte
   (do `cuts.txt`), micro-payoffs, contraste, progressão. Força + evidência.
5. **Avaliação criativa (0–5)** — clareza do hook, curiosidade, carga emocional,
   força da promessa, progressão, payoff, retenção, originalidade, facilidade de
   adaptação. **Só pontue o que tem evidência**; marque confiança; nunca pontue a
   fala se ela está Indisponível.

### Fase 2 — Padrão abstrato + o que NÃO copiar

Destile o **mecanismo abstrato reutilizável** (ex.: "resultado antecipado +
identidade ocultada + open loop + revelação + reação") e liste:

- **Adaptável** (mecanismos): tipo de hook, ordem de informação, uso de
  curiosidade/contraste, duração relativa dos blocos, tipo de CTA, ritmo conceitual.
- **NÃO copiar** (literal): texto, roteiro, personagens, identidade visual,
  música, sequência exata de cenas, piadas, voz/aparência do criador, marca.

### Fase 3 — Acionar o roteirista (roteiro ORIGINAL)

Acione o agent **`roteirista`** passando como insumo o **padrão abstrato** + os
**elementos adaptáveis** + a **lista do que NÃO copiar** + o tema/nicho do canal
para o vídeo novo (peça ao usuário o tema se ele não disse — o canal é técnico:
bancos de dados, LLMs/custo de token, engenharia de alta demanda, etc.).

O roteirista entrega no formato dele (tags de formato, ator & arco, mapa de
cenas com frames, beat da virada/drop, dicionário pt/en/es, CTA de 2 lados, notas
pro engenheiro), seguindo as 3 regras obrigatórias. **Reforce no prompt do
roteirista:** "inspirado no MECANISMO, não no conteúdo — assunto, texto,
personagens, visual e payoff são originais do canal; não reproduza o vídeo-fonte".

> Se o usuário só pediu a **análise** (sem roteiro), pare na Fase 2 e ofereça a
> Fase 3. Se pediu "roteiro inspirado nisso", siga até a Fase 3.

## Formato de saída da análise (Markdown)

1. **Resumo executivo** (≤5 linhas) — o que a referência faz + nível de acesso
   alcançado (vídeo acessado? só metadados?).
2. **Fontes disponíveis** — checklist (vídeo acessado / caption / frames /
   descrição do usuário / métricas). Seja honesto sobre o que faltou.
3. **Análise** — Hook · Mecanismos · Estrutura · Retenção · Avaliação 0–5, cada
   item **rotulado** Observado/Extraído/Inferido/Indisponível com confiança.
4. **Padrão abstrato + Adaptável + Não-copiar.**
5. **Limitações** — termine SEMPRE listando o que não deu pra verificar (fala,
   ritmo de áudio fino, retenção real, métricas privadas, causa do desempenho).
6. **(se Fase 3)** o roteiro original entregue pelo roteirista.

## Critérios de qualidade

Indicar fontes claramente · separar fato de hipótese · informar confiança · ser
temporalmente específico só quando houver vídeo · identificar **mecanismos**, não
só resumir · gerar adaptação original · **nunca** prometer viralização nem
inventar caption/transcrição ausente · nunca entregar cópia quase idêntica.
