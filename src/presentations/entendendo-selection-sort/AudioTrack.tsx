import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

interface Props {
  /** Trilha embutida (regra 10 — render sempre com música). Default: true. */
  music?: boolean;
}

/**
 * Áudio do Short Cap 2 — Selection Sort. Tom calmo/educativo (sem tensão→drop).
 * Trilha ÚNICA reusada da série "banco por dentro" (`storage-page/main.mp3`,
 * versão slowed) + SFX discretos sincronizados por frame.
 *
 * Mapa de frames (570 = 19s):
 *   Cena 1 (hook)     0–119    root encara a playlist
 *   Cena 2 (mecânica) 120–359  varredura (pops) → menor verde (pop forte @270)
 *   Cena 3 (payoff)   360–494  O(n²) + estouro (pop @432)
 *   Cena 4 (CTA)      495–569  pergunta + fade pro loop
 */
export const AudioTrack: React.FC<Props> = ({ music = true }) => {
  // Pops da varredura (Cena 2): passos do highlight em frames globais.
  const scanPops = [150, 174, 198, 222, 246];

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
      {[120, 360, 495].map((from) => (
        <Sequence key={from} from={from} durationInFrames={20}>
          <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* pops — passos da varredura */}
      {scanPops.map((from) => (
        <Sequence key={from} from={from} durationInFrames={12}>
          <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
        </Sequence>
      ))}

      {/* pop forte — o menor acende verde (Cena 2 @270) */}
      <Sequence from={270} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* pop — estouro do payoff (Cena 3, big reveal @432) */}
      <Sequence from={432} durationInFrames={18}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.7} />
      </Sequence>

      {/* click — CTA */}
      <Sequence from={503} durationInFrames={16}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.5} />
      </Sequence>
    </>
  );
};
