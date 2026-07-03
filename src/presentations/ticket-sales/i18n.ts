import { defineStrings, type Locale } from '../../lib';

/**
 * Strings traduzíveis do vídeo. Termos técnicos crus NÃO entram aqui (vão em
 * mono via <CodeBadge>): `503`, `FIFO`, `Lock`, `TTL`, `QR`. Números são
 * formatados por `Intl` (INTL_LOCALE[locale]) nas cenas, não no dicionário.
 *
 * O ator-protagonista ("1 pedido de ingresso") tem um rótulo próprio (`actor`)
 * que reaparece nas cenas para a narrativa atravessar coerente em qualquer
 * idioma. As frases compostas (payoff do lock) reusam `seatWord/reqWord/
 * ownerWord` para casar com o número formatado.
 *
 * Diretriz de tradução: manter ≤ comprimento do PT — o timing é travado na
 * trilha; texto mais longo encolhe via <FitText>, não ganha tempo de leitura.
 */
export interface TicketSalesStrings {
  /** Rótulo do ator-herói (o token âmbar que atravessa as cenas). */
  actor: string;
  /** Hook — falha do servidor (contém "503", que é cru e não traduz). */
  hook503: string;
  /** Rótulo da barra gigante de pedidos. */
  reqLabel: string;
  /** Rótulo da barra minúscula de lugares. */
  seatLabel: string;
  /** Nome curto do painel "Fila Virtual". */
  queueName: string;
  /** Título da cena 3 — escudo na borda. */
  edgeShield: string;
  /** Título da cena 4 — sorteio anti-bot (contém "FIFO", cru). */
  draw: string;
  /** Componentes da frase de payoff do lock: "1 {seat} · 10.000 {req} · 1 {owner}". */
  seatWord: string;
  reqWord: string;
  ownerWord: string;
  /** Título da cena 6 — checkout com TTL. */
  checkout: string;
  /** Pergunta de dois lados do CTA. */
  cta: string;
  /** Chamada para comentar. */
  comment: string;
  /**
   * Bloco do carrossel-PDF irmão (`TicketSalesCarousel`). MESMO dicionário, sem
   * fork: o carrossel reusa as chaves do vídeo (actor/hook503/seatWord/cta…) e
   * adiciona só estas strings novas. Ângulo de ENGENHARIA: "como se constrói o
   * sistema de alta demanda" (build sheet), deslocado do vídeo que conta o fluxo.
   * O slide 7 reusa `cta` como headline; só `c7.sub` é novo.
   */
  carousel: {
    c1: { question: string };
    c2: { title: string; sub: string };
    c3: { title: string; sub: string };
    c4: { title: string; sub: string };
    c5: { title: string; sub: string; badge: string };
    c6: { title: string; steps: string[]; note: string };
    c7: { sub: string };
    hashtags: string;
  };
}

const DICT: Record<Locale, TicketSalesStrings> = {
  pt: {
    actor: 'seu pedido',
    hook503: 'ERRO 503: site travou',
    reqLabel: 'pedidos',
    seatLabel: 'lugares',
    queueName: 'Fila Virtual',
    edgeShield: 'Escudo na borda: Fila Virtual',
    draw: 'Bots derrubam FIFO. Sorteio aleatório salva.',
    seatWord: 'assento',
    reqWord: 'requisições',
    ownerWord: 'dono',
    checkout: 'Checkout: TTL de 5 minutos',
    cta: 'Ordem de chegada ou sorteio na fila?',
    comment: 'Comenta aí',
    carousel: {
      c1: {
        question: 'Todo mundo chega no mesmo segundo. Como o sistema não cai?',
      },
      c2: {
        title: 'Regra de ouro: a multidão nunca toca o estoque.',
        sub: 'Ponha uma borda entre a demanda e o checkout.',
      },
      c3: {
        title: 'Fila virtual: admissão controlada por taxa.',
        sub: 'Um token bucket na borda libera N por segundo — o core nunca vê a multidão.',
      },
      c4: {
        title: 'Por que o sorteio vence o bot.',
        sub: 'FIFO premia quem automatiza a chegada; o sorteio uniforme zera a vantagem de chegar primeiro.',
      },
      c5: {
        title: 'Comprar 1 assento é uma seção crítica.',
        sub: 'acquire lock → reserva com TTL → confirma → libera.',
        badge:
          'sem lock = overselling · o TTL solta o assento de carrinho abandonado',
      },
      c6: {
        title: 'O caminho de 1 compra, ponta a ponta.',
        steps: [
          'fila virtual',
          'admissão (rate)',
          'sorteio',
          'lock + reserva (TTL)',
          'pagamento idempotente',
          'QR',
        ],
        note: 'idempotência: o retry não cobra nem reserva duas vezes.',
      },
      c7: {
        sub: 'FIFO é simples e auditável; o sorteio é justo sob bot — e muito mais máquina de estado pra operar.',
      },
      hashtags:
        '#engenhariadesoftware #sistemasdistribuidos #backend #arquitetura #copadomundo',
    },
  },
  en: {
    actor: 'your request',
    hook503: 'ERROR 503: site down',
    reqLabel: 'requests',
    seatLabel: 'seats',
    queueName: 'Virtual Queue',
    edgeShield: 'Edge shield: Virtual Queue',
    draw: 'Bots break FIFO. A random draw saves it.',
    seatWord: 'seat',
    reqWord: 'requests',
    ownerWord: 'owner',
    checkout: 'Checkout: 5 min TTL',
    cta: 'First-come or random draw?',
    comment: 'Comment below',
    carousel: {
      c1: {
        question:
          'Everyone arrives in the same second. How does the system not collapse?',
      },
      c2: {
        title: 'Golden rule: the crowd never touches the stock.',
        sub: 'Put an edge between demand and checkout.',
      },
      c3: {
        title: 'Virtual queue: rate-controlled admission.',
        sub: 'A token bucket at the edge releases N per second — the core never sees the crowd.',
      },
      c4: {
        title: 'Why the random draw beats the bot.',
        sub: 'FIFO rewards whoever automates arrival; a uniform draw zeroes out the advantage of getting there first.',
      },
      c5: {
        title: 'Buying one seat is a critical section.',
        sub: 'acquire lock → reserve with TTL → confirm → release.',
        badge:
          'no lock = overselling · the TTL frees the seat from an abandoned cart',
      },
      c6: {
        title: 'One purchase, end to end.',
        steps: [
          'virtual queue',
          'admission (rate)',
          'random draw',
          'lock + reservation (TTL)',
          'idempotent payment',
          'QR',
        ],
        note: 'idempotency: a retry never charges or reserves twice.',
      },
      c7: {
        sub: 'FIFO is simple and auditable; the draw is fair under bots — and far more state machine to operate.',
      },
      hashtags:
        '#softwareengineering #distributedsystems #backend #architecture #worldcup',
    },
  },
  es: {
    actor: 'tu pedido',
    hook503: 'ERROR 503: sitio caído',
    reqLabel: 'solicitudes',
    seatLabel: 'asientos',
    queueName: 'Cola Virtual',
    edgeShield: 'Escudo en el borde: Cola Virtual',
    draw: 'Los bots rompen FIFO. El sorteo aleatorio salva.',
    seatWord: 'asiento',
    reqWord: 'solicitudes',
    ownerWord: 'dueño',
    checkout: 'Checkout: TTL de 5 minutos',
    cta: '¿Orden de llegada o sorteo en la cola?',
    comment: 'Comenta abajo',
    carousel: {
      c1: {
        question:
          'Todos llegan en el mismo segundo. ¿Cómo no se cae el sistema?',
      },
      c2: {
        title: 'Regla de oro: la multitud nunca toca el stock.',
        sub: 'Pon un borde entre la demanda y el checkout.',
      },
      c3: {
        title: 'Cola virtual: admisión controlada por tasa.',
        sub: 'Un token bucket en el borde libera N por segundo — el core nunca ve a la multitud.',
      },
      c4: {
        title: 'Por qué el sorteo vence al bot.',
        sub: 'FIFO premia a quien automatiza la llegada; el sorteo uniforme anula la ventaja de llegar primero.',
      },
      c5: {
        title: 'Comprar un asiento es una sección crítica.',
        sub: 'acquire lock → reserva con TTL → confirma → libera.',
        badge:
          'sin lock = overselling · el TTL libera el asiento de un carrito abandonado',
      },
      c6: {
        title: 'Una compra, de punta a punta.',
        steps: [
          'cola virtual',
          'admisión (rate)',
          'sorteo',
          'lock + reserva (TTL)',
          'pago idempotente',
          'QR',
        ],
        note: 'idempotencia: el retry no cobra ni reserva dos veces.',
      },
      c7: {
        sub: 'FIFO es simple y auditable; el sorteo es justo bajo bots — y mucha más máquina de estados para operar.',
      },
      hashtags:
        '#ingenieriadesoftware #sistemasdistribuidos #backend #arquitectura #mundial',
    },
  },
};

export const { dictionaries, useStrings } = defineStrings<TicketSalesStrings>({
  pt: DICT.pt,
  en: DICT.en,
  es: DICT.es,
});
