import { Html5Audio, Sequence, staticFile, interpolate } from 'remotion';

/**
 * Mapa de frames (30fps):
 *   overview      0– 119  (4s)
 *   atomicity   120– 284  (5.5s)
 *   consistency 285– 449  (5.5s)
 *   isolation   450– 614  (5.5s)
 *   durability  615– 779  (5.5s)
 *   conclusion  780– 899  (4s)
 *
 * startFrom=2280 → começa em t=76s da faixa.
 */
const SCENE_STARTS = [120, 285, 450, 615, 780];

export const AudioTrack: React.FC = () => {
  return (
    <>
      <Html5Audio
        src={staticFile('music/db-internals/main.mp3')}
        startFrom={2280}
        volume={(frame) =>
          interpolate(frame, [0, 30, 840, 900], [0, 0.5, 0.5, 0], {
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* Whoosh em cada troca de cena */}
      {SCENE_STARTS.map((start) => (
        <Sequence
          key={`whoosh-${start}`}
          from={start - 3}
          durationInFrames={30}
        >
          <Html5Audio src={staticFile('sfx/whoosh.mp3')} volume={0.32} />
        </Sequence>
      ))}

      {/* Pop — card do overview (entra ~6f após o início, delay=6 do AnimatedCard) */}
      <Sequence from={6} durationInFrames={20}>
        <Html5Audio src={staticFile('sfx/card-pop.mp3')} volume={0.42} />
      </Sequence>
    </>
  );
};
