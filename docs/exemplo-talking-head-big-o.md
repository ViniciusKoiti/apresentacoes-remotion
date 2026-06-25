# Exemplo — vídeo "talking-head + B-roll Remotion": Big O

Demonstra a técnica que discutimos: **você gravado** é a espinha (hook + CTA, dá
autoridade), e o **motion graphics Remotion** entra como B-roll nos momentos
técnicos, com a sua voz por cima. O B-roll é a composição `BigOExplainerVideo`
(renderizada de verdade neste repo); o segmento gravado você capta depois e
costura por cima seguindo o "Plano de montagem".

- **Tema:** Big O — por que medir o *crescimento* do custo, não o tempo no relógio.
- **Ator único:** a **entrada `n`** (uma fila de caixas que cresce de 8 → 1.000.000).
  A mesma fila aparece no hook, é varrida na força bruta e vira as curvas do gráfico.
- **Formato:** 1080×1350 (4:5) + variante Reel 9:16. ~24s, 30fps (720 frames).
- **Legenda:** burned-in via `@remotion/captions` + Whisper sobre a SUA fala (ver
  "Plano de montagem"). O B-roll já tem texto na tela; a legenda cobre só os
  trechos em que aparece o seu rosto falando.

## Roteiro (fala + marcação câmera × B-roll)

| Beat | Tempo | Quem aparece | Fala (VO/câmera) | Tela |
|------|-------|--------------|------------------|------|
| 1 Hook | 0–4s | **[VOCÊ na câmera]** | "Esse código roda em 1 segundo com 10 itens. Com 1 milhão, ele trava. Big O explica por quê — em 20 segundos." | Seu rosto, fullscreen. Legenda burned-in. |
| 2 A entrada | 4–9s | [B-ROLL] + sua VO | "Big O não mede tempo no relógio. Mede como o custo **cresce** quando a entrada cresce." | Fila de caixas `n` crescendo 8→64; selo "n = tamanho da entrada". |
| 3 O(1) vs O(n) | 9–14s | [B-ROLL] + sua VO | "Pegar o primeiro item é O(1): não importa o tamanho. Procurar um item varrendo tudo é O(n): dobrou a entrada, dobrou o trabalho." | A mesma fila: acesso direto (verde, 1 passo) × varredura (vermelho, n passos com contador). |
| 4 As curvas | 14–19s | [B-ROLL] + sua VO | "Coloca lado a lado e a diferença salta: O(log n) quase não sobe, O(n) é reta, O(n²) dispara." | `<ComplexityChart>` desenhando O(1), O(log n), O(n), O(n²). |
| 5 Payoff | 19–22s | [B-ROLL] + sua VO | "Com 1 milhão de itens: busca binária faz 20 passos. Força bruta, 1 milhão. O(n²), um trilhão." | Payoff `n = 1.000.000` → `O(log n) 20` · `O(n) 1.000.000` · `O(n²) 1.000.000.000.000`. |
| 6 CTA | 22–24s | **[VOCÊ na câmera]** | "Qual Big O você mais cai em armadilha? Comenta aí." | Seu rosto + pergunta. Fade pro fundo no fim (loop). |

Beats 2–5 = composição `BigOExplainerVideo` (B-roll). Beats 1 e 6 = você gravado.

## Plano de montagem (como costurar a sua gravação)

1. **Grave** os beats 1 e 6 (câmera, ~6s no total) + a narração dos beats 2–5
   (pode gravar a fala inteira de uma vez como áudio guia).
2. **Legende sua fala** com a ferramenta instalada:
   - `@remotion/captions` + `@remotion/install-whisper-cpp` transcrevem seu áudio
     localmente (roda no Linux/WSL2, sem SaaS) e geram os tokens com timestamps.
   - Queime as legendas só sobre os trechos com seu rosto (beats 1 e 6).
3. **Monte** numa timeline simples (CapCut/Resolve grátis, ou outra comp Remotion):
   - 0–4s: seu rosto (beat 1, fullscreen).
   - 4–22s: `out/big-o-explainer.mp4` (B-roll) com a sua narração por cima.
   - 22–24s: seu rosto (beat 6) + fade final.
4. **Reel 9:16:** use `BigOExplainerVideoReel` para o B-roll; o seu rosto vai na
   área segura central.

> Por que assim: você só grava ~6s de rosto + uma narração; o trabalho visual
> pesado (o que diferencia o canal) continua sendo gerado por código, on-brand.
> Testar primeiro só o hook gravado evita travar a cadência do plano de 30 dias.

## Cores do tema

`n`/entrada `#38bdf8` (ciano) · O(1)/rápido `#34d399` (verde) · O(n)/varredura
`#f87171` (vermelho) · O(log n) `#a78bfa` (roxo) · acento/selo `#fbbf24` (âmbar)
