import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

/**
 * Toda a lógica de áudio em um componente separado.
 * Fica dentro do <AbsoluteFill> principal junto com as cenas visuais.
 *
 * Mapa de frames:
 *   Cena 1 (intro)     0–119    cards dos bancos aparecem
 *   Cena 2 (falha)     120–239  nós de rede
 *   Cena 3 (ok)        240–389  replicação saudável
 *   Cena 4 (partição)  390–539  rede quebra → ERROR PING aqui
 *   Cena 5 (tradeoff)  540–749  cards surgem → POP aqui
 *   Cena 6 (cap)       750–899  conclusão
 *
 * Estratégia de música — fake-sinal.mp3:
 *   startFrom=2010 alinha o breakdown natural da faixa (t=80s) com o
 *   frame 390 (Cena 4). A música para sozinha quando a rede quebra —
 *   sem automação de volume no clímax. Retorna em t=85s junto à Cena 5.
 *
 *   Mapa música → vídeo:
 *     Frames   0– 390  (t=  0–13s)  →  faixa t=67–80s  (seção ativa)
 *     Frames 390– 540  (t= 13–18s)  →  faixa t=80–85s  (breakdown — silêncio)
 *     Frames 540– 900  (t= 18–30s)  →  faixa t=85–97s  (música retorna)
 */
export const AudioTrack: React.FC = () => {
  return (
    <>
      {/* ── Música de fundo ──────────────────────────────────────────────
          startFrom=2010 → começa em t=67s da faixa.
          Fade in no 1s inicial, fade out no 1s final.
          O silêncio dramático da partição é natural da música — sem duck.
      ─────────────────────────────────────────────────────────────── */}
      <Html5Audio
        src={staticFile('music/cap-database-choice/main.mp3')}
        startFrom={2010}
        volume={(frame) =>
          interpolate(
            frame,
            [0, 30, 120, 390, 540, 860, 900],
            [0, 0.45, 0.65, 0.65, 0.48, 0.48, 0],
            { extrapolateRight: 'clamp' },
          )
        }
      />

      {/* ── Whoosh — transição Cena 1 → 2 (frame 120) ───────────────── */}
      <Sequence from={116} durationInFrames={30}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Whoosh — transição Cena 3 → 4 (frame 390) ───────────────── */}
      <Sequence from={386} durationInFrames={30}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
      </Sequence>

      {/* ── Corte elétrico — rede se parte (frame 427 = breakDelay 30 + breakProgress 0.3×25 ≈ 37 frames após Cena 4) */}
      <Sequence from={427} durationInFrames={15}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.8} />
      </Sequence>

      {/* ── Pop — card Consistência surge (frame 540 + delay 8) ──────── */}
      <Sequence from={548} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>

      {/* ── Pop — card Disponibilidade surge (frame 540 + delay 28) ──── */}
      <Sequence from={568} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>
    </>
  );
};
