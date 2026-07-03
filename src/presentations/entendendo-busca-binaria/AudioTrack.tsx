import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

interface Props {
  /** Trilha embutida (regra 10 — render sempre com música). Default: true. */
  music?: boolean;
}

/**
 * Áudio do Short Cap 1 — tom calmo/educativo (sem esquema tensão→drop). Trilha
 * ÚNICA reusada da série "banco por dentro" (`storage-page/main.mp3`, já em
 * versão slowed) + SFX discretos sincronizados por frame.
 *
 * Mapa de frames (570 = 19s):
 *   Cena 1 (hook)    0–119    root varre 1 bi um por um
 *   Cena 2 (binária) 120–329  cortes pela metade (pops nos cortes)
 *   Cena 3 (payoff)  330–479  O(n)×O(log n) + 1bi→30
 *   Cena 4 (CTA)     480–569  pergunta + fade pro loop
 */
export const AudioTrack: React.FC<Props> = ({ music = true }) => {
  // Cortes da busca binária (Cena 2): START=24, GAP=26, 6 passos → frame global.
  const cuts = [0, 1, 2, 3, 4, 5].map((i) => 120 + 24 + i * 26);

  return (
    <>
      {music && (
        <Sequence from={0}>
          <Html5Audio
            src={staticFile('music/storage-page/main.mp3')}
            startFrom={300}
            volume={(f) =>
              interpolate(f, [0, 16, 520, 569], [0, 0.55, 0.55, 0], {
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      {/* whooshes nos cortes de cena */}
      {[120, 330, 480].map((from) => (
        <Sequence key={from} from={from} durationInFrames={20}>
          <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* pops — cada corte pela metade da busca binária */}
      {cuts.map((from) => (
        <Sequence key={from} from={from} durationInFrames={12}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.45} />
        </Sequence>
      ))}

      {/* pop — payoff 1bi→30 (Cena 3, reveal em 330+66) */}
      <Sequence from={396} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* click — CTA */}
      <Sequence from={488} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.5} />
      </Sequence>
    </>
  );
};
