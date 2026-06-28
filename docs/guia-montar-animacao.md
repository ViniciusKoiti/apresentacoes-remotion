# Guia — como montar a animação de um vídeo novo

> Playbook **prescritivo e olhando pra frente**: as regras de layout/animação que
> todo vídeo NOVO deve seguir. Os números vêm da pesquisa verificada em
> [`docs/deep-research/melhorias-layout-videos.md`](deep-research/melhorias-layout-videos.md)
> (cada item marca a evidência). Não é sobre consertar vídeo antigo — é o molde
> dos próximos.
>
> **Princípio:** o kit (`src/lib/`) já embute os defaults seguros. Montar uma
> animação = **compor os primitivos existentes** com estes parâmetros, não
> reinventar curva de easing, tamanho de fonte ou margem na mão.

---

## 0. O que já vem pronto (não precisa configurar)

Use os primitivos e você herda isto de graça:

- **`<ReelFrame>`** — margem inferior default **360px** (tira o CTA da zona da UI
  do IG/TikTok). Nunca passe `bottom` menor que isso na variante Reel.
- **`useAnimateIn` / `<CaptionText>`** — entrada já em **ease-out** (curva de
  desaceleração do Material). Não reimplemente fade/slide com `interpolate` linear.
- **`<CaptionText neon>`** — glow é **ignorado automaticamente abaixo de 40px**
  (inclusive quando `fitWidth` encolhe a fonte numa tradução longa).

> Se você está escrevendo `interpolate(...)` à mão para um fade-in, pare: use
> `useAnimateIn`. Só caia no `interpolate` cru para movimento que o hook não cobre.

---

## 1. Enquadramento — onde o conteúdo pode ficar

- **Reel 9:16:** todo conteúdo dentro do `<ReelFrame>`. A faixa segura útil é o
  **centro vertical (~15–65% da altura)** — o olho trava no terço do meio em vídeo
  vertical, e os overlays comem ~140px no topo e **340–480px na base**. *(FORTE em
  direção: Meta % / TikTok)*
- **Não coloque** texto que precisa ser lido nem o CTA no terço inferior do frame
  bruto — fica sob a legenda/ações.
- **Centralize o protagonista.** Regra dos terços vale só para elementos
  secundários e no eixo horizontal.
- Feed 4:5 (1080×1350) e carrossel: mesma lógica, sem os overlays — pode usar mais
  a altura, mas mantenha respiro nas bordas (padding do `SceneLayout`: 72/64px).

## 2. Tipografia — pisos de tamanho

Texto carrega o significado (não há narração) → erre para o **maior/mais lento**.

| Papel | Tamanho | Componente |
|-------|---------|-----------|
| Número-herói / payoff | 88–96px+ | `<NeonText>` |
| Título de cena | 52px (`title`) | `<CaptionText size="title">` |
| Headline forte | 72px (`headline`) | `<CaptionText size="headline">` |
| Corpo / subtítulo | 36px (`body`) / 32px (sub) | `<CaptionText size="body">` |
| Termo de código / chip | 18–22px **mono** | `<CodeBadge>` |
| **Piso absoluto de qualquer texto legível** | **≥24px** | — |

- **Nunca** abaixo de **24px** para texto que precisa ser lido (é o piso "texto
  grande" da WCAG). Labels de grafo, rótulos de eixo, legendas: ≥24px. *(FORTE:
  WCAG; o antigo 13–14px de label de nó é proibido daqui pra frente.)*
- **≤2 linhas e ~≤40 caracteres por linha** na tela ao mesmo tempo. *(FORTE:
  Netflix 42cpl/2 linhas, BBC.)*
- **Mono** (`CodeBadge`) só para literais de código/identificadores (`ctid`,
  `8 KB`, `<=>`) — clareza simbólica, não velocidade. Prosa = sans.
- **Multi-idioma:** texto de largura fixa usa `CaptionText fitWidth` / `<FitText>`
  (encolhe, nunca cresce) — a tradução mais longa cabe no mesmo espaço.

## 3. Hierarquia — uma ideia por beat

- **Um foco por beat:** título **OU** sub **OU** badge novo — não os três juntos.
  *(craft consenso; nossa diretriz 6.)*
- Se a cena tem 3+ elementos (título + legenda + gráfico + selo), **não mostre
  tudo de uma vez** → revelação progressiva (seção 8).
- HUD/contador conta a história melhor que uma frase — prefira número animado a
  legenda explicativa.

## 4. Movimento — como animar a entrada e a saída

- **Entrada = ease-out** (entra rápido, desacelera). Já é o default de
  `useAnimateIn`/`CaptionText`. Para movimento custom: `Easing.out(Easing.cubic)`.
- **Saída = ease-in** e **mais curta que a entrada** (ex.: enter 10f / exit 8f, como
  o `<SceneSlide>`). *(FORTE: Material; NN/g.)*
- **Duração de entrada:** ~10–18 frames (≈0,33–0,6s). Não passe de ~0,6s para um
  único elemento.
- **Stagger entre itens de uma lista:** 6–10 frames. Springs (`useSpringIn`) para
  cards; fade+slide (`useAnimateIn`) para texto.
- **Um movimento por vez.** Animações simultâneas competem e se anulam — e animar
  o texto *enquanto ele é lido* atrapalha (deixe assentar, **depois** pulse cor/
  glow, como o `<NeonText>` faz). *(FORTE: NN/g + peer-reviewed.)*
- **Corte seco** (sem wipe) só na virada-chave (problema→solução), casado com o
  drop musical. O resto das transições: push horizontal (`<SceneSlide>`).

## 5. Tempo de leitura — quanto o texto fica na tela

- Conta **depois** de a animação de entrada terminar (texto já assentado).
- Piso conservador **~15 caracteres/segundo**: linha de 30 chars ≈ **2,0s**; de
  45 chars ≈ **3,0s** mínimos parados. Sem áudio de apoio, **vá mais lento** que
  isso. *(FORTE: BBC/Netflix.)*

## 6. Cor e glow

- Fundo **cinza quase-preto** (`#111318`), texto **off-white** (`#f5f7fa`) — não
  #000/#FFF puros. *(FORTE: Material.)* A paleta do kit já passa WCAG folgado.
- **Body em peso médio (500)**, não ultra-bold, em fundo escuro (evita halação).
  Reserve 700–800 para títulos grandes. *(FORTE: CHI 2023.)*
- **Glow só em ≥40px** (número-herói, headline, borda/SVG de foco). Nunca em corpo,
  chip ou label — o halo borra a borda e custa leitura, pior para quem é mais
  velho. *(FORTE: peer-reviewed.)* O `CaptionText` já bloqueia sozinho <40px.
- Glow é **acento/foco**, não default. Ligar conscientemente; um destaque por tela.

## 7. Números grandes e diagramas

- **Payoff num beat só, na mesma tela** (ex.: `1.000.000 → 20`). Não dilua em
  cenas que exigem memória. *(FORTE: memória de trabalho 4–7 itens.)*
- **Ancore o número abstrato** a um referente concreto e **anime a mudança de
  escala** ("Powers of Ten") para a magnitude ser *sentida*.
- **Evite eixo logarítmico** para público leigo (engana sobre proporção); se a
  curva exige (Big-O), rotule bem e mostre *forma*, não ratio exato. *(FORTE:
  arXiv 2024.)*
- Gráfico em tela de celular = **versão simples**, não o do desktop encolhido:
  ≤3–4 cores, empilhar na vertical, fonte ≥24px. Use `<BarChart>` /
  `<ComplexityChart>` / `<AnimatedGraph>` do kit.

## 8. Foco dirigido / revelação progressiva

- Cena densa → **`<FocusGroup>` + `<Focusable>`**: escurece o resto, acende o bloco
  explicado. É a base canônica de reduzir carga cognitiva (Nielsen 1995). *(FORTE.)*
- Revele em passos (step-by-step) ou conforme o beat (contextual) — nunca o
  diagrama inteiro de uma vez.

---

## Checklist final por cena (antes de renderizar)

- [ ] Conteúdo dentro da faixa central; CTA fora do terço inferior do frame bruto.
- [ ] Nenhum texto legível < 24px; ≤2 linhas / ~40 chars por linha.
- [ ] Um foco por beat (título OU sub OU badge).
- [ ] Entrada ease-out (via `useAnimateIn`/`CaptionText`); saída mais curta.
- [ ] Um movimento por vez; texto assenta antes de pulsar.
- [ ] Texto fica parado ≥ (nº de chars ÷ 15) segundos.
- [ ] Glow só em ≥40px / borda / SVG de foco.
- [ ] Payoff numérico num beat só, com âncora concreta.
- [ ] Cena densa usa `<FocusGroup>`.
- [ ] `npm run check` limpo.

> Evidência completa e níveis de confiança: `docs/deep-research/melhorias-layout-videos.md`.
> O que **não** usar (números não-rastreáveis): regra 6 do `CLAUDE.md`.
