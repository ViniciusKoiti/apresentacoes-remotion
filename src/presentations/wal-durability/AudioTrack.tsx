import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

/**
 * Trilha do WalDurabilityVideo — PLACEHOLDER de duas faixas (handoff p/ o
 * sonoplasta). Estrutura travada no roteiro: faixa de TENSÃO na fase do
 * problema (frames 0–449, dip 430–449) corta para a faixa de DROP no CORTE
 * SECO do frame 450 (virada problema→solução, cena 4 — perdido→recuperado).
 *
 * O sonoplasta deve:
 *   1. produzir/reusar `public/music/wal-durability/{tension,drop}.mp3`
 *      (reusar a sonoridade da série "banco por dentro");
 *   2. medir o downbeat do drop por RMS (ffmpeg) e ajustar `startFrom` abaixo
 *      para o tempo forte cair exatamente no frame 450.
 *
 * Os SFX já estão posicionados (arquivos genéricos de `public/sfx`). Áudio é
 * agnóstico de idioma → o mesmo AudioTrack serve pt/en/es. Gated por `music`,
 * mas ligado por padrão (regra 10 — render já com trilha, inclusive no Reel).
 */

const DROP_AT = 450; // corte seco problema→solução
const TENSION = 'music/wal-durability/tension.mp3';
const DROP = 'music/wal-durability/drop.mp3';

export const AudioTrack: React.FC<{ music?: boolean }> = ({ music = true }) => {
  if (!music) return null;
  return (
    <>
      {/* Faixa de tensão — fase do problema (0–449), mergulha no riser. */}
      <Sequence from={0} durationInFrames={DROP_AT}>
        <Html5Audio
          src={staticFile(TENSION)}
          volume={(frame) =>
            interpolate(
              frame,
              [0, 30, DROP_AT - 20, DROP_AT - 1],
              [0, 0.5, 0.5, 0.12],
              { extrapolateRight: 'clamp' },
            )
          }
        />
      </Sequence>

      {/* Faixa de drop — virada/solução (450→fim). startFrom = downbeat (TODO sonoplasta). */}
      <Sequence from={DROP_AT}>
        <Html5Audio
          src={staticFile(DROP)}
          startFrom={0}
          volume={(frame) =>
            interpolate(frame, [0, 12, 420, 450], [0.2, 0.55, 0.55, 0], {
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* network-break — o apagão do hook (crash ~f58). */}
      <Sequence from={56} durationInFrames={30}>
        <Html5Audio src={staticFile('sfx/network-break.mp3')} volume={0.5} />
      </Sequence>

      {/* Whooshes nos pushes de cena (SceneSlide) — 450 é corte seco, sem whoosh. */}
      {[120, 300, 630, 780].map((start) => (
        <Sequence
          key={`whoosh-${start}`}
          from={start - 3}
          durationInFrames={30}
        >
          <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.3} />
        </Sequence>
      ))}

      {/* Pop — o token vira registro no WAL (cena 2, ~f180). */}
      <Sequence from={180} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.4} />
      </Sequence>

      {/* Riser — sobe nos 20 frames antes do drop (430→450). */}
      <Sequence from={430} durationInFrames={24}>
        <Html5Audio src={staticFile('sfx/riser.mp3')} volume={0.5} />
      </Sequence>

      {/* Pop verde — o token ressuscita no replay (cena 4, recoverAt → ~f490). */}
      <Sequence from={490} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.5} />
      </Sequence>

      {/* Click — CTA (frame 780). */}
      <Sequence from={780} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/button-click.mp3')} volume={0.4} />
      </Sequence>
    </>
  );
};
