---
description: Orquestra o pipeline completo de produção de um Reel a partir de um dia do plano de conteúdo.
argument-hint: <número do dia> (ex.: /publicar-dia 7)
---

Produza o Reel do **Dia $1** do plano em
`docs/plano-conteudo-30-dias-banco-por-dentro.md`, encadeando os agents do fluxo
na ordem correta. Cada elo depende do anterior — passe o resultado adiante.

1. **Localize a linha do Dia $1** no plano (tema, hook, ator sugerido, formato).
   Se o dia não existir, pare e avise.

2. **Roteiro** — agent `roteirista`: transforme a linha em roteiro (ator +
   arco hook-invertido→meio→payoff→CTA) e nas strings `pt`/`en`/`es` do i18n.

3. **Implementação** — agent `engenheiro-remotion`: implemente a composição
   Remotion a partir do roteiro (cenas, `i18n.ts`, `Composition.tsx`,
   registro no `Root.tsx` com a variante `Reel`). Reaproveite a lib
   (`../../lib`) antes de criar componente novo.

4. **Quality gate** — rode `/check` (typecheck + lint + format). Não avance com
   erros de tipo.

5. **Áudio** — agent `sonoplasta`: monte o `AudioTrack` de duas faixas
   sincronizado por RMS. Ele DEVE pedir ao humano para ouvir/escolher candidatas.

6. **QA editorial** — agent `revisor-editorial`: valide a peça contra as 2 regras
   obrigatórias e as diretrizes de conteúdo do `CLAUDE.md`. Liste o que falhou.

7. **Peças irmãs (em paralelo)** — só depois do roteiro aprovado, dispare juntos:
   - agent `copywriter-linkedin`: legenda/storytelling + enquete de 2 lados.
   - agent `designer-carrossel`: roteiro do **carrossel-PDF** — "duas peças, um
     conceito". O carrossel é o **ativo primário do LinkedIn** (formato de maior
     engajamento — ver CLAUDE.md, "Como montar uma postagem"), não opcional: gere
     por padrão, com **ângulo deslocado** do Reel, e publique **staggered** (dia
     diferente do vídeo). Reaproveite cenas quando o plano indicar.

Ao final, entregue um checklist do que ficou pronto e o que ainda depende de
decisão humana (escolha de música, render final). **Não renderize nem publique**
sem o humano confirmar — pare antes do render.
