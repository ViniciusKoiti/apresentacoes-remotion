import { defineStrings, type Locale } from '../../lib';

/**
 * Strings traduzíveis do vídeo "preço dinâmico". Termos crus NÃO entram aqui
 * (são agnósticos de idioma): `Maracanã`, os números (formatados via `Intl`,
 * `INTL_LOCALE[locale]`), `P×Q` e os símbolos de moeda (ver `CURRENCY` abaixo —
 * fica FORA do dicionário porque é prefixo de número, não frase).
 *
 * O ator-protagonista ("o preço de 1 ingresso") tem rótulo próprio
 * (`terms.actor`) e o jogo (`terms.match` = "Brasil × Argentina", que muda em
 * EN/ES) atravessam as cenas para a narrativa ficar coerente em qualquer idioma.
 *
 * Diretriz de tradução: manter ≤ comprimento do PT — o timing é travado na
 * trilha; texto mais longo encolhe via <FitText>/`fitWidth`, não ganha tempo.
 */
export interface DynamicPricingStrings {
  terms: {
    /** Rótulo do ator-herói (o token âmbar = o preço). */
    actor: string;
    /** O jogo — âncora concreta; muda em EN/ES. */
    match: string;
    /** Nó central da cena 2 — o motor que calcula o preço. */
    engine: string;
    /** Palavra "lugares"/"seats" usada na frase composta do payoff. */
    seats: string;
  };
  s1: { refresh: string; shock: string };
  s2: { title: string; sigQueue: string; sigStock: string; sigPace: string };
  s3: { title: string; axisPrice: string; axisBuyers: string };
  s4: { title: string; peak: string; stadium: string };
  s5: { title: string; tooLow: string; tooHigh: string; scalper: string };
  s6: { cta: string; comment: string };
  /**
   * Bloco do carrossel-PDF irmão (`DynamicPricingCarousel`). MESMO dicionário,
   * sem fork: o carrossel reusa as chaves do vídeo (terms/s1…s6) e adiciona só
   * estas strings novas. Ângulo de ENGENHARIA: "como se constrói o motor de
   * precificação dinâmica" (arquitetura/algoritmo), deslocado do vídeo que dá a
   * intuição.
   */
  carousel: {
    c1: { refresh: string; shock: string };
    c2: { title: string; sub: string };
    c3: { title: string; sub: string };
    c4: { title: string; sub: string };
    c5: { title: string; sub: string; badge: string };
    c6: { title: string; steps: string[]; note: string };
    c7: { headline: string; sub: string };
    hashtags: string;
  };
}

const DICT: Record<Locale, DynamicPricingStrings> = {
  pt: {
    terms: {
      actor: 'o preço',
      match: 'Brasil × Argentina',
      engine: 'motor de preço',
      seats: 'lugares',
    },
    s1: {
      refresh: 'Você atualiza a página...',
      shock: 'o mesmo ingresso mudou de preço sozinho?!',
    },
    s2: {
      title: 'Não é aleatório.',
      sigQueue: 'fila ↑',
      sigStock: 'estoque ↓',
      sigPace: 'ritmo de venda ↑',
    },
    s3: {
      title: 'Preço sobe, compradores caem.',
      axisPrice: 'preço',
      axisBuyers: 'compradores',
    },
    s4: {
      title: 'Existe um preço que rende mais.',
      peak: 'receita máxima',
      stadium: 'no Maracanã',
    },
    s5: {
      title: 'Preço fixo deixa dinheiro na mesa.',
      tooLow: 'baixo → esgota',
      tooHigh: 'alto → sobra assento',
      scalper: 'a sobra vira lucro do cambista',
    },
    s6: {
      cta: 'Preço dinâmico: mercado justo ou exploração?',
      comment: 'Comenta aí',
    },
    carousel: {
      c1: {
        refresh: 'Você atualiza a página...',
        shock:
          'o preço saltou sozinho. Tem um sistema decidindo isso em tempo real.',
      },
      c2: {
        title: 'Preço não é uma coluna fixa numa tabela.',
        sub: 'É a saída de uma função que roda a cada request.',
      },
      c3: {
        title: 'Os sinais viram um vetor de features.',
        sub: 'Calculados numa janela deslizante, a cada request.',
      },
      c4: {
        title: 'O motor persegue o pico de receita.',
        sub: 'Ajusta P, mede conversão, reestima R = P×Q — e repete.',
      },
      c5: {
        title: 'Sem guardrails, o preço enlouquece.',
        sub: 'Piso e teto, passo máximo por intervalo, rate-limit de reprecificação.',
        badge: 'sem trava → preço maluco que alimenta o cambista',
      },
      c6: {
        title: 'A arquitetura, ponta a ponta.',
        steps: [
          'sinais em tempo real',
          'feature store (TTL)',
          'pricing service (cacheado)',
          'preço servido',
          'lock de preço no checkout (TTL)',
        ],
        note: 'lock + TTL: o preço que você viu é o que você paga — por X minutos.',
      },
      c7: {
        headline: 'Regra de preço fixa ou motor adaptativo?',
        sub: 'Adaptativo rende mais — e custa muito mais engenharia pra não sair do controle.',
      },
      hashtags:
        '#engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo',
    },
  },
  en: {
    terms: {
      actor: 'the price',
      match: 'Brazil × Argentina',
      engine: 'pricing engine',
      seats: 'seats',
    },
    s1: {
      refresh: 'You refresh the page...',
      shock: 'same ticket, the price moved on its own?!',
    },
    s2: {
      title: "It's not random.",
      sigQueue: 'queue ↑',
      sigStock: 'stock ↓',
      sigPace: 'sales pace ↑',
    },
    s3: {
      title: 'Price up, buyers down.',
      axisPrice: 'price',
      axisBuyers: 'buyers',
    },
    s4: {
      title: 'One price earns the most.',
      peak: 'max revenue',
      stadium: 'at the Maracanã',
    },
    s5: {
      title: 'A fixed price leaves money on the table.',
      tooLow: 'low → sells out',
      tooHigh: 'high → empty seats',
      scalper: 'the gap feeds the scalper',
    },
    s6: {
      cta: 'Dynamic pricing: fair market or exploitation?',
      comment: 'Comment below',
    },
    carousel: {
      c1: {
        refresh: 'You refresh the page...',
        shock:
          'the price jumped on its own. A system is deciding this in real time.',
      },
      c2: {
        title: "Price isn't a fixed column in a table.",
        sub: "It's the output of a function that runs on every request.",
      },
      c3: {
        title: 'The signals become a feature vector.',
        sub: 'Computed over a sliding window, on every request.',
      },
      c4: {
        title: 'The engine hunts the revenue peak.',
        sub: 'Tweak P, measure conversion, re-estimate R = P×Q — repeat.',
      },
      c5: {
        title: 'Without guardrails, the price goes wild.',
        sub: 'Floor and ceiling, max step per interval, repricing rate-limit.',
        badge: 'no clamp → runaway price that feeds the scalper',
      },
      c6: {
        title: 'The architecture, end to end.',
        steps: [
          'real-time signals',
          'feature store (TTL)',
          'pricing service (cached)',
          'price served',
          'price lock at checkout (TTL)',
        ],
        note: 'lock + TTL: the price you saw is the price you pay — for X minutes.',
      },
      c7: {
        headline: 'Fixed price rule or adaptive engine?',
        sub: 'Adaptive earns more — and costs far more engineering to keep under control.',
      },
      hashtags:
        '#softwareengineering #distributedsystems #backend #architecture #worldcup',
    },
  },
  es: {
    terms: {
      actor: 'el precio',
      match: 'Brasil × Argentina',
      engine: 'motor de precios',
      seats: 'asientos',
    },
    s1: {
      refresh: 'Actualizas la página...',
      shock: 'el mismo boleto cambió de precio solo?!',
    },
    s2: {
      title: 'No es aleatorio.',
      sigQueue: 'cola ↑',
      sigStock: 'stock ↓',
      sigPace: 'ritmo de venta ↑',
    },
    s3: {
      title: 'Sube el precio, bajan los compradores.',
      axisPrice: 'precio',
      axisBuyers: 'compradores',
    },
    s4: {
      title: 'Hay un precio que rinde más.',
      peak: 'ingreso máximo',
      stadium: 'en el Maracanã',
    },
    s5: {
      title: 'El precio fijo deja dinero sobre la mesa.',
      tooLow: 'bajo → se agota',
      tooHigh: 'alto → asientos vacíos',
      scalper: 'la diferencia va al revendedor',
    },
    s6: {
      cta: 'Precio dinámico: ¿mercado justo o explotación?',
      comment: 'Comenta abajo',
    },
    carousel: {
      c1: {
        refresh: 'Actualizas la página...',
        shock:
          'el precio saltó solo. Hay un sistema decidiéndolo en tiempo real.',
      },
      c2: {
        title: 'El precio no es una columna fija en una tabla.',
        sub: 'Es la salida de una función que corre en cada request.',
      },
      c3: {
        title: 'Las señales se vuelven un vector de features.',
        sub: 'Calculadas en una ventana deslizante, en cada request.',
      },
      c4: {
        title: 'El motor persigue el pico de ingresos.',
        sub: 'Ajusta P, mide conversión, reestima R = P×Q — y repite.',
      },
      c5: {
        title: 'Sin guardrails, el precio se vuelve loco.',
        sub: 'Piso y techo, paso máximo por intervalo, rate-limit de reprecio.',
        badge: 'sin clamp → precio descontrolado que alimenta al revendedor',
      },
      c6: {
        title: 'La arquitectura, de punta a punta.',
        steps: [
          'señales en tiempo real',
          'feature store (TTL)',
          'pricing service (cacheado)',
          'precio servido',
          'lock de precio en el checkout (TTL)',
        ],
        note: 'lock + TTL: el precio que viste es el que pagas — por X minutos.',
      },
      c7: {
        headline: '¿Regla de precio fija o motor adaptativo?',
        sub: 'Adaptativo rinde más — y cuesta mucha más ingeniería para no descontrolarse.',
      },
      hashtags:
        '#ingenieriadesoftware #sistemasdistribuidos #backend #arquitectura #mundial',
    },
  },
};

/**
 * Símbolo de moeda por idioma. FORA do dicionário de propósito: é prefixo de
 * número (montado ao lado do valor formatado por `Intl`), não frase traduzível.
 * O número é o MESMO nos três idiomas (350 · 620 · 890); só o símbolo e a
 * formatação de milhar (78.838 / 78,838) mudam.
 */
export const CURRENCY: Record<Locale, string> = {
  pt: 'R$',
  en: '$',
  es: 'US$',
};

export const { dictionaries, useStrings } =
  defineStrings<DynamicPricingStrings>({
    pt: DICT.pt,
    en: DICT.en,
    es: DICT.es,
  });
