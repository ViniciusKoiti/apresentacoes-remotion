---
description: Roda o quality gate do projeto (typecheck + lint + format) e corrige o que der.
---

Rode o quality gate completo e relate o resultado de forma objetiva:

1. `npm run typecheck` — erros de tipo TypeScript.
2. `npm run lint` — problemas de ESLint.
3. `npm run format:check` — arquivos fora do padrão Prettier.

Se houver problemas:
- Aplique `npm run lint:fix` e `npm run format` para o que for auto-corrigível.
- Conserte manualmente os erros de tipo e os lints que sobrarem, um a um.
- Rode `npm run check` de novo até passar limpo.

Não toque em arquivos de `out/`, `public/` ou em `*.mp3`. Ao final, mostre um
resumo curto: o que estava quebrado e o que foi corrigido.
