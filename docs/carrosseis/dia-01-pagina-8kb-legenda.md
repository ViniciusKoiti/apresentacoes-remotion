# Legenda LinkedIn — Dia 1: "Seu dado não mora numa linha"

**Peça-irmã:** carrossel-PDF de 7 slides — `docs/carrosseis/dia-01-pagina-8kb.md`.
**Série:** Banco por dentro · Semana 1 ("Onde o dado mora") · porta de entrada do mês.
**Reel par (IG):** D2 / `StoragePageVideo` — "Seu SELECT não lê o disco inteiro. Entenda a página."

---

## 1. Legenda final (pronta pra colar)

Seu dado não mora numa "linha".

Mora numa página de 8 KB.

Eu também achava que uma tabela era tipo uma planilha: linhas e colunas, e o banco ia lá e pegava "a linha 4".

Não é assim.

O banco nunca lê uma linha.

Ele lê um bloco inteiro de 8.192 bytes — sempre.
1 página = 1 unidade de I/O. É tudo ou nada.

E dentro dessa página tem uma estrutura inteira:

→ um header no topo
→ um array de item pointers descendo
→ as suas tuplas (as "linhas") subindo de baixo pra cima
→ e espaço livre espremido no meio

Esse monte de páginas empilhadas é o heap: onde a sua tabela realmente vive.

A parte que me fez fechar o navegador e ir ler o código:

Cada tupla tem um endereço físico — o `ctid = (página, offset)`.
Número da página + posição dela no array de ponteiros.

É por isso que o índice é tão rápido.

Ele não guarda a linha inteira.
Guarda só `(página, item)`.
Vai direto na página certa e lê 8 KB — não varre a tabela toda.

Tirar "linha numa planilha" da cabeça e botar "tupla numa página de 8 KB" muda como você pensa storage, índice, VACUUM, tudo.

Semana que vem a gente sobe um andar:
como o banco ACHA essa tupla sem varrer as 8 KB uma a uma.

---

Me conta dos dois lados:

Quando a tabela sofre MUITO UPDATE e as páginas começam a inchar —
você confia no autovacuum pra arrumar a casa,
ou já mete VACUUM/`fillfactor` na mão porque não dá pra esperar o automático?

Comenta aí 👇 — quero ver quem é time "deixa o Postgres se virar" e quem é time "eu ajusto na mão".

Hashtags: #bancodedados #postgresql #engenhariadesoftware #backend #sql

---

## 2. Variações do anzol (A/B da primeira linha)

> Trocar só a 1ª linha; o resto do corpo segue igual. Todas quebram o modelo
> mental "linha de planilha" antes de explicar (hook invertido) e funcionam
> isoladas no corte do "ver mais".

**A (canônica — usada acima):**
Seu dado não mora numa "linha".

**B (provoca o engano comum):**
Você acha que o banco lê "uma linha". Ele lê 8 KB.

**C (confissão / storytelling):**
Levei anos achando que uma tabela era uma planilha. Tava errado.

**D (curiosidade técnica seca):**
O menor pedaço que o seu banco lê do disco tem 8.192 bytes — não uma linha.

---

## Notas

- Termos conferidos: página de 8 KB (8.192 bytes), heap, tupla, `ctid = (página,
  offset)`, item pointer, índice — coerentes com os slides 1–6 do carrossel e com
  o dicionário i18n de `storage-page` (`s1`–`s7`).
- `8.192` com separador PT-BR (no carrossel o número segue `INTL_LOCALE[locale]`).
- CTA com 2 lados defensáveis (autovacuum × VACUUM/`fillfactor` na mão) — o mesmo
  debate do `cta.body` do roteiro, reescrito pra fechar com escolha de "time".
- Fio condutor presente: aponta pro próximo andar (como o banco ACHA a tupla →
  Semana 2 / B-Tree).
