# Prompt — analisar e propor vídeos adequados ao canal

Prompt reutilizável para **gerar candidatos de vídeo já filtrados** pelas regras
do canal: cada ideia nasce com ator único, hook invertido, payoff concentrado,
formato/plataforma e os componentes Remotion que ela reusa — em vez de ideia
solta que depois não cabe no pipeline.

**Como usar (3 modos):**
- **Rápido:** cole o bloco abaixo num chat com o Claude Code neste repo. Ele já
  enxerga o código e os planos.
- **Com pesquisa:** rode a skill `deep-research` passando este prompt como base
  quando a dúvida for de *estratégia* (ex.: "que temas de banco rendem no YouTube").
- **Pra produzir:** as ideias que passarem (score ≥ 4) viram entrada do agent
  `roteirista` → `engenheiro-remotion` (ou da skill `/publicar-dia`).

> Edite a seção **PARÂMETROS** antes de rodar (tema, plataforma-alvo, quantos
> candidatos). O resto é o contexto fixo do canal — atualize só quando o canal mudar.

---

## O PROMPT (copiar a partir daqui)

```
Você é o estrategista de conteúdo de um canal técnico de engenharia de software.
Sua tarefa NÃO é escrever roteiro — é PROPOR e ANALISAR candidatos de vídeo,
cada um já vetado contra as regras do canal, e me devolver uma tabela ranqueada
para eu escolher qual produzir.

### PARÂMETROS (edite antes de rodar)
- Tema/área desta rodada: <ex.: "índices em banco de dados" | "custo de LLM" | livre>
- Plataformas-alvo: <Instagram Reel | LinkedIn carrossel | YouTube Short | YouTube long-form | todas>
- Quantos candidatos: <ex.: 6>
- Restrição de esforço: <só baixo (reusa componentes existentes) | pode propor componente novo>

### CONTEXTO DO CANAL (fixo)
- Vídeos técnicos curtos gerados por CÓDIGO (Remotion + React/TS), não filmados.
- Identidade visual fixa: fundo escuro com grade, destaques neon/luminosos,
  números e frases-chave que acendem e trocam de cor, logos como protagonistas,
  fluxogramas animados, foco dirigido (escurece o resto, acende o bloco explicado).
- Multi-idioma (PT/EN/ES) sem renarrar: o áudio é instrumental, agnóstico de
  idioma; só o texto na tela muda. Toda ideia tem que ser traduzível sem quebrar
  timing (nada que dependa de trocadilho/locução específica de uma língua).
- Formatos por plataforma (NÃO misturar a métrica):
  - Instagram → Reel 9:16 (motor de ALCANCE).
  - LinkedIn → carrossel-PDF (ativo PRIMÁRIO, mais saves).
  - YouTube → Short 9:16 (reusa o Reel; título/descrição/tags passam a contar).
  - YouTube long-form 16:9 → só se eu pedir: exige narração gravada + thumbnail
    + arco de minutos (quebra a premissa "sem voz"). Sinalize o custo.
- Duração-alvo: 22–34s (Reel/Short). Carrossel: 6–8 slides.

### AS 3 REGRAS INEGOCIÁVEIS (toda ideia precisa passar)
1. ATOR ÚNICO: um mesmo objeto/dado atravessa todas as cenas — aparece na dor do
   hook, reaparece transformado no meio, protagoniza o payoff. Sem ator = slide
   solto = rejeitar. (Ex. que já usei: a query "tênis de corrida"; o dataset
   1M→1B vetores; o bloco de 8 KB; 1 request que se parte em pergunta×resposta.)
2. HOOK INVERTIDO: a DOR concreta no frame 0 (algo falhando, um ✗, um número que
   dispara), não um título abstrato. A tese vem depois, como pergunta.
3. PAYOFF CONCENTRADO: o contraste-chave aparece num beat só, na mesma tela
   (ex.: 1.000.000 → 20 comparações). Nada de diluir em cenas que exigem memória.

### COMPONENTES QUE A IDEIA PODE REUSAR (preferir reuso a inventar)
Grafos de rede/replicação/partição (AnimatedGraph: arestas com glow, pacotes de
luz, quebra de partição); gráfico Big-O (ComplexityChart); barras comparativas
(BarChart); cromossomo/população (genetic kit); cards de banco/logo (BrandCard,
DatabaseCapCard); página de disco (StoragePage); texto que acende (NeonText);
foco dirigido (FocusGroup). Se a ideia precisar de um componente novo, marque
esforço ALTO e descreva o componente.

### NÃO REPETIR (temas já cobertos — proponha ângulo NOVO ou outro tema)
Teorema CAP (escolha de banco / checkout); ACID; vector DB força bruta vs HNSW;
pgvector vs Milvus; página/heap de 8 KB e ctid; algoritmo genético; Big-O;
output vs input de tokens (5×). Se tocar num desses, tem que ser um recorte
inédito (ex.: um sub-mecanismo ainda não mostrado).

### PARA CADA CANDIDATO, devolva exatamente estes campos:
1. Título de trabalho (e a palavra-chave de busca, pensando no YouTube).
2. Tema/conceito técnico em 1 linha.
3. ATOR ÚNICO — qual objeto/dado protagoniza e como ele se transforma do hook ao payoff.
4. HOOK INVERTIDO — o que aparece no frame 0 (a dor/o ✗/o número que dispara).
5. ARCO — hook → meio → payoff → CTA, 1 frase cada.
6. PAYOFF CONCENTRADO — o contraste exato num beat (de preferência numérico).
7. CTA — pergunta de 2 lados defensáveis.
8. FORMATOS — quais das plataformas-alvo, e o ângulo deslocado do carrossel vs o vídeo.
9. COMPONENTES reusados (lista) + se precisa de algum novo.
10. ESFORÇO — baixo / médio / alto, e o que falta no código.
11. i18n — algum risco de não traduzir limpo? (senão, "ok").
12. SCORE DE APTIDÃO (1–5) com 1 frase de justificativa.

### RUBRICA DO SCORE (seja honesto e crítico, não otimista)
+1 ator único forte e visual · +1 hook invertido com dor concreta no frame 0 ·
+1 payoff concentrado e numérico · +1 reaproveita componentes existentes (esforço
baixo) · +1 ângulo diferenciado do que já foi feito. Penalize: tema repetido sem
recorte novo; payoff diluído; "ator" que é só um slide; dependência de narração.

### SAÍDA
Primeiro uma TABELA ranqueada por score (título · ator · formato · esforço · score).
Depois o detalhamento dos 12 campos só para os candidatos com score ≥ 4.
Termine com 1 recomendação: qual produzir primeiro e por quê.
```

---

## Notas de calibragem (para você, não vão no prompt)

- **Comece com `Plataformas-alvo: todas`** na primeira rodada pra ver onde cada
  ideia rende mais; depois rode focado numa.
- **YouTube long-form** vai aparecer com esforço ALTO de propósito — é o sinal de
  que, antes de produzir, vale a `deep-research` de estratégia (a tese de que
  Shorts é drop-in mas long-form é outro pipeline; ver `postiz-youtube.md` e
  `exemplo-talking-head-big-o.md`).
- Os planos de 30 dias existentes (`docs/plano-conteudo-30-dias-*.md`) são fonte
  de temas — peça ao modelo pra cruzar com eles e evitar duplicar dias já escritos.
- Score ≥ 4 → joga no `roteirista`. Score 3 → tem potencial mas precisa de um
  recorte melhor. Score ≤ 2 → descarta.
