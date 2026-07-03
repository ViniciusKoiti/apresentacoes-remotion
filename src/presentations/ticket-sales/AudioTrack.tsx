import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

interface Props {
  /** Inclui a trilha embutida (regra 10). Ligado por padrão, inclusive no Reel. */
  music?: boolean;
}

/**
 * Trilha do `TicketSalesVideo` — DUAS faixas (problema → solução), REUSADAS da
 * "série Copa" (as MESMAS de `dynamic-pricing`, copiadas para cá): a série tem
 * uma sonoridade só, como tema de programa. São transformações de faixas
 * existentes (ver `dynamic-pricing/AudioTrack.tsx` para a procedência):
 *
 *   tension.mp3 — dark/minimal *slowed* → cama do problema (overload/503/demanda),
 *     frames 0–149; mergulha (dip) nos últimos ~20 frames sob o riser.
 *   drop.mp3 — Voxel Revolution *slow* 0.92 → entra no CORTE SECO do frame 150
 *     (virada demanda→fila), `startFrom=450` (tempo forte da faixa). Cobre toda a
 *     fase da solução (fila → sorteio → lock → TTL → QR → CTA).
 *
 * Frame map (30fps, 780 frames = 26s):
 *   hook    0– 60  enxame afunda o servidor; ERRO 503 (break @30)
 *   demand 60–150  500.000 × 20.000 (BarChart)
 *   ── CORTE SECO + drop @ 150 ──
 *   queue 150–270  Fila Virtual na borda (herói admitido)
 *   draw  270–420  sorteio anti-bot (embaralha; herói sorteado)
 *   lock  420–570  PAYOFF: 10.000 → 1, herói crava o Lock (verde) @476
 *   ttl   570–690  checkout com TTL; herói paga → QR (~636)
 *   cta   690–780  pergunta de 2 lados + fade pro loop
 *
 * SFX (handoff): network-break no 503 (~30); riser 130–150; corte seco @150;
 * whooshes nos pushes do SceneSlide (~50/252/402/552/672 — 2→3 é corte seco,
 * SEM whoosh); pops no BarChart (~90) e na admissão da fila (~210); ticks do
 * sorteio (~290/308/326) + pop do herói sorteado (~390); click do lock @476
 * (10.000→1, âmbar→verde); pop do QR (~636); click do CTA (~704).
 */
export const AudioTrack: React.FC<Props> = ({ music = true }) => {
  return (
    <>
      {/* ── Faixa 1: tensão (problema) — corta no drop @150 ────────────── */}
      {music && (
        <Sequence from={0} durationInFrames={150}>
          <Html5Audio
            src={staticFile('music/ticket-sales/tension.mp3')}
            startFrom={0}
            volume={(f) =>
              interpolate(f, [0, 14, 128, 149], [0, 0.95, 0.95, 0.12], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      {/* ── Faixa 2: drop (solução) — tempo forte no corte seco, frame 150 ─ */}
      {music && (
        <Sequence from={150}>
          <Html5Audio
            src={staticFile('music/ticket-sales/drop.mp3')}
            startFrom={450}
            volume={(f) =>
              // local 0 = frame 150. Lock @476 → local 326 (dip p/ o click cortar).
              interpolate(
                f,
                [0, 60, 318, 340, 600, 629],
                [0.72, 0.72, 0.55, 0.72, 0.72, 0],
                { extrapolateRight: 'clamp' },
              )
            }
          />
        </Sequence>
      )}

      {/* ── network-break — servidor afunda, ERRO 503 (hook @30) ───────── */}
      <Sequence from={30} durationInFrames={22}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Whoosh — push 1→2 (SceneSlide, hook sai @50) ───────────────── */}
      <Sequence from={50} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Pop — barra gigante da demanda (500.000) ───────────────────── */}
      <Sequence from={90} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.6} />
      </Sequence>

      {/* ── Riser — 20 frames subindo até o corte seco/drop no 150 ─────── */}
      <Sequence from={130} durationInFrames={22}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.65} />
      </Sequence>

      {/* ── Pop — fila virtual admite o herói (token entregue) ─────────── */}
      <Sequence from={210} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.6} />
      </Sequence>

      {/* ── Whoosh — push 3→4 (SceneSlide, fila sai @252) ──────────────── */}
      <Sequence from={252} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Ticks — o sorteio embaralha os pacotes ─────────────────────── */}
      {[290, 308, 326].map((from) => (
        <Sequence key={from} from={from} durationInFrames={12}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* ── Pop — herói é o sorteado ───────────────────────────────────── */}
      <Sequence from={390} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* ── Whoosh — push 4→5 (SceneSlide, sorteio sai @402) ───────────── */}
      <Sequence from={402} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Click/lock — herói crava o assento, 10.000→1 (âmbar→verde) ──── */}
      <Sequence from={476} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.7} />
      </Sequence>

      {/* ── Whoosh — push 5→6 (SceneSlide, lock sai @552) ──────────────── */}
      <Sequence from={552} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Pop — pedido vira QR dentro da janela do TTL ───────────────── */}
      <Sequence from={636} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* ── Whoosh — push 6→7 (SceneSlide, TTL sai @672) ───────────────── */}
      <Sequence from={672} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Click — CTA (pergunta de 2 lados) ──────────────────────────── */}
      <Sequence from={704} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.5} />
      </Sequence>
    </>
  );
};
