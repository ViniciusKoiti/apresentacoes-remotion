import { defineStrings, type Locale } from '../../lib';

/**
 * Dicionário do conceito "WAL / durabilidade" — Dia 5 da série "banco por
 * dentro" (Semana 1, "onde o dado mora"). Reel D5; nasce já prevendo o
 * carrossel-PDF irmão (par:carrossel-irmao), que compartilhará este arquivo.
 *
 * Termos técnicos crus NÃO entram aqui (renderizados em mono via CodeBadge,
 * idênticos nas três línguas): `WAL`, `COMMIT`, `fsync`, `heap`, `PITR`,
 * `8 KB`, `synchronous_commit`, `RAM`. Nenhum número é formatado por `Intl`
 * nesta peça — o payoff é qualitativo (perdido→recuperado) e `N`/`1` são
 * literais de contraste.
 *
 * Diretriz de tradução: manter ≤ comprimento do PT — headlines/badges encolhem
 * via `CaptionText fitWidth` para caber no mesmo espaço/tempo.
 */
export interface WalStrings {
  /** Termo-protagonista (o ator: a escrita confirmada) reusado nas frases. */
  terms: { write: string };
  scene1: { headline: string; sub: string; question: string; badge: string };
  scene2: { headline: string; sub: string; badge: string };
  scene3: {
    headline: string;
    sub: string;
    badge: string;
    log: string;
    page: string;
  };
  scene4: { headline: string; sub: string; payoff: string; badge: string };
  scene5: { headline: string; sub: string; badge: string; replica: string };
  scene6: { question: string; cta: string; next: string };
}

const TERMS: Record<Locale, WalStrings['terms']> = {
  pt: { write: 'sua escrita' },
  en: { write: 'your write' },
  es: { write: 'tu escritura' },
};

const build = (locale: Locale): WalStrings => {
  const t = TERMS[locale];
  const dict: Record<Locale, WalStrings> = {
    pt: {
      terms: t,
      scene1: {
        headline: 'Confirmou. Aí a energia cai.',
        sub: `${t.write} estava só na RAM. Sumiu.`,
        question: 'Então como o banco promete que não some?',
        badge: 'COMMIT ✓ … mas só na memória',
      },
      scene2: {
        headline: 'Antes de tocar a página, ele escreve no log.',
        sub: 'A mudança vai pro WAL, no disco — append sequencial.',
        badge: 'Write-Ahead = log ANTES da página',
      },
      scene3: {
        headline: '1 dado, 2 gravações.',
        sub: 'WAL primeiro (sequencial, rápido). A página depois, em background.',
        badge: 'N fsync aleatórios → 1 fsync sequencial',
        log: 'log sequencial · agora',
        page: 'página aleatória · depois',
      },
      scene4: {
        headline: 'O mesmo apagão. Agora com WAL.',
        sub: 'No restart, o banco relê o log e refaz a página.',
        payoff: 'perdido → recuperado',
        badge: `replay do WAL traz ${t.write} de volta`,
      },
      scene5: {
        headline: 'O log não serve só pra voltar do crash.',
        sub: 'O mesmo WAL alimenta a réplica e o backup no tempo (PITR).',
        badge: '1 log · crash recovery · replicação · PITR',
        replica: 'réplica',
      },
      scene6: {
        question: 'synchronous_commit ligado, ou desligado por performance?',
        cta: 'Comenta aí',
        next: 'Semana que vem: como o banco ACHA esse dado tão rápido.',
      },
    },
    en: {
      terms: t,
      scene1: {
        headline: 'You committed. Then the power drops.',
        sub: `${t.write} was only in RAM. Gone.`,
        question: 'So how does the database promise it survives?',
        badge: 'COMMIT ✓ … but only in memory',
      },
      scene2: {
        headline: 'Before touching the page, it writes the log.',
        sub: 'The change goes to the WAL, on disk — a sequential append.',
        badge: 'Write-Ahead = log BEFORE the page',
      },
      scene3: {
        headline: '1 piece of data, 2 writes.',
        sub: 'WAL first (sequential, fast). The page later, in background.',
        badge: 'N random fsyncs → 1 sequential fsync',
        log: 'sequential log · now',
        page: 'random page · later',
      },
      scene4: {
        headline: 'Same blackout. Now with WAL.',
        sub: 'On restart, the database replays the log and rebuilds the page.',
        payoff: 'lost → recovered',
        badge: `WAL replay brings ${t.write} back`,
      },
      scene5: {
        headline: "The log isn't just for crash recovery.",
        sub: 'The same WAL feeds the replica and point-in-time backups (PITR).',
        badge: '1 log · crash recovery · replication · PITR',
        replica: 'replica',
      },
      scene6: {
        question: 'synchronous_commit on, or off for performance?',
        cta: 'Comment below',
        next: 'Next week: how the database finds that data so fast.',
      },
    },
    es: {
      terms: t,
      scene1: {
        headline: 'Confirmaste. Y se va la luz.',
        sub: `${t.write} estaba solo en la RAM. Desapareció.`,
        question: 'Entonces, ¿cómo promete la base que no se pierde?',
        badge: 'COMMIT ✓ … pero solo en memoria',
      },
      scene2: {
        headline: 'Antes de tocar la página, escribe en el log.',
        sub: 'El cambio va al WAL, en disco — append secuencial.',
        badge: 'Write-Ahead = log ANTES de la página',
      },
      scene3: {
        headline: '1 dato, 2 escrituras.',
        sub: 'WAL primero (secuencial, rápido). La página después, en background.',
        badge: 'N fsync aleatorios → 1 fsync secuencial',
        log: 'log secuencial · ahora',
        page: 'página aleatoria · después',
      },
      scene4: {
        headline: 'El mismo apagón. Ahora con WAL.',
        sub: 'Al reiniciar, la base relee el log y rehace la página.',
        payoff: 'perdido → recuperado',
        badge: `el replay del WAL trae ${t.write} de vuelta`,
      },
      scene5: {
        headline: 'El log no sirve solo para volver del crash.',
        sub: 'El mismo WAL alimenta la réplica y el backup en el tiempo (PITR).',
        badge: '1 log · crash recovery · replicación · PITR',
        replica: 'réplica',
      },
      scene6: {
        question:
          '¿synchronous_commit activado, o desactivado por rendimiento?',
        cta: 'Comenta abajo',
        next: 'La semana que viene: cómo la base encuentra ese dato tan rápido.',
      },
    },
  };
  return dict[locale];
};

export const { dictionaries: strings, useStrings } = defineStrings<WalStrings>({
  pt: build('pt'),
  en: build('en'),
  es: build('es'),
});
