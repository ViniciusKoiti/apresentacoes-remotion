# Legenda LinkedIn · Cap 1: Busca Binária + Big O

> Carrossel-PDF (peça irmã do Short do YouTube). Série "Entendendo Algoritmos".
> Ângulo do carrossel = engenharia/gotchas (slide 6 é o coração).
> **LinkedIn = conta PROFISSIONAL: SEM link de afiliado / promo de livro** (isso
> fica só no YouTube). O foco aqui é autoridade técnica / valor profissional.
> **Regra de escrita: NÃO usar travessões (—).** Trocar por ponto, dois-pontos,
> vírgula ou parênteses. (As setas `→` são intencionais.)

---

Achar 1 nome no meio de 1 bilhão, conferindo um por um, leva uma vida.

Literalmente: a 1 nome por segundo, dá mais de 30 anos. E o banco te devolve isso em milissegundos. Como?

Confissão: eu já tinha postado sobre busca binária faz um tempo. Mas resolvi refazer o tema como carrossel em slides. E, sério, com esse visual dark de terminal, cada corte da lista ficou muito mais fácil de enxergar. Às vezes o mesmo assunto só precisa de um formato melhor.

Então bora de novo, agora com calma: o truque não é força. É uma pré-condição que quase todo mundo ignora: a lista está ORDENADA.

Se está ordenada, você não precisa olhar tudo. Olha o do meio. Maior que o alvo? Joga a metade de cima fora. Menor? Joga a de baixo. Repete.

Cada passo mata metade do que sobrou. É isso que O(log n) quer dizer na prática: 2³⁰ já passa de 1 bilhão, então no pior caso são 30 passos. Não 1 bilhão. 30.

A parte que interessa: a busca binária é famosa por derrubar gente boa na implementação. Os 3 que mais pegam:

→ `mid = lo + (hi - lo) / 2`, não `(lo + hi) / 2`. Em inteiro de tamanho fixo, a soma estoura (overflow). Esse bug viveu anos na JDK.

→ Só funciona ORDENADO. O sort custa O(n log n), então só amortiza se você buscar muitas vezes na mesma lista. Uma busca só? Ordenar não paga.

→ As bordas: `<` vs `<=`, `lo <= hi` vs `lo < hi`. Um caractere errado vira loop infinito ou off-by-one silencioso.

Saber a ideia é fácil. Acertar as bordas debaixo de pressão é o que separa quem passa na entrevista de quem trava.

Fica a pergunta com dois lados defensáveis: você buscaria com busca binária numa lista ordenada, ou já jogaria tudo num índice/hash e resolveria em O(1)? Binária ganha ordem e memória. Hash ganha tempo médio, mas custa espaço e não te dá o vizinho mais próximo. Depende do acesso.

Comenta aí qual é o teu default, e por quê.

Faz parte de uma série que estou montando pra destrinchar os algoritmos clássicos nesse formato visual, um capítulo por vez. Se curte engenharia explicada assim, salva o carrossel pra revisar os 3 gotchas antes da próxima entrevista. E me acompanha que vem mais.

#algoritmos #buscabinaria #bigo #estruturasdedados #programacao #desenvolvimentodesoftware #engenhariadesoftware #cienciadacomputacao #devbr
