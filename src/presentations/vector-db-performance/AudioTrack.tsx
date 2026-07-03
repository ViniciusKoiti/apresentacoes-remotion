import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

interface Props {
  /** Inclui as trilhas de fundo. Desligar nas variantes Reel (música entra
   *  pela biblioteca do Instagram). Default: true. */
  music?: boolean;
}

/**
 * Mapa de frames (27s = 810 frames):
 *   Cena 1 (hook)        0–89    LIKE falha, carimbo ✗
 *   Cena 2 (embeddings)  90–239  texto → vetor
 *   Cena 3 (força bruta) 240–419 O(N) — comparar com todos
 *   Cena 4 (HNSW)        420–599 payoff 1M→20 + caminho verde
 *   Cena 5 (trade-off)   600–749 cards + ferramentas
 *   Cena 6 (CTA)         750–809 pergunta + fade pro loop
 *
 * Estratégia de música — DUAS faixas (problema → solução):
 *
 *   tension.mp3 ("Cipher", Kevin MacLeod) — frames 0–419, startFrom=240.
 *     Arco de tensão crescente da própria faixa: pulso quieto (t=8–13s da
 *     faixa) sob o hook/embeddings, degrau de energia em t=13s caindo no
 *     meio dos embeddings, intensidade acompanhando o contador de 1M.
 *     Nos últimos 24 frames ela mergulha (dip pré-drop) sob o riser.
 *
 *   drop.mp3 ("Voxel Revolution", Kevin MacLeod) — frame 420, startFrom=414.
 *     O tempo forte da seção cheia (t=13.8s da faixa, medido por RMS a
 *     100ms) bate EXATAMENTE no corte da cena 4 — drop musical, corte
 *     seco visual e payoff 1M→20 no mesmo frame.
 *
 * Mixagem (RMS por seção):
 *   tension: -28 dB (intro) a -19 dB (build) → vol 1.0, fica como cama.
 *   drop: seção cheia ≈ -13.5 dB → vol 0.7 ≈ -17 dBFS (alvo das regiões
 *   só-música); dip 0.5 na janela dos ticks; pops 0.7 ficam acima.
 */
export const AudioTrack: React.FC<Props> = ({ music = true }) => {
  return (
    <>
      {/* ── Faixa 1: tensão (problema) — corta no drop ─────────────────── */}
      {music && (
        <Sequence from={0} durationInFrames={420}>
          <Html5Audio
            src={staticFile('music/vector-db-performance/tension.mp3')}
            startFrom={240}
            volume={(f) =>
              interpolate(f, [0, 12, 396, 419], [0, 1.0, 1.0, 0.12], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      {/* ── Faixa 2: drop (solução) — entra no tempo forte, frame 420 ──── */}
      {music && (
        <Sequence from={420}>
          <Html5Audio
            src={staticFile('music/vector-db-performance/drop.mp3')}
            startFrom={414}
            volume={(f) =>
              interpolate(
                f,
                [0, 57, 125, 160, 350, 389],
                [0.7, 0.5, 0.5, 0.7, 0.7, 0],
                { extrapolateRight: 'clamp' },
              )
            }
          />
        </Sequence>
      )}

      {/* ── Snap — carimbo ✗ no LIKE (cena 1) ──────────────────────────── */}
      <Sequence from={10} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.4} />
      </Sequence>

      {/* ── Riser — 23 frames subindo até o drop no 420 ────────────────── */}
      <Sequence from={397} durationInFrames={24}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.65} />
      </Sequence>

      {/* ── Ticks — um pop curto a cada salto do HNSW ───────────────────
          Cena 4 começa no frame 420; salto i completa em 45 + i·14 + 12
          (PATH_START + i·HOP_GAP + HOP_DRAW) → 477, 491, 505, 519, 533. */}
      {[477, 491, 505, 519, 533].map((from) => (
        <Sequence key={from} from={from} durationInFrames={12}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* ── Pop — chip '"sapato esportivo" ✓' (frame 420 + 129) ────────── */}
      <Sequence from={549} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* ── Pops — cards Velocidade e Recall (frame 600 + 8 / + 28) ───── */}
      <Sequence from={608} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>
      <Sequence from={628} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* ── Click — CTA "Comenta aí" (frame 750 + 14) ──────────────────── */}
      <Sequence from={764} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.5} />
      </Sequence>
    </>
  );
};
