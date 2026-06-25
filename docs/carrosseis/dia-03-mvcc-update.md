# Texto storytelling LinkedIn — Dia 3: "Por que UPDATE não edita a linha (MVCC)"

**Série:** Banco por dentro · Semana 1 ("Onde o dado mora").
**Peça-irmã (aprofunda):** carrossel-PDF Dia 1 — `docs/carrosseis/dia-01-pagina-8kb.md`
(página de 8 KB, tupla, heap, `ctid = (página, offset)`, índice).
**Continuidade:** o Dia 1 fechou cravando o gancho "tabela que sofre muito UPDATE
incha → autovacuum × VACUUM/fillfactor na mão". Este Dia 3 **paga** esse gancho:
explica POR QUE incha (MVCC escreve versão nova, não edita no lugar) e por que o
VACUUM existe. Vocabulário reusado do Dia 1: tupla, página de 8 KB, `ctid`, heap.

---

## 1. Texto final (pronto pra colar)

Rodei um `UPDATE` numa linha só. A tabela ficou MAIOR.

Uma linha. Um campo. E o disco subiu.

Demorei pra entender, então deixa eu te contar.

No Postgres, `UPDATE` não edita a sua linha no lugar.

Eu jurava que ele ia lá na tupla, achava o campo e trocava o valor — tipo editar uma célula numa planilha.

Não é assim que funciona.

O que ele faz é:

→ escreve uma tupla NOVA, com o valor novo, na página de 8 KB
→ marca a tupla antiga como morta (dead tuple)
→ a versão velha continua ocupando espaço — só que invisível pra você

Isso tem nome: MVCC (Multi-Version Concurrency Control).

A sacada é boa: cada transação enxerga a versão da linha que existia quando ela começou. Ninguém trava ninguém. Leitura não espera escrita.

O preço vem depois.

Lembra do `ctid = (página, offset)` do post da semana passada?

Cada versão nova ganha um `ctid` novo — endereço físico diferente, às vezes em outra página. A versão morta fica lá, fantasma, segurando os 8 KB.

Faz isso 10 mil vezes na mesma tabela e o heap vira um cemitério: páginas cheias de tupla morta que ninguém lê, mas que o banco ainda carrega do disco.

Isso é o bloat. É por isso que uma tabela com MUITO `UPDATE` cresce mesmo sem ter mais "dados".

E é exatamente pra isso que serve o VACUUM: ele passa, varre as páginas e libera o espaço das tuplas mortas pra reuso. O autovacuum tenta fazer isso sozinho, no ritmo dele.

A lição que ficou pra mim:

Toda escrita no Postgres é, no fundo, um append + um "pode apagar isso depois". A velocidade da escrita e o trabalho do VACUUM são os dois lados da MESMA moeda.

Semana que vem a gente sobe um andar de novo:
se cada `UPDATE` muda o `ctid` da tupla, como é que o índice continua te achando essa linha tão rápido? (spoiler: B-Tree, e não é mágica.)

---

Me conta dos dois lados, de quem opera isso de verdade:

Tabela quente, recebendo `UPDATE` o dia inteiro, começando a inchar —

você confia no autovacuum e só mexe nos thresholds (`scale_factor`, `cost_limit`) quando aperta,

ou você assume o controle: `fillfactor` mais baixo pra caber as versões na mesma página (HOT update), VACUUM agendado na mão, e olho no `n_dead_tup`?

Comenta aí 👇 — quero ver quem é time "deixa o autovacuum trabalhar" e quem é time "eu não espero o automático".

Hashtags: #bancodedados #postgresql #engenhariadesoftware #backend #sql

---

## 2. Variações do anzol (A/B da primeira linha)

> Trocar só a 1ª linha; o corpo segue igual. Todas quebram o modelo mental
> "UPDATE edita a célula" antes de explicar (hook invertido) e funcionam isoladas
> no corte do "ver mais".

**A (canônica — usada acima · dor concreta + paradoxo):**
Rodei um `UPDATE` numa linha só. A tabela ficou MAIOR.

**B (provoca o engano comum):**
Você acha que `UPDATE` troca o valor da linha. Ele escreve uma linha nova.

**C (confissão / storytelling):**
Levei tempo pra entender por que minha tabela inchava sem ganhar dados. A culpa era do `UPDATE`.

**D (curiosidade técnica seca):**
No Postgres, `UPDATE` é um `INSERT` disfarçado + um "isso aqui pode morrer".

---

## Notas

- **Uma ideia central:** `UPDATE` cria versão nova (MVCC), não edita in-place →
  consequência (dead tuples → bloat → VACUUM/autovacuum). Sem diluir em conceitos
  paralelos.
- **Pega carona no Dia 1:** reusa `ctid = (página, offset)`, página de 8 KB, tupla
  e heap — termos que o leitor já viu no carrossel. O `ctid` novo a cada versão é
  a ponte explícita ("Lembra do `ctid`...").
- **Paga o gancho do Dia 1:** o CTA do carrossel já citava "autovacuum × VACUUM/
  fillfactor na mão quando a tabela sofre muito UPDATE" — este post explica o
  porquê desse debate. Coerência de série fechada.
- **Fio condutor presente:** aponta pro próximo andar (Semana 2 — como o índice
  acha a tupla mesmo com o `ctid` mudando → B-Tree).
- **CTA com 2 lados defensáveis:** autovacuum + thresholds × fillfactor/HOT update
  + VACUUM na mão — debate real de quem opera Postgres em produção, não "concordo".
- **Termos crus em mono:** `UPDATE`, `ctid`, `fillfactor`, `VACUUM`, `autovacuum`,
  `scale_factor`, `cost_limit`, `n_dead_tup`, MVCC — jargão fixo, coerente com o
  dicionário de `storage-page`.
- **Tom:** primeira pessoa, dev curioso/honesto (mostra o trade-off real do MVCC:
  concorrência sem lock × custo de VACUUM), PT-BR, linhas curtas pro anzol.
