---
description: Scorecard estático (Fase 1) de uma composição — nota por eixo + gate no hook, sem render.
argument-hint: <CompId> (ex.: /validar-fase1 DynamicPricingVideoReel)
---

Rode a **Fase 1** do fluxo de validação (`docs/fluxo-validacao-videos.md`) sobre a
composição **$1** — o scorecard estático que decide se vale gastar o render.

1. **Localize a apresentação** dona da composição `$1` (procure o `meta` em
   `src/presentations/*/index.ts` cujo `id` bate, ou a variante `<id>Reel`). Se não
   achar, pare e avise.

2. **Invoque o agent `revisor-editorial` em Modo Fase 1** passando `$1`. Ele deve:
   - ler `meta.tags` e detectar o modo de áudio no `AudioTrack.tsx`;
   - pontuar o rubric condicional (itens ⟨tag⟩ só contam se a tag estiver presente);
   - **NÃO renderizar nada** (é estático);
   - emitir **só o JSON** do scorecard (eixoA/eixoB/gate/ajustes).

3. **Relate o resultado** de forma objetiva:
   - o JSON do scorecard;
   - se `gate.passou = false`, deixe claro que **a peça NÃO deve ir pro render**
     ainda e liste os `ajustes` com o agent dono de cada um;
   - se passou, diga que está liberada pra Fase 2 (pós-render).

Não edite nada e não renderize — esta fase é só leitura + nota.
