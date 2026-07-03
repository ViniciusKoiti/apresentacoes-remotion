import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

/**
 * Mapa de frames:
 *   Cena 1 (hook)       0–119    textos sequenciais
 *   Cena 2 (checkout)   120–299  botão + gateway + rede quebrando
 *   Cena 3 (partition)  300–479  nós divergentes
 *   Cena 4 (decision)   480–689  cards Consistência vs Disponibilidade
 *   Cena 5 (bank)       690–809  badges de tecnologia
 *   Cena 6 (conclusion) 810–899  conclusão
 *
 * Mesma faixa de cap-database-choice (Sinal Quebrado).
 * startFrom=2100 → começa em t=70s da faixa.
 * O breakdown natural em t=80s cai no frame 310 (quebra de rede, Cena 3).
 *
 *   Frames   0–310  (0–10.3s)  →  faixa t=70–80s  (seção ativa, build-up)
 *   Frames 310–480  (10–16s)   →  faixa t=80–86s  (breakdown — partição)
 *   Frames 480–900  (16–30s)   →  faixa t=86–100s (música retorna)
 */
export const AudioTrack: React.FC = () => {
  return (
    <>
      {/* ── Música de fundo ───────────────────────────────────────────── */}
      <Html5Audio
        src={staticFile('music/checkout-cap/main.mp3')}
        startFrom={2100}
        volume={(frame) =>
          interpolate(frame, [0, 30, 960, 1020], [0, 0.5, 0.5, 0], {
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* ── Whoosh — entrada Cena 2 (frame 125) ─────────────────────── */}
      <Sequence from={125} durationInFrames={30}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
      </Sequence>

      {/* ── Clique no botão Pagar (frame 148) ───────────────────────── */}
      <Sequence from={148} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.7} />
      </Sequence>

      {/* ── Pop — gateway autorizado surge (frame 168) ──────────────── */}
      <Sequence from={168} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Corte de rede — X vermelho Cena 3 (frame 310) ───────────── */}
      <Sequence from={310} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.85} />
      </Sequence>

      {/* ── Pop — card Consistência surge (frame 496) ───────────────── */}
      <Sequence from={496} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>

      {/* ── Pop — card Disponibilidade surge (frame 516) ────────────── */}
      <Sequence from={516} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.55} />
      </Sequence>
    </>
  );
};
