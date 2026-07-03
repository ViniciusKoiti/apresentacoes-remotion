import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

interface Props {
  /** Inclui a trilha embutida (regra 10). Ligado por padrão, inclusive no Reel. */
  music?: boolean;
}

/**
 * Trilha da "série Copa" (dynamic-pricing) — DUAS faixas (problema → solução),
 * REUSADAS e transformadas para soarem distintas dos vídeos já publicados:
 *
 *   tension.mp3 — `pgvector-vs-milvus/tension.mp3` *slowed* 0.9 (dark minimal
 *     electronic, pitch baixo) → cama analítica sob hook+sinais+demanda
 *     (frames 0–419). Mergulha (dip) nos últimos ~22 frames sob o riser.
 *
 *   drop.mp3 — `vector-db-performance/drop.mp3` ("Voxel Revolution", triunfante)
 *     *slow* 0.92 (atempo, mantém pitch, ganha peso). O downbeat medido na fonte
 *     (414 frames) escala para ~450 ao desacelerar → startFrom=450 faz o tempo
 *     forte bater EXATAMENTE no CORTE SECO do frame 420 (virada demanda→payoff).
 *
 * Frame map (30fps, 840 frames = 28s):
 *   hook      0– 90  refresh: o preço saltou R$350→R$620 sozinho ✗
 *   signals  90–240  3 sinais → motor de preço
 *   demand  240–420  curva de demanda (P↑⇒Q↓)
 *   ── CORTE SECO + drop @ 420 ──
 *   payoff  420–600  U invertido P×Q; bolinha assenta no pico verde (~520), R$890
 *   contrast 600–720 preço fixo deixa dinheiro na mesa; cambista
 *   cta     720–840  pergunta de 2 lados + fade pro loop (828–840)
 *
 * SFX (handoff): riser 400–420; "ding/lock" ~520 (marcador crava o pico,
 * âmbar→verde); pops nos cards de sinal ~108/150/186 e no motor ~220; snap no
 * ✗ do hook ~40; whooshes nos pushes do SceneSlide ~80/222/582/702
 * (3→4 é corte seco, SEM whoosh — é o drop); click no CTA ~734.
 */
export const AudioTrack: React.FC<Props> = ({ music = true }) => {
  return (
    <>
      {/* ── Faixa 1: tensão (problema) — corta no drop @420 ────────────── */}
      {music && (
        <Sequence from={0} durationInFrames={420}>
          <Html5Audio
            src={staticFile('music/dynamic-pricing/tension.mp3')}
            startFrom={0}
            volume={(f) =>
              interpolate(f, [0, 14, 398, 419], [0, 0.95, 0.95, 0.12], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      {/* ── Faixa 2: drop (solução) — tempo forte no corte seco, frame 420 ─ */}
      {music && (
        <Sequence from={420}>
          <Html5Audio
            src={staticFile('music/dynamic-pricing/drop.mp3')}
            startFrom={450}
            volume={(f) =>
              interpolate(
                f,
                [0, 90, 110, 140, 360, 419],
                [0.72, 0.72, 0.55, 0.72, 0.72, 0],
                { extrapolateRight: 'clamp' },
              )
            }
          />
        </Sequence>
      )}

      {/* ── Snap — carimbo ✗ "mudou sozinho?!" (hook) ──────────────────── */}
      <Sequence from={40} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.35} />
      </Sequence>

      {/* ── Whoosh — push 1→2 (SceneSlide) ─────────────────────────────── */}
      <Sequence from={80} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Pops — cada sinal acende (fila/estoque/ritmo) ──────────────── */}
      {[108, 150, 186].map((from) => (
        <Sequence key={from} from={from} durationInFrames={18}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.6} />
        </Sequence>
      ))}

      {/* ── Pop — motor de preço cospe o token (ator) ──────────────────── */}
      <Sequence from={220} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* ── Whoosh — push 2→3 (SceneSlide) ─────────────────────────────── */}
      <Sequence from={222} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Riser — 20 frames subindo até o corte seco/drop no 420 ─────── */}
      <Sequence from={400} durationInFrames={22}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.65} />
      </Sequence>

      {/* ── Ding/lock — bolinha-preço crava o pico (âmbar→verde) ~520 ──── */}
      <Sequence from={520} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.75} />
      </Sequence>

      {/* ── Whoosh — push 4→5 (SceneSlide) ─────────────────────────────── */}
      <Sequence from={582} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Whoosh — push 5→6 (SceneSlide) ─────────────────────────────── */}
      <Sequence from={702} durationInFrames={26}>
        <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.5} />
      </Sequence>

      {/* ── Click — CTA "Comenta aí" ───────────────────────────────────── */}
      <Sequence from={734} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.5} />
      </Sequence>
    </>
  );
};
