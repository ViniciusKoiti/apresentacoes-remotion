# Roteiro — Reel D9 "Como um B-Tree acha seu dado em O(log n)"

> **v2 — cortado e refocado em 2026-07-03.** O dono avaliou a v1 (implementada,
> com áudio em andamento) e sentiu que o vídeo "não explica bem nada
> exatamente" — 6 cenas tentando cobrir hook + mecanismo + comparação Big-O +
> trade-off de escrita + CTA em 30s diluía o foco. Decisão: **cortar de 6 para
> 4 cenas**, manter só o mecanismo central (como a árvore descarta a maior
> parte do espaço de busca a cada nível) e remover o que é tangencial. V1
> completa fica em `git log` deste arquivo caso precise recuperar algo.
>
> **O que foi cortado e por quê:**
> - **Cenas 1+2 (hook/reframe) fundidas** numa cena só, sem corte entre elas —
>   dor + reframe é 1 ideia (a dor do scan é resolvida pelo reframe), não 2.
> - **`ComplexityChart` removido da Cena 4 (payoff).** A curva O(n)×O(log n) é
>   abstrata demais pra um Reel rápido; o contraste `1.000.000 → 3` já carrega
>   a intuição sozinho, sem precisar do gráfico.
> - **Cena 5 (trade-off do `INSERT`) removida inteira.** É um conceito
>   separado (custo de escrita) — merece vídeo próprio depois na série, não
>   cabe junto sem diluir o foco deste.
> - **Duração: 30s → 20s** (600 frames, 30fps) — menos beats, menos tempo de
>   permanência necessário; bate com a diretriz do canal de completion rate >
>   duração.

Série "Banco por dentro", Semana 2 ("Como o dado é achado"). Composição: `BTreeIndexVideo` (1080×1350 + variante `BTreeIndexVideoReel` 9:16), **20s, 30fps, 600 frames**.

## 0. Tags de formato (`meta.tags`)

```ts
['formato:reel',
 'estrutura:hook-invertido',
 'estrutura:payoff-concentrado',
 'estrutura:loop',
 'i18n:i18n',
 'serie:banco-por-dentro',
 'par:carrossel-irmao',
 'funil:topo']
```

Sem mudança nas tags — a v2 continua batendo em todas.

## 1. Ator & arco (sem mudança de fundo, arco mais compacto)

O protagonista continua **`id = 42`** — a chave buscada, token âmbar. No
**hook+reframe** (cena única) ele fica parado enquanto o scan vermelho varre,
e a virada acontece dentro da MESMA cena quando o reframe revela a raiz
ordenada. No **meio** ele desce raiz→interno→folha (inalterado — é o coração
do vídeo, não foi tocado). No **payoff** chega na folha, acende verde ✓ — o
contraste numérico `1.000.000 → 3` carrega o "aha" sozinho, sem gráfico de
apoio.

## 2. Mapa de cenas (30fps · soma = 600 frames · 20s)

| Cena | Frames | Tempo | Ideia (1 por beat) | Ator nesta cena | Nível |
|------|--------|-------|--------------------|-----------------|-------|
| 1 · Hook+Reframe | 0–149 | 0–5s | Dor (scan vermelho varrendo) → reframe na MESMA cena ("mas está ordenado", raiz aparece) — sem corte entre as duas metades, é 1 ideia só | `id = 42` parado; scan passa; depois pousa na raiz | **3D** (hero card, igual v1 — já corrigido o overlap) |
| 2 · Descida **(virada @150)** | 150–389 | 5–13s | A cada nível, um galho só; o espaço de busca despenca | `id = 42` desce raiz→interno→folha | **2.5D** (inalterado) |
| 3 · Payoff (sem chart) | 390–509 | 13–17s | Achou em 3 saltos — só o contraste numérico grande, sem `ComplexityChart` | `id = 42` na folha, ✓ verde | **3D** (hero, inalterado) |
| 4 · CTA | 510–599 | 17–20s | Pergunta de 2 lados + fade pro loop | token verde ✓ assentado | **2D puro** (inalterado) |

A alternância de profundidade (regra do `CLAUDE.md`) continua valendo: 3D no
hook e no payoff, 2.5D na descida, 2D no CTA — só os limites de frame mudaram.

## 3. Beat da virada / drop

**Corte seco no frame 150** (dentro da transição hook→descida — antes era
210, agora 150 porque a cena 1 encolheu de 210 para 150 frames ao fundir
hook+reframe sem o corte interno). Sonoplasta: reajustar `startFrom` pro novo
downbeat alinhado ao frame 150 (a escolha de faixas em si pode continuar
valendo — só o ponto de corte muda).

**Payoff concentrado (Cena 3, ~frame 460):** `1.000.000 → 3` como ÚNICO
elemento visual do payoff — grande, `NeonText`, sem curva de apoio. Se sobrar
espaço, a linha "Dobrar a base custa +1 salto." pode ficar como sub-texto, mas
NÃO é obrigatória — corte se estiver competindo por atenção com o número.

## 4. Strings i18n — mudanças no dicionário

Reestruturar `BTreeStrings` (interface e os 3 dicts pt/en/es):

- **`scene1` vira a fusão de `scene1`+`scene2` da v1** — mesmos textos-base
  (`headline`/`sub`/`question` da dor + `badge` do reframe "B-Tree: comece
  pela raiz."), agora dentro de UMA cena com dois momentos internos (a headline
  original e o badge do reframe aparecem em sequência dentro do mesmo
  `Scene1HookReframe.tsx`, sem `SceneSlide` entre eles).
- **`scene2` (nova) = `scene3` da v1** (descida) — sem mudança de conteúdo,
  só renomeada.
- **`scene3` (nova) = `scene4` da v1 SEM o campo `complexity`** — remova a
  chave `complexity` da interface e dos 3 dicts (ou mantenha só como
  comentário morto se quiser reaproveitar depois). Mantenha `payoff`
  (`1.000.000 → 3`).
- **`scene4` (nova) = `scene6` da v1** (CTA) — sem mudança.
- **REMOVER inteiramente `scene5`** (trade-off) da interface e dos 3 dicts.

Termos técnicos fora do dicionário continuam os mesmos (`B-Tree`, `O(n)`,
`O(log n)`, `ctid`, `id = 42`) — `INSERT` sai do vocabulário já que a cena que
o usava foi removida.

O `engenheiro-remotion` tem o `i18n.ts` da v1 em
`src/presentations/btree-index/i18n.ts` — editar em cima dele em vez de
reescrever do zero (traduções EN/ES já existem pros textos que sobrevivem).

## 5. CTA (2 lados) + fio condutor

Sem mudança: *"Índice por precaução, ou só quando a query dói?"* + fio
condutor *"A seguir: quando o B-Tree NÃO basta."*

## 6. Notas para o engenheiro (mudanças sobre a v1 já implementada)

**Arquivos a mexer em `src/presentations/btree-index/`:**
- `scenes/Scene1Hook.tsx` + `scenes/Scene2Reframe.tsx` → **fundir num só**
  `scenes/Scene1HookReframe.tsx` (decida se vale reaproveitar a maior parte do
  código de um dos dois como base). Sem `SceneSlide` entre a dor e o reframe —
  é uma transição interna (fade/crossfade dos textos), não um corte de cena.
- `scenes/Scene3Descent.tsx` → renomear pra `scenes/Scene2Descent.tsx` (só
  reindexação, conteúdo igual).
- `scenes/Scene4Payoff.tsx` → renomear pra `scenes/Scene3Payoff.tsx` e
  **remover o `<ComplexityChart>`** — o payoff fica só o card 3D + o
  `NeonText` do contraste numérico.
- `scenes/Scene5Tradeoff.tsx` → **deletar o arquivo**.
- `scenes/Scene6Cta.tsx` → renomear pra `scenes/Scene4Cta.tsx`.
- `Composition.tsx` → atualizar os `<Sequence from durationInFrames>` pros
  novos limites (0–149 / 150–389 / 390–509 / 510–599).
- `index.ts` (`bTreeIndexMeta`) → `durationInFrames: 600` (era 900).
- `Root.tsx` → conferir se o `durationInFrames` das duas `<Composition>`
  (4:5 e Reel) foi atualizado pra 600.
- `AudioTrack.tsx` → **remontar os `<Sequence>` de tensão/drop e os SFX** para
  os novos frames: virada @150 (era 210), payoff ~460 (era 520), CTA ~520
  (era 780). Riser nos ~20 frames antes de 150 (≈130–150). O `sonoplasta` fica
  responsável por isso — não decida o `startFrom` sozinho, só ajuste as
  posições de `<Sequence from>`.
- `ROTEIRO.md` copiado dentro da pasta da apresentação → sobrescrever com este
  arquivo (v2).

**Identidade neon e alternância de profundidade:** sem mudança de regra, só
os frames-limite. Revalide que a Cena 1 (3D) não repete o bug de overlap do
contador com o card — o contador de scan agora precisa terminar/desaparecer
ANTES do reframe (raiz aparecendo), já que os dois eventos estão na mesma cena
sem corte — cuidado pra não empilhar 3 elementos (contador + headline do
reframe + card 3D) ao mesmo tempo na tela.

**Validação:** `npx tsc --noEmit` + stills novos nos frames-chave (0, 80, 150,
300, 460, 590) — os frames antigos de still (`out/_smoke/btree-*.png`) não
valem mais pro novo mapa, gere de novo.

---

Arquivos de referência: mesmos da v1 (ver rodapé), mais o `ROTEIRO.md`/código
já implementado em `src/presentations/btree-index/` como base pra editar em
cima, não recomeçar do zero.
