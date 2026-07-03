import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

interface Props {
  /** Inclui as trilhas de fundo. Desligar na variante Reel (música entra
   *  pela biblioteca do Instagram). Default: true. */
  music?: boolean;
}

/**
 * Mapa de frames (30s = 900 frames):
 *   hook         0–119    dor: p99 escalando num nó único
 *   architecture 120–299  extensão vs cluster
 *   query        300–449  SQL <=> vs API
 *   scale        450–629  VIRADA — 1M→1B, nó racha → shards (DROP no 450)
 *   payoff       630–779  trade-off decisivo (ToolCards)
 *   cta          780–899  pergunta + fade pro loop
 *
 * Estratégia de música — DUAS faixas (problema → solução), diretriz 8:
 *
 *   tension.mp3 (Suno, instrumental) — frames 0–449. Arco de build-up sob a
 *     fase do problema; mergulha (dip) nos últimos 20 frames sob o riser.
 *
 *   drop.mp3 (Suno, instrumental) — frame 450, startFrom=15. O downbeat da
 *     faixa (medido por RMS em 0.50s ≈ frame 15) bate EXATAMENTE no corte
 *     seco da virada — drop musical + 1M→1B no mesmo frame.
 */
export const AudioTrack: React.FC<Props> = ({ music = true }) => {
  return (
    <>
      {/* ── Faixa 1: tensão (problema) — corta no drop ─────────────────── */}
      {music && (
        <Sequence from={0} durationInFrames={450}>
          <Html5Audio
            src={staticFile('music/pgvector-vs-milvus/tension.mp3')}
            volume={(f) =>
              interpolate(f, [0, 14, 426, 449], [0, 1.0, 1.0, 0.12], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      {/* ── Faixa 2: drop (solução) — entra no tempo forte, frame 450 ──── */}
      {music && (
        <Sequence from={450}>
          <Html5Audio
            src={staticFile('music/pgvector-vs-milvus/drop.mp3')}
            startFrom={15}
            volume={(f) =>
              interpolate(
                f,
                [0, 60, 180, 360, 410, 449],
                [0.75, 0.6, 0.7, 0.7, 0.5, 0],
                { extrapolateRight: 'clamp' },
              )
            }
          />
        </Sequence>
      )}

      {/* ── Riser — 20 frames subindo até o drop no 450 ────────────────── */}
      <Sequence from={430} durationInFrames={22}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.6} />
      </Sequence>

      {/* ── Crack — o nó único racha / cluster se forma (frame 450) ────── */}
      <Sequence from={450} durationInFrames={22}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Whooshes — casam com os pushes do SceneSlide ───────────────── */}
      <Sequence from={114} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.45} />
      </Sequence>
      <Sequence from={294} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
      </Sequence>
      <Sequence from={622} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
      </Sequence>
      <Sequence from={772} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
      </Sequence>

      {/* ── Pops — shards do Milvus surgindo no drop (delay 25+i·14) ───── */}
      {[475, 489, 503, 517].map((from) => (
        <Sequence key={from} from={from} durationInFrames={12}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* ── Pops — cards de consulta (cena 3, delay 8/28 → 308/328) ───── */}
      <Sequence from={308} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.6} />
      </Sequence>
      <Sequence from={328} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.6} />
      </Sequence>

      {/* ── Pops — cards do payoff (cena 5, delay 8/28 → 638/658) ─────── */}
      <Sequence from={638} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.65} />
      </Sequence>
      <Sequence from={658} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.65} />
      </Sequence>

      {/* ── Click — CTA (cena 6, frame 780 + 14) ───────────────────────── */}
      <Sequence from={794} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.5} />
      </Sequence>
    </>
  );
};
