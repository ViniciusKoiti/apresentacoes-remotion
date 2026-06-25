# Anatomia de postagens que chamam atenção

> Playbook prático de **atenção** para conteúdo técnico em vídeo curto + carrossel
> (Instagram/LinkedIn, identidade neon/terminal). Complementa a seção "Como montar
> uma postagem" do [`CLAUDE.md`](../CLAUDE.md) (que cobre formato/estratégia); aqui
> o foco é o **craft de fisgar e segurar a atenção**.
>
> **Como ler os selos de confiança:**
> - 🟢 **Evidência** — sustentado pelo deep-research verificado ([`deep-research/melhorias-pipeline.md`](deep-research/melhorias-pipeline.md), fontes primárias).
> - 🔵 **Padrão provado aqui** — regra editorial que este repositório já aplica e validou na prática (diretrizes do CLAUDE.md).
> - ⚪ **Craft** — heurística de ofício bem-estabelecida, sem número específico atrelado (use como princípio, não como métrica).
> - 🔴 **Não usar** — falhou na verificação adversarial; listado para evitar.

---

## Princípio central

🟢 **A distribuição é decidida nos primeiros ~1,5s (Reel) / no slide 1 (carrossel).**
As plataformas testam a peça numa pequena audiência e expandem (ou não) conforme o
*skip/swipe-away rate*. Logo, **a atenção não é o objetivo do post — é o pedágio
para o post existir.** Tudo abaixo serve a essa primeira fração de segundo e à
manutenção dela.

⚪ Atenção tem dois momentos distintos, e os dois precisam ser projetados:
1. **Fisgar** (stop/swipe): fazer o dedo parar. É visual e instantâneo.
2. **Segurar** (retenção): dar motivo para continuar a cada beat. É estrutural.

---

## 1. O hook — taxonomia para conteúdo técnico

O hook é uma **promessa de valor ou uma tensão não-resolvida** plantada antes de
qualquer explicação. Tipos que funcionam para o nosso conteúdo (combine 1–2, não
todos):

| Hook | Como soa | Exemplo do nosso acervo |
|------|----------|--------------------------|
| 🔵 **Invertido (dor no frame 0)** | mostra o problema concreto *acontecendo*, não o conceito | query `LIKE "%tênis%"` carimbada com ✗ (vector-db) |
| ⚪ **Curiosity gap / open loop** | abre uma pergunta que exige a resposta | "e se o banco buscasse por *significado*?" |
| ⚪ **Payoff-shock (número)** | um contraste numérico chocante | `1.000.000 → 20` comparações; "output custa **5×**" |
| ⚪ **Contrarian / tensão** | desafia uma crença comum | "margem do provedor" ~~riscado~~ → "é física do hardware" |
| ⚪ **Stakes** | o que você perde por não saber | "a resposta é onde mora a conta" |
| ⚪ **Pattern interrupt** | algo visual inesperado no primeiro frame | a "linha" de planilha que vira página de 8 KB |

🔵 **Regra de ouro do hook (provada aqui):** abra com a **dor/tensão concreta**,
nunca com afirmação abstrata ou title-card institucional. A tese/pergunta vem
*depois* do conflito visual.

---

## 2. Anatomia do primeiro frame / slide 1

⚪ Checklist do que faz o dedo parar:

- **Movimento real no frame 0** (Reel) — algo já entrando/quebrando/carimbando.
  Title-card parado = scroll. 🔴 Abrir com logo/capa institucional.
- **Um único ponto focal** — o olho não escolhe entre 3 coisas; ele rola.
- **Contraste alto e legível em miniatura** — se não funciona no tamanho de
  polegar, não funciona no feed. (Casa com a auditoria de legibilidade:
  [`auditoria-qualidade-componentes.md`](auditoria-qualidade-componentes.md) §3.)
- **Texto curto e grande** — 3–6 palavras que cabem num olhar.
- 🔵 **No carrossel, o slide 1 É o hook** — promete/provoca; não é capa. O leitor
  decide deslizar ali.

---

## 3. Segurar a atenção depois do hook

🔵 Padrões editoriais já provados neste projeto (diretrizes do CLAUDE.md):

- **Uma ideia legível por beat/slide** — título OU sub OU badge novo, não os três.
  HUDs (contadores, badges) contam melhor que frases.
- **Payoff concentrado num beat só** — o contraste-chave (`1M → 20`) numa tela
  única, não diluído em cenas que exigem memória.
- **Corte com movimento** — transições com push horizontal; exceção deliberada: a
  virada problema→solução é **corte seco + drop musical** (mais forte que wipe).
- **Sem conclusão redundante** — se a penúltima cena já entregou o argumento, a
  última vira CTA. Devolver o tempo ao vídeo sobe o *completion*.
- **Loop invisível** — fade pro fundo nos últimos ~12 frames → a emenda do loop
  some → replays (que contam como watch-time). 🟢 Completion pesa mais que duração.

---

## 4. O que faz **salvar** e **compartilhar** (profundidade, não só alcance)

🟢 No LinkedIn o carrossel é o formato de maior engajamento; saves/compartilhamentos
são o sinal de profundidade. ⚪ O que dispara cada um:

- **Salvar** = utilidade futura. O slide-**coração** ("como fazer", checklist,
  número que vou querer reconsultar). Todo carrossel precisa de **um** slide que a
  pessoa salva para depois.
- **Compartilhar** = identidade ("isso me representa") ou insight contra-intuitivo
  ("não sabia disso"). Frases-tese compartilháveis ajudam.
- **Comentar** = a pergunta de 2 lados defensáveis no fecho ("Postgres ou banco
  dedicado?").
- 🔵 **Ângulo deslocado** entre vídeo e carrossel — quem viu o Reel ainda leva algo
  novo no carrossel (ex.: o "onde cortar primeiro" do output-vs-input). Repetir o
  mesmo ângulo desperdiça a segunda peça.

---

## 5. Diferenças por formato

| | Reel (Instagram) — **alcance** | Carrossel-PDF (LinkedIn) — **profundidade** |
|--|--------------------------------|---------------------------------------------|
| Fisga em | ~1,5s de movimento + áudio | slide 1 (texto+visual) |
| Segura por | ritmo/corte/drop, completion | 1 ideia/slide, curiosidade de deslize |
| Mede-se por | alcance/views | saves/comentários |
| Coração | o payoff concentrado | o slide salvável (como-fazer) |

---

## 6. Checklist "isso chama atenção?" (antes de publicar)

Rodar em toda peça — se algum item falhar, voltar antes de renderizar/postar:

- [ ] O frame 0 / slide 1 mostra **dor ou tensão concreta** (não abstração/capa)?
- [ ] Há **movimento real** no primeiro frame do Reel?
- [ ] **Um** ponto focal, legível em miniatura?
- [ ] O hook cabe num olhar (3–6 palavras)?
- [ ] **Uma ideia** por beat/slide (não três)?
- [ ] O **payoff** aparece num beat só, na mesma tela?
- [ ] A última cena é **CTA**, não repetição da conclusão?
- [ ] O carrossel tem **um slide salvável** (coração) e **ângulo deslocado** do Reel?
- [ ] Fecho com **pergunta de 2 lados** + (carrossel) hashtags na legenda?
- [ ] O glow **não** está ferindo a legibilidade do texto?

---

## 7. Anti-padrões — 🔴 não fazer

- Abrir com **title-card abstrato** / capa institucional (perde o swipe).
- Empilhar **3 conceitos** num slide/beat.
- **Conclusão que repete** o que a peça já disse (derruba completion).
- **Glow exagerado** sobre texto pequeno (fere legibilidade *e* é o gargalo nº1 de
  render sem GPU — ver auditoria).
- Otimizar por **números refutados** (não citar nem mirar): "Reel ótimo 60-90s";
  "85% sem som"; "primeiros 3s → +65% de chegar aos 10s"; "vídeo LinkedIn 3×
  texto"; "fonte mín. 40-60px / 30 caracteres por linha".

---

## 8. Casos do nosso acervo (o que já fisgou bem)

- **vector-db** — ator `"tênis de corrida"`: dor no `LIKE` (✗), vira embedding,
  é o nó central da força bruta, encontra o alvo no HNSW. Hook invertido + payoff
  `1M → 20` num beat.
- **output-vs-input** — "1 request" se parte em pergunta×resposta; "**5×**" acende.
  Tese contra-intuitiva ("é física, não margem") no slide 2 do carrossel.
- **storage-page** — a "linha" de planilha carimbada ✗ → a página de 8 KB. Pattern
  interrupt + ator único (`<StoragePage>`) atravessando vídeo e carrossel.

> Estes três são a referência viva de "como abrir": dor concreta + ator único +
> payoff concentrado. Toda peça nova deveria ter um equivalente claro de cada.
