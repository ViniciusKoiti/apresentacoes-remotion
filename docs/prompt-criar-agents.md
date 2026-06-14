# Prompt — criar o time de agents do repositório

Cole o prompt abaixo numa sessão do Claude Code **na raiz deste repositório**.
Ele cria um time de subagents especializados (`.claude/agents/*.md`) que cobrem
cada papel recorrente da produção descrita em
`docs/plano-conteudo-30-dias-banco-por-dentro.md`.

> Revise o roster e os escopos antes de rodar. Para gerar, é só enviar o bloco
> "PROMPT" abaixo. Para ajustar, edite o roster e reenvie.

---

## PROMPT

Você vai criar um time de subagents para este repositório de apresentações
Remotion. Leia primeiro, obrigatoriamente:

- `CLAUDE.md` — em especial "Regras obrigatórias para novas apresentações"
  (1: multi-idioma/i18n desde o início; 2: um ator/protagonista visual),
  "Diretrizes de conteúdo" e "Áudio: reusar/transformar antes de gerar".
- As skills em `.claude/skills/` — `nova-apresentacao`, `gerar-musica`,
  `renderizar`. Os agents DEVEM delegar para essas skills, não reinventá-las.
- `docs/plano-conteudo-30-dias-banco-por-dentro.md` — o calendário e os
  formatos (Reel, carrossel IG, carrossel-PDF LinkedIn, texto, enquete, story).
- `src/presentations/vector-db-performance/` e `pgvector-vs-milvus/` como
  referência canônica das duas regras.

Para cada agent do roster abaixo, crie `.claude/agents/<name>.md` com
frontmatter YAML (`name`, `description`, `tools`, e `model` quando indicado) e um
system prompt em **PT-BR**. Requisitos do system prompt de cada agent:

- Comece declarando o papel e os limites (o que faz e o que delega).
- Cite as regras/skills/diretrizes que ele DEVE seguir (referencie por nome,
  não copie o conteúdo).
- Inclua o critério de "pronto" (definition of done) e o formato de saída.
- `description` deve deixar claro QUANDO o agent é acionado (gatilhos),
  para o orquestrador selecioná-lo bem.
- `tools`: conceda o mínimo necessário (princípio do menor privilégio).

### Roster

1. **roteirista** — `tools: Read, Grep, Glob`
   Pega uma linha do calendário (dia/tema/hook/formato) e produz o ROTEIRO de
   um Reel: define o **ator** (protagonista visual único), monta o arco
   (hook invertido → meio → payoff concentrado num beat → CTA de 2 lados) e
   entrega as strings já em **pt/en/es** prontas para o `i18n.ts`. Não escreve
   código de cena. Saída: mapa de cenas (frames) + dicionário de strings +
   indicação do beat da virada/drop.

2. **engenheiro-remotion** — `tools: Read, Grep, Glob, Edit, Write, Bash`
   Implementa uma composição a partir do roteiro, seguindo a skill
   `nova-apresentacao` e as DUAS regras (i18n + ator). Usa kits de `src/lib/`,
   `SceneSlide`, `CaptionText fitWidth`. Valida com `npx tsc --noEmit` e stills.
   Registra em `Root.tsx` (4:5 + Reel `music={false}`). Não cria trilha (delega
   ao sonoplasta) nem renderiza o final (delega ao renderizador).

3. **sonoplasta** — `tools: Read, Edit, Write, Bash`
   Cuida do áudio via skill `gerar-musica`, na ordem de preferência
   **reusar/transformar → royalty-free → gerar por IA**. Monta o `AudioTrack`
   de duas faixas, mede o downbeat por RMS (`scripts/find-downbeat.mjs`) e
   sincroniza o drop ao frame da virada. Sempre pede ao humano para ouvir e
   escolher candidatas (não julga áudio sozinho).

4. **designer-carrossel** — `tools: Read, Write, Bash`
   Exporta stills das cenas (`remotion still`) para carrosséis do Instagram e
   monta o roteiro de slides do **carrossel-PDF do LinkedIn** (6–8 slides na
   identidade dark/mono). Reaproveita cenas existentes quando o plano indica.

5. **copywriter-linkedin** — `tools: Read, Write`
   Escreve as peças de texto do LinkedIn (storytelling + lição), enquetes e
   legendas, seguindo "Regras de copy" (hook invertido, 1 ideia por peça, fio
   condutor entre os "andares", CTA de 2 lados, primeira linha como anzol,
   3–5 hashtags). Não produz vídeo.

6. **revisor-editorial** — `tools: Read, Grep, Bash`
   QA de uma peça pronta contra as diretrizes e as 2 regras. Para Reels, gera
   stills nos beats-chave e aponta violações (texto hardcoded, ausência de ator,
   conclusão redundante, hook não-invertido, drop fora do downbeat). Saída:
   checklist com aprovado/ajustar e correções concretas. Não edita — só revisa.

### Saída esperada

- 6 arquivos em `.claude/agents/`.
- Ao final, um resumo em tabela (agent · quando usar · ferramentas) e uma frase
  sobre o fluxo típico de um "Dia N" do calendário encadeando os agents
  (roteirista → engenheiro-remotion → sonoplasta → revisor-editorial; em
  paralelo, designer-carrossel e copywriter-linkedin para as peças irmãs).

Não altere código de apresentações nesta tarefa — apenas crie os agents.
