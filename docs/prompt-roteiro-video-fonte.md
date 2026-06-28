# Prompt — extrair a parte técnica de um vídeo-fonte e gerar o roteiro

Prompt reutilizável para pegar um **vídeo de referência** (onde algo é explicado
em prosa/fala), **destilar só a mecânica técnica** e compilar num **roteiro** já
vetado pelas regras do canal — pronto pra entrar no agent `roteirista` →
`engenheiro-remotion`.

**Como usar:**
1. Edite a seção **PARÂMETROS** (o caso já vem preenchido com a Copa).
2. Cole a **transcrição** (ou link + descrição/legendas) do vídeo-fonte no lugar
   indicado. Quanto mais cru, melhor — o prompt filtra.
3. Cole o bloco abaixo num chat com o Claude Code **neste repo** (ele lê os guias
   e o código). Ele devolve primeiro a EXTRAÇÃO, depois o ROTEIRO.
4. Roteiro aprovado → joga no `roteirista`/`/publicar-dia`.

> O modelo NÃO deve inventar mecanismo que não está no vídeo-fonte nem em
> conhecimento técnico estabelecido. Se faltar dado, ele marca `[LACUNA]` em vez
> de chutar.

---

## O PROMPT (copiar a partir daqui)

```
Você é roteirista de um canal técnico de engenharia de software. Sua tarefa tem
DUAS FASES: primeiro DESTILAR a parte técnica de um vídeo-fonte, depois compilar
um ROTEIRO seguindo as regras do canal. Trabalhe com calma; não pule a Fase 1.

### PARÂMETROS (edite antes de rodar)
- Tema do vídeo: Como funciona, por dentro, o sistema de VENDA DE INGRESSOS da
  Copa do Mundo — foco na ENGENHARIA (não no preço/comercial).
- Recorte técnico desejado: a mecânica de alta demanda — fila virtual, sorteio
  vs ordem de chegada, controle de concorrência por assento, reserva com tempo,
  prevenção de overselling, anti-bot/fila justa, escala/picos. (Ajuste conforme
  o que o vídeo-fonte realmente cobrir.)
- Plataformas-alvo: Instagram Reel 9:16 (alcance) + LinkedIn carrossel-PDF (saves).
- Duração-alvo do Reel: 22–34s. Carrossel: 6–8 slides.
- Idiomas: PT/EN/ES (i18n desde o início; áudio instrumental, agnóstico de idioma).

### VÍDEO-FONTE (cole a transcrição/descrição aqui)
<<<
[COLE AQUI a transcrição, legendas ou resumo do vídeo. Se for só um link, descreva
o que ele explica. Pode ser cru/bagunçado — eu filtro.]
>>>

### FASE 1 — EXTRAÇÃO TÉCNICA (faça primeiro, e me mostre)
Leia o VÍDEO-FONTE e extraia SOMENTE a mecânica técnica, descartando opinião,
marketing, datas comerciais e enrolação. Devolva:
1. FLUXO PASSO A PASSO do sistema (do clique do torcedor até o ingresso emitido),
   em bullets curtos — cada passo = um componente/etapa de engenharia.
2. MECANISMOS-CHAVE (liste e explique em 1 linha cada): ex. fila virtual/waiting
   room, sorteio (seleção aleatória) vs FIFO, lock/reserva de assento, TTL da
   reserva, idempotência/anti-duplo-pedido, fila contra bots, sharding/escala,
   fila de mensagens, cache. Marque quais aparecem no vídeo vs quais são contexto
   técnico estabelecido que você está acrescentando (rotule [DO VÍDEO] / [CONTEXTO]).
3. NÚMEROS/ESCALA citados (usuários simultâneos, assentos, janelas de tempo) —
   ou [LACUNA] se o vídeo não der.
4. O CONTRASTE TÉCNICO mais forte (o "aha"): ex. "FIFO derrubaria o sistema e
   seria injusto → fila aleatória"; ou "1 assento, N pedidos simultâneos → 1 dono
   via lock". Esse contraste vira o payoff.
5. TENSÃO/DOR concreta para o hook: o que dá errado sem essa engenharia (site cai,
   overselling, bot leva tudo, fila injusta).

NÃO invente mecanismo ausente. Onde faltar, escreva [LACUNA] e siga.

### FASE 2 — ROTEIRO (só depois da Fase 1)
Compile o roteiro respeitando, sem exceção:

AS 3 REGRAS INEGOCIÁVEIS
1. ATOR ÚNICO: um mesmo objeto/dado atravessa todas as cenas — aparece na dor do
   hook, reaparece transformado no meio, protagoniza o payoff. Candidatos fortes
   para este tema: **1 pedido de ingresso** que percorre fila→sorteio→lock→pagamento,
   OU **1 assento disputado** por N torcedores ao mesmo tempo. Escolha UM e
   justifique. Sem ator = slide solto = refazer.
2. HOOK INVERTIDO: a DOR concreta no frame 0 (site caindo, ✗, contador de fila
   explodindo, "esgotado" antes de carregar) — não um título abstrato. A tese vem
   depois, como pergunta.
3. PAYOFF CONCENTRADO: o contraste técnico (Fase 1, item 4) num beat só, na mesma
   tela, de preferência numérico (ex.: N pedidos simultâneos → 1 dono).

IDENTIDADE VISUAL (regra 3 do CLAUDE.md): fundo escuro com grade
(`SceneBackground variant="grid"`), destaques neon/luminosos, números/frases que
acendem e trocam de cor (`<NeonText>`), fluxograma animado (`<AnimatedGraph>` com
arestas glow + pacotes de luz correndo — perfeito para "pedido percorrendo a
fila"), foco dirigido (`<FocusGroup>`/`<Focusable>`), logos como protagonistas se
houver.

GUIA DE ANIMAÇÃO/LAYOUT: siga `docs/guia-montar-animacao.md` — tamanhos de fonte
≥24px, uma ideia por beat, entrada ease-out, tempo de permanência do texto
(≥ chars÷15 s), glow só ≥40px, payoff num beat, foco dirigido em cena densa. E as
"Diretrizes de conteúdo" do CLAUDE.md (hook invertido, sem conclusão que repete,
CTA de 2 lados, fade pro loop).

i18n: planeje as strings em PT/EN/ES; termos técnicos (lock, TTL, sharding,
idempotência) ficam fora do dicionário; nada que dependa de trocadilho de uma
língua. Texto de largura fixa via `fitWidth`/`<FitText>`.

REUSO DE COMPONENTES (preferir reusar a inventar): `<AnimatedGraph>` (fila/fluxo,
com `packets` e `breakAt` para falha), `<BarChart>` (picos de demanda, comparação),
`<NeonText>` (números-herói), `<FocusGroup>` (focar cada etapa), `<CodeBadge>`
(termos crus). Se precisar de um componente novo (ex.: uma "fila" visual de fichas),
descreva-o e marque esforço.

NÃO REPETIR temas já cobertos (CAP, ACID, vector DB, Big-O, tokens, página 8KB,
algoritmo genético) — aqui o tema é novo (sistemas de alta demanda/concorrência),
então ok; só não recicle os mesmos visuais.

### SAÍDA DO ROTEIRO (exatamente estes campos)
1. ATOR ÚNICO escolhido + como ele se transforma do hook ao payoff (1 parágrafo).
2. ARCO em 1 frase cada: hook → meio → payoff → CTA.
3. MAPA DE CENAS (tabela) — para um Reel de ~30s a 30fps: | Cena | Frames | Tempo |
   Conteúdo (1 ideia por beat) | Componentes do kit | Texto na tela (curto) |.
   Inclua a virada problema→solução (corte seco + drop) se couber.
4. PAYOFF — o beat exato e o número/contraste.
5. CTA — pergunta de 2 lados defensáveis (ex.: "fila aleatória ou ordem de
   chegada?"), ~2s + fade pro loop.
6. CARROSSEL-PDF irmão (6–8 slides) — ângulo DESLOCADO do vídeo (mais salvável/
   prático), reusando o mesmo ator. Tabela: | Slide | Papel | Conteúdo |.
7. STRINGS i18n (rascunho) — as frases de tela em PT (marque o que traduz).
8. RISCOS/ [LACUNA] — o que faltou no vídeo-fonte e precisa ser confirmado antes
   de codar.

Termine com: o ator final em uma frase + qual o beat do payoff. Não escreva código
de cena — isso é trabalho do `engenheiro-remotion`.
```

---

## Notas (para você, não vão no prompt)

- **Ator provável vencedor:** "1 pedido de ingresso" dá um fluxo lindo no
  `<AnimatedGraph>` (entra na fila → token → sorteio → lock do assento → pagamento
  com TTL → emitido), e o payoff vira "100.000 pedidos no mesmo assento → 1 dono".
  Mas deixe a Fase 1 decidir com base no que o vídeo realmente explica.
- Se o vídeo-fonte for pobre em detalhe técnico, a Fase 1 vai encher de [LACUNA] —
  isso é sinal pra você complementar com 1 fonte técnica antes do roteiro (ou
  rodar a skill `deep-research` sobre "virtual waiting room / high-demand ticketing
  architecture").
- Roteiro aprovado (com ator forte + payoff concentrado) → `roteirista` →
  `engenheiro-remotion`, ou direto `/publicar-dia` se já estiver no plano.
