# Plano de conteúdo — 30 apresentações (tema único)

## Diário de uma avaliação: o que corta custo de verdade em agentes de IA na CLI (e o que é marketing)

Série editorial de **30 apresentações** que são o **diário de uma avaliação
independente**: testei técnicas de redução de custo de tokens em agentes de IA no
terminal e reporto o que realmente economiza — **inclusive o que NÃO funciona.**
PT-BR, dev/engenharia. Tom de caderno de laboratório, não de anúncio.

**Três compromissos editoriais (o oposto de "comercial"):**

1. **Vendor-neutro e cético.** A série não vende ferramenta. As técnicas valem em
   qualquer agente CLI; meu stack de teste foi **OpenCode + LiteLLM** (cito como
   contexto, não como recomendação). Testo a alegação do vendor — às vezes
   *contra* ele.
2. **Só afirmo o que medi.** Número de paper/vendor entra **com a condição e a
   fonte**, marcado como tal. "RouteLLM promete −85%" ≠ "eu economizei 85%". O
   que é estimado é rotulado estimado.
3. **Lidero pela descoberta negativa.** Começo pelo que falha (4 das 14 técnicas
   são marketing) — é o que poupa o tempo de quem lê e o que nenhum vendedor diz.

A cada semana sobe um andar: **o que é → usar bem (tempo) → o que corta custo de
verdade ($) → o que é marketing + como provar o ROI.** Sem pitch, sem funil.

> **Plataforma:** LinkedIn-first (só o LinkedIn está conectado no Postiz). Cada
> "apresentação" é uma peça — **vídeo** (composição Remotion no feed, 4:5/16:9),
> carrossel-PDF, texto storytelling ou enquete. Quando o Instagram entrar, todo
> vídeo vira Reel 9:16 via `<ReelFrame>` sem retrabalho.

> **Eixo de custo:** o plano de tokens (`plano-conteudo-30-dias-economizar-tokens.md`)
> alimenta a Semana 3 — não jogue fora, é a fonte dos números de $.

> **Fonte da verdade do custo:** a pesquisa real está destrinchada técnica a
> técnica em [`docs/tecnicas-reducao-custo/`](tecnicas-reducao-custo/) — 14
> arquivos (origem: `tecnicas_reducao_custo (1).xlsx`), cada um com número-âncora
> **+ a condição**, fonte, veredito e o dia da série que ele alimenta. **Stack
> real avaliado: OpenCode (agente CLI) + LiteLLM (proxy/medição), sobre Claude
> 4.x e OpenAI.** Antes de escrever qualquer post de custo, abra o arquivo da
> técnica — o número sem a condição é como a série erra.

> ⚠️ **Confira preços e capacidades ao publicar.** Números de custo (jun/2026,
> skill `claude-api`) e features de CLI mudam rápido. A tese é estável; o número
> exato, não.

---

## O ator (protagonista visual único)

**Uma tarefa real no terminal** — ex.: *"corrigir um bug + escrever o teste"*. A
MESMA tarefa atravessa a série: aparece lenta e cara no modo manual (copiar/colar
no chat), vira um comando no terminal, ganha contexto (`CLAUDE.md`), roda em
paralelo com subagents, escolhe o modelo barato pra parte trivial, e no fim é
medida em **minutos economizados + tokens/$ gastos**. Defina o ator antes de
qualquer cena. Peça sem o ator = slide solto.

---

## A jornada (4 andares)

1. **Semana 1 — O que é e por que importa.** Agente no terminal, o loop, o ganho.
2. **Semana 2 — Usar BEM (economia de tempo).** Contexto, comandos, plan mode,
   subagents, hooks, MCP.
3. **Semana 3 — Cortar custo ($).** Cache, tiering de modelo, effort,
   compaction, Batch, medir custo por tarefa.
4. **Semana 4 — Escala e ROI.** CI/cron, code review, multi-agente, medir a
   economia real e quando NÃO usar.

---

## Fatos-âncora

**Eixo TEMPO (produtividade):** não invente %. Enquadre como *"meça o seu"* —
mostre o relógio do antes/depois numa tarefa real (a do ator). O número honesto
da sua atividade vale mais que estatística genérica.

**Eixo CUSTO ($) — confira o preço vigente:**

| Alavanca | Número | Observação |
|----------|--------|------------|
| Saída × entrada | output custa **5×** o input (mesmo modelo) | por 1M tokens |
| Cache (leitura) | **~0,1×** o input (**≈90% off**) | sessões agentic reusam muito prefixo |
| Cache (escrita) | **1,25×** (TTL 5min) / **2×** (1h) | break-even 2–3 requests |
| Batch API | **−50%** | trabalho async (≤24h) |
| Tiers | Haiku **$1/$5** · Sonnet **$3/$15** · Opus **$5/$25** | Haiku ≈ 5× mais barato que Opus no input |
| Medir | `count_tokens` da API | `tiktoken` subconta ~15–20% |
| effort | `low/medium/high` controla quanto "pensa" | menos pensa → menos token |

---

## Calendário (Dia 1 = segunda · 1 post/dia útil · LinkedIn)

### Semana 1 — O que é e por que importa

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 1 | **Vídeo** 🎬 ✅ | "Por que a IA cobra ~5× mais pela resposta que pela pergunta" — input × output, física do hardware. **PRODUZIDO:** comp `OutputVsInputVideo`/`...Reel`; saídas `out/output-vs-input.mp4` (4:5) + `out/output-vs-input-reel.mp4` (9:16); roteiro/legenda `docs/carrosseis/dia-01-output-vs-input.md` |
| 2 | Texto | "Como avaliei 14 técnicas de corte de custo (medido × marketing): meu método" (sua atividade) |

> **Post fixado / abertura da série (não-numerado):** o manifesto "Testei 14
> técnicas. 4 são marketing." (`docs/carrosseis/dia-01-abertura-texto.md`) vira o
> **post fixado** do perfil ou a intro do mês — dá o tom sem ocupar um dia útil.
| 3 | Carrossel-PDF | "O loop de um agente no terminal: lê → planeja → edita → testa" — 6 slides |
| 4 | **Vídeo** 🎬 | "A mesma tarefa: 25 min no chat × 4 min no terminal" — o ator, cronometrado |
| 5 | Enquete | "Você já usa um agente de IA no terminal? sim/ainda não" |

### Semana 2 — Usar BEM (economia de tempo)

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 6 | **Vídeo** 🎬 | "Por que ele 'erra' o seu projeto: faltou contexto (CLAUDE.md)" |
| 7 | Carrossel-PDF | "Slash commands & skills: transforme tarefa repetida em 1 comando" |
| 8 | Texto | "O dia que o agente reescreveu meu arquivo errado — e como o plan mode salvou" |
| 9 | **Vídeo** 🎬 | "Subagents: 5 buscas no código ao mesmo tempo, não uma de cada vez" |
| 10 | Enquete | "Você revisa antes de aplicar (plan mode) ou deixa rodar direto?" |
| 11 | **Vídeo** 🎬 | "MCP: dando ao terminal acesso ao seu Jira/DB/Figma com segurança" |
| 12 | Carrossel-PDF | "Hooks & permissões: automatize o chato, trave o perigoso" |

### Semana 3 — Cortar custo ($)

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 13 | **Vídeo** 🎬 | "Seu agente relê o projeto inteiro a cada passo — e você paga por isso" (cache) |
| 14 | Texto | "Liguei cache e não economizei. O vilão era um `datetime.now()`" (invalidador) |
| 15 | **Vídeo** 🎬 | "Tarefa trivial não precisa do modelo mais caro" — tiering Haiku/Sonnet/Opus |
| 16 | Carrossel-PDF | "effort low/medium/high: o botão de custo que ninguém usa" |
| 17 | **Vídeo** 🎬 | "Sessão longa? compaction corta o contexto sem perder o fio" |
| 18 | Enquete | "Maior custo do seu agente: input gigante ou output longo?" |
| 19 | Texto | "Como eu meço o custo por tarefa do agente (sem dashboard caro)" (sua atividade) |

### Semana 4 — Escala e ROI

| Dia | Formato | Tema / Hook |
|-----|---------|-------------|
| 20 | **Vídeo** 🎬 | "Batch & trabalho async: a mesma tarefa pela metade do preço" (−50%) |
| 21 | Carrossel-PDF | "Agentes agendados: code review e triagem rodando no CI/cron" |
| 22 | **Vídeo** 🎬 | "Um orquestrador, vários agentes: review em dimensões paralelas" |
| 23 | Texto | "O ROI real: somei tempo economizado × custo de token na minha avaliação" (sua atividade) |
| 24 | Enquete | "Você confia o suficiente pra rodar agente sem revisar cada passo?" |
| 25 | **Vídeo** 🎬 | "Quando NÃO usar agente de IA na CLI" (os limites honestos) |
| 26 | Carrossel-PDF | "Checklist de adoção: do 1º comando ao agente no CI" |
| 27 | **Vídeo** 🎬 | "Comparativo: as CLIs de IA que testei e onde cada uma ganha" (sua pesquisa) |
| 28 | Texto | "1 mês avaliando CLIs de IA — o mapa completo (tempo + custo)" |
| 29 | **Vídeo** 🎬 | "Adote um agente de IA no terminal, em 60s" — compilado |
| 30 | Enquete | "Próximo tema: avaliação de LLM ou MCP na prática?" |

---

## Vídeos (composições Remotion) — kit reaproveitável

Identidade dark/mono (`src/lib/theme/palette.ts` — ciano/roxo/âmbar/verde/vermelho):

- **`useCountUp` + cronômetro** → relógio do antes/depois (D4) e $ caindo (D13, D20).
- **`<BarChart>`** (`src/lib/charts/`) → tempo manual × terminal, Haiku × Sonnet × Opus (D4, D15).
- **`<CodeBadge>` / `<CodeBlock>`** → mostrar comando, `CLAUDE.md`, `effort:"low"`,
  `cache_control` em mono (D6, D16).
- **`<AnimatedGraph>`** → o loop do agente (D3), subagents em paralelo (D9, D22),
  MCP ligando o terminal a serviços externos (D11), agente relendo contexto (D13).

**Ator no vídeo:** a tarefa única (bug + teste) — sempre o mesmo "card de tarefa"
atravessando as cenas, medido em **min + tokens/$**.

**Publicação:** vídeo no feed do LinkedIn (4:5 `1080×1350` ou 16:9). IG depois →
Reel 9:16 via `<ReelFrame>` (ver `CLAUDE.md`).

---

## Regras de copy — tom de engenheiro, não de marketing

O incômodo era "muito comercial" em três frentes: parecia anúncio de ferramenta,
tinha tom de copy/funil, e repetia número que não foi medido. As regras abaixo
existem para matar as três.

- **Abre com o achado, não com gancho de funil.** Em vez de "Parei de copiar e
  colar 👀", abra com o resultado: *"Testei 14 técnicas de corte de custo. 4 são
  marketing."* O fato É o anzol — não precisa de copy.
- **Vendor-neutro.** Fale da técnica (cache, tiering, batch), não do produto.
  Cite o stack (OpenCode + LiteLLM) como *contexto do teste*, nunca como "use
  isto". Zero logo de vendor como protagonista.
- **Só afirme o que mediu.** Número de paper/vendor vem **rotulado** ("o paper
  X mediu −68%, em matemática de turno único — não no meu loop de código"). Use
  os arquivos de `docs/tecnicas-reducao-custo/` como fonte: cada um já separa
  *medido × estimado* e guarda a condição. **Número sem condição não publica.**
- **Lidere pela descoberta negativa.** Os posts mais fortes são os que dizem "não
  use" (cache semântico, LLMLingua, roteamento p/ coding). São anti-comerciais
  por natureza e constroem confiança.
- **No tempo:** mostre o relógio do antes/depois numa tarefa real; nunca invente
  "%". No custo, cite o preço vigente.
- **1 ideia por peça** e **fio condutor** (cada peça aponta pro andar seguinte).
- **Pergunta genuína no fim** (no máx. 1, sem "comenta aí 👇" forçado): uma
  dúvida real de engenharia com dois lados defensáveis.
- **Hashtags: 2–3, técnicas, sem stuffing.** Ex.: `#engenhariadesoftware` `#LLM`
  `#FinOps`. Evitar `#IA`/`#ClaudeCode` genéricos que cheiram a alcance pago.
- **Vídeos:** trilha embutida (reusar/transformar antes de gerar); fade pro fundo
  no fim (loop invisível). Sem narração-pitch; o número na tela fala.

## Horários / publicação

- LinkedIn ter–qui 8h–9h. Texto/enquete → post direto; carrossel/vídeo →
  `scripts/publish-postiz.mjs --media …`. Agendar com `--when "YYYY-MM-DD HH:MM"`.
