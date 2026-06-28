# Deep-research — melhorias de LAYOUT dos vídeos

> Pesquisa verificada (jun/2026) cruzando **evidência externa** (5 frentes de
> busca web, fontes primárias priorizadas, achados rotulados por confiança) com
> a **auditoria interna do código** (tipografia, composição, cor/glow, timing,
> densidade de dados de todas as apresentações). Objetivo: diretrizes concretas,
> cada uma apontando o arquivo/cena a mudar.
>
> **Como ler a confiança:** `FORTE` = fonte primária (W3C/WCAG, Material Design,
> Apple HIG, BBC/Netflix, docs oficiais de plataforma, estudo peer-reviewed) ·
> `DIRECIONAL` = blog/agência convergente, sem fonte primária · `NÃO-RASTREÁVEL`
> = número que circula muito mas sem origem primária → **não usar** (alimenta a
> regra 6 do CLAUDE.md).
>
> Nota de método: a skill `deep-research` (workflow em background) **morreu 3×**
> ao ser interrompida entre sessões; a pesquisa foi refeita com agentes paralelos
> dentro do turno (mais robusto a interrupção). Lição registrada na memória.

---

## TL;DR — ações priorizadas (impacto × confiança)

| # | Ação | Arquivo | Confiança | Custo |
|---|------|---------|-----------|-------|
| **P1** | Subir a margem inferior do Reel de 260→~360–400px (zona de UI é maior do que assumimos) | `src/lib/components/ReelFrame.tsx:44` | FORTE (direção) | **grátis** — não encolhe o conteúdo |
| **P2** | Labels de nó de grafo a 13–14px → ≥24px; cortar a 2ª linha do nó | `src/lib/graph/GraphNode.tsx` | FORTE (WCAG/legibilidade) | baixo |
| **P3** | Disciplina de glow: halo de 28px só em texto ≥40px; nunca `neon` em body/CodeBadge/labels | `src/lib/fx/neon.ts` + auditar usos | FORTE (peer-reviewed) | baixo |
| **P4** | Easing de entrada linear → ease-out | `src/lib/hooks/useAnimateIn.ts:39-43` | FORTE (Material) | baixo |
| **P5** | Auditar tempo de permanência do texto (≥ nº-de-chars/15 s, já assentado) | cenas com troca rápida de texto | FORTE (BBC/Netflix) | médio |
| **P6** | `Scene4Table` (4 elementos) → revelação progressiva / `FocusGroup` / tirar o selo | `src/presentations/output-vs-input/scenes/Scene4Table.tsx` | FORTE (Nielsen) | médio |

E **o que já está certo** (vindicado pela pesquisa) está na seção final — não mexer.

---

## 1. Zona segura / composição vertical

**Achado-chave (FORTE em direção, DIRECIONAL no pixel exato):** nem Meta nem
TikTok publicam tabela de pixels. A Meta expressa a área segura em **percentuais
(~14% topo / ~35% base / 6% laterais)**; o TikTok diz que a zona é **variável**
(depende do tamanho da legenda) e manda **baixar o template**. Todo número de
pixel exato é engenharia-reversa de agência (ranges, não pontos).

- Consenso cruzado: o overlay **inferior** come **~340–500px** (≈17–26% de 1920)
  — *mais* que o topo. O da direita (rail de like/comentar/share) come ~60–165px.
- Posição do texto: **faixa central vertical (~15–65% da altura)**; em vídeo
  vertical o olho trava no terço do meio. Regra dos terços vale só no horizontal
  e para elementos secundários.

**Cruzamento com o código:** o `<ReelFrame>` assume **base de 260px** —
*abaixo* do consenso. Com `contentWidth=1080 = largura do frame`, a `scale` fica
**presa em 1.0** até a base passar de ~430px → **dá pra subir a base para
360–400px sem encolher nada**, só empurrando o conteúdo para fora do overlay.
Hoje o conteúdo mais baixo (CTA, selos) fica a ~345px da base — bem na borda da
zona de risco.

> ⚠️ **NÃO-RASTREÁVEL:** qualquer regra de "máximo N elementos por tela". É
> heurística de ofício (boa), não lei medida. Nossa regra "uma ideia legível por
> beat" é tão fundamentada quanto qualquer coisa publicada — mantém.

**Fontes:** TikTok Ads Help (oficial, zona variável) · Meta Reels ad guidance
(percentual) · agências (kreatli, zeely, minta — ranges) · social.colostate.edu
(viés central).

---

## 2. Tipografia (texto sem áudio carrega o significado)

Não existe norma para *exatamente* nosso caso (texto-como-significado, mobile,
com código). As fontes primárias mais próximas são normas de legenda (BBC,
Netflix, FCC) e WCAG — tratar como **piso de legibilidade**, não molde perfeito.

- **Piso de tamanho (FORTE, BBC):** altura de linha = **8% da altura do frame**
  (16:9/1:1) e **4.5%** (9:16). Para nós: 1080×**1350** → ~**108px** de altura de
  linha; 9:16 1080×1920 → ~**86px**. É piso para *legenda* (lida em paralelo à
  ação); nosso texto é o conteúdo central, então serve de referência, não de lei.
  Mesmo assim: **13–14px dos labels de grafo é indefensável** — abaixo até do
  "texto grande" da WCAG (24px). **Subir ≥24px.**
- **WCAG "texto grande" (FORTE):** ≥24px normal ou ≥18.5px bold — acima disso o
  contraste exigido relaxa para 3:1.
- **Densidade (FORTE, Netflix/BBC):** máx **~42 chars/linha**, **≤2 linhas**,
  preferir 1. Sem áudio de apoio, **ficar abaixo desses tetos**.
- **Mono vs sans (DIRECIONAL/fraco):** **não há** evidência de que mono leia mais
  rápido; o caso do mono é **clareza simbólica** (alinhamento, `l/1/I`, `O/0`,
  "isto é código"). Nosso uso de `CodeBadge` mono para `ctid`, `8 KB` está certo.
- **Kinetic typography (DIRECIONAL+):** animar/acender palavra-chave para guiar o
  olho é apoiado *em princípio* — desde que **não rápido demais** e com easing
  suave. Vindica `NeonText` "acende e troca de cor na ênfase". **Mas:** não animar
  o texto *enquanto ele está sendo lido* (conflito intra-canal — decodificar
  linguagem vs processar objeto em movimento). Deixar assentar → só então pulsar
  cor/glow (que é o que o `NeonText` já faz: entrada 16f, ênfase depois).
- **Peso em fundo escuro (FORTE, CHI 2023 "How bold can we be?"):** dark mode
  pede peso **menor** que light mode para igual legibilidade (contra a halação).
  Nosso body peso 500 (médio) está certo; reservar 700–800 para títulos grandes.

> ⚠️ **NÃO-RASTREÁVEL:** "mono lê mais rápido"; "kinetic typography +40% de
> retenção" (blog de SEO, sem estudo). **Não citar.**

**Fontes:** BBC Subtitle Guidelines · Netflix Timed Text Style Guide · W3C WCAG
2.1 SC 1.4.3 · FCC 47 CFR §79.103 · ACM CHI 2023.

---

## 3. Cor, contraste e glow/neon

- **Contraste (FORTE, W3C):** 4.5:1 normal · 3:1 grande (≥24px/≥18.5px bold) ·
  7:1 AAA. **Ressalva:** WCAG cobre página/imagem-de-texto, **não** texto em
  vídeo — usar como piso auto-imposto, não norma que se aplica legalmente.
  - **Verificação da nossa paleta sobre `#111318`:** todos os acentos passam
    folgado — off-white `#f5f7fa` ≈17:1; cinza secundário `#aab2c0` ≈8.6:1;
    ciano `#38bdf8` ≈9:1; âmbar `#fbbf24` ≈11:1; roxo `#a78bfa` ≈7.3:1; vermelho
    `#f87171` ≈7:1; verde `#34d399` ≈10:1. **Contraste-base não é problema.**
- **Fundo/texto dark (FORTE, Material):** usar **cinza quase-preto** (classe
  #121212), não #000, e **off-white (~87%)** no body, não #FFF puro — branco puro
  "vibra" e borra em fundo escuro. Nosso `bg #111318` + `textPrimary #f5f7fa` já
  seguem isso. ✓
- **Glow é o verdadeiro risco (FORTE, peer-reviewed):** borda borrada **reduz**
  legibilidade, e **pior para quem é mais velho** (PMC5256463). Glow = degradar a
  borda de propósito. **Nenhuma fonte** endossa glow como ajuda de leitura *do
  próprio texto que brilha*. Uso defensável: glow como **separação/foco** (levantar
  o elemento do fundo, dirigir atenção) — mas no instante em que o halo amolece a
  borda da letra, virou halação e custa leitura.
  - **Ação:** `neonText()` usa halo externo de até **28px** (`neon.ts:24-30`).
    Manter glow forte só em **número-herói/headline ≥40px** (idealmente o
    `NeonText` 96px). **Nunca** ligar `neon` em `CaptionText` body (36px),
    `CodeBadge` (18px) ou labels de grafo. Auditar usos da prop `neon`.
- **Saturação (DIRECIONAL):** cores muito saturadas em fundo escuro intensificam
  a halação e o "vibrar" de bordas; recomenda-se **dessaturar a paleta no dark
  mode**. Amarelo/âmbar quente lê bem em fundo escuro (cf. nosso `#fbbf24`).

> Vindica a **diretriz 6** ("não exagerar o glow a ponto de ferir a legibilidade")
> — agora com base peer-reviewed, não só intuição.

**Fontes:** W3C WCAG 2.1 (1.4.3, 1.4.6, 1.4.11) · Material Design dark theme ·
*Cognitive Research* 2016 (PMC5256463) · Wikipedia "neon color spreading".

---

## 4. Timing de animação e ritmo

- **Durações (FORTE, Material/NN-g):** UI 100–500ms; típico 200–300ms; ≥500ms
  "lento/intrusivo". **Saída mais curta que entrada.**
  - Nosso `SceneSlide` (enter 10f≈330ms, exit 8f≈266ms) segue a assimetria ✓.
  - `useAnimateIn` default 18f≈600ms é folgado para *UI*, mas **aceitável em
    vídeo** (leitura > snappiness). Não é urgente encurtar.
- **Easing (FORTE, Material):** entrada = **ease-out** (`cubic-bezier(0,0,0.2,1)`);
  saída = **ease-in**; movimento interno = standard.
  - **Ação:** `useAnimateIn` usa `interpolate` **linear** (`useAnimateIn.ts:39-43`).
    Trocar por `Easing.out(Easing.cubic)` deixa toda entrada mais natural — uma
    mudança central que melhora todas as cenas de uma vez.
- **Movimento simultâneo (FORTE, NN-g + peer-reviewed):** animações concorrentes
  se anulam (cada uma perde poder de atrair atenção); animação impõe carga
  cognitiva e **não é inerentemente melhor que estático**. Pistas que guiam o olho
  para a região certa na hora certa ajudam a compreensão. → reforça foco dirigido
  e "uma coisa se movendo por beat".
- **Tempo de leitura (FORTE, BBC/Netflix):** 15–20 cps; conservador **15–17 cps**.
  Uma linha de 30 chars precisa de **~1.8–2.0s** assentada; 45 chars **~2.6–3.0s**
  — contado **depois** de a entrada terminar. Sem áudio, **ficar mais lento** que
  esses tetos. **Ação:** auditar cenas com troca rápida de texto.
- **Stagger:** convenção 50–100ms; nosso 6–10f (200–330ms) é mais lento — OK e
  até melhor para leitura em vídeo.

> ⚠️ **NÃO-RASTREÁVEL:** o "Apple 100–500ms" (não está nos docs da Apple) e o
> "stagger 50–200ms" (defaults de lib, sem fonte). Convenções, não evidência.

**Fontes:** Material Design 3 (motion tokens/easing) · M2 speed · NN/g (animation
duration & purpose) · Apple HIG Motion · De Koning et al. (CHB) · Netflix/BBC.

---

## 5. Dados densos em tela pequena + retenção

- **Dataviz mobile (DIRECIONAL, Nadieh Bremer):** não encolher o gráfico do
  desktop — **fazer um mais simples**: escalar fonte **não-linearmente**,
  empilhar na vertical, 3–4 cores, uma pergunta por tela. Casa com a diretriz 6.
- **Números grandes (FORTE, arXiv 2024 "Lost in Magnitudes"):** escala **linear
  quebra** além de ~3 ordens de grandeza; **escala log engana leigos** (ruim para
  ratios). Para o público geral, **ancorar a um referente concreto** e **animar a
  mudança de escala** ("Powers of Ten"); memória de trabalho segura só ~4–7 itens
  → **payoff num beat só** (vindica diretriz 3, o `1.000.000 → 20`).
  - Implicação: se algum gráfico usar eixo log para público leigo, reconsiderar.
    O `ComplexityChart` (Big-O) mostra *forma* de curva, não ratio exato — ok,
    mas rotular bem.
- **Revelação progressiva (FORTE, Nielsen 1995):** mostrar só o relevante ao
  passo atual reduz carga cognitiva. É **a base canônica** do nosso
  `<FocusGroup>`/`<Focusable>`. **Ação:** usar **mais** em cenas densas — começar
  por `Scene4Table` (título+legenda+chart+selo).
- **Retenção (separar o forte do folclore):**
  - **FORTE (primário):** "assistir até o fim" é sinal **declarado** de ranking de
    Reels pela *própria* Instagram; "watch time" é sinal declarado do TikTok.
  - **DIRECIONAL:** "completion > duração" em percentuais específicos
    (já rotulado "indicativo" no CLAUDE.md ✓).
  - **NÃO-RASTREÁVEL:** "65%/45% nos 3 primeiros segundos (estudo Facebook)";
    a "regra dos 3 segundos" exata; "loop invisível engana o algoritmo". O loop é
    válido **como tática de watch-time** (que é sinal real), mas o "boost por
    enganar o algoritmo" não tem fonte. **Vindica a regra 6 do CLAUDE.md.**

**Fontes:** Visual Cinnamon · arXiv 2404.15150 / 2307.10278 · NN/g & IxDF
(progressive disclosure) · Instagram blog oficial (Mosseri) · TikTok Help Center.

---

## 6. O que já está certo (vindicado — NÃO mexer)

- Fundo cinza quase-preto + off-white (Material). ✓
- Contraste-base de toda a paleta passa WCAG folgado. ✓
- "Uma ideia legível por beat." ✓
- Payoff concentrado num beat com âncora concreta (`1M→20`). ✓
- `FocusGroup`/`Focusable` = revelação progressiva (Nielsen). ✓
- Mono para literais de código (clareza, não velocidade). ✓
- Body peso 500 médio em fundo escuro (CHI 2023). ✓
- `SceneSlide` saída < entrada (assimetria Material). ✓
- `NeonText`: assenta → depois pulsa cor (não anima durante a leitura). ✓
- Glow como **opt-in** (não default). ✓
- A "regra 6" (lista de números a não usar) — **confirmada** pela verificação.

---

## Apêndice — confiança das fontes por frente

| Frente | Mais forte | Mais fraco / flag |
|--------|-----------|-------------------|
| Zona segura | TikTok Ads (zona variável), Meta % | todo pixel exato; "máx N elementos" |
| Tipografia | BBC 8%/4.5%, Netflix 42cpl, WCAG, CHI 2023 | "mono lê mais rápido", "+40% kinetic" |
| Cor/glow | WCAG, Material, PMC5256463 (blur→legibilidade) | halação/saturação (direcional, mas mecanismo provado) |
| Timing | Material tokens/easing, NN/g, De Koning | "Apple 100–500ms", "stagger 50–200ms" |
| Dados/retenção | arXiv magnitudes, Nielsen, IG/TikTok oficiais | "completion>duração" %, "3s", "loop engana" |
