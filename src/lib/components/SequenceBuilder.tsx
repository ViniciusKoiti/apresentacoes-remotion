/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Elimina o cálculo manual de `from` e `durationInFrames` para cada `<Sequence>`.
 * Recebe uma lista de cenas com duração em segundos e monta os `<Sequence>` automaticamente.
 */
import { Sequence } from 'remotion';
import { buildTimeline } from '../utils/sequences';
import type { SceneDef } from '../utils/sequences';

interface SceneEntry extends SceneDef {
  component: React.ReactNode;
}

interface ResolvedEntry extends SceneEntry {
  from: number;
  durationInFrames: number;
}

/**
 * Monta `<Sequence>` automaticamente a partir de cenas com duração em segundos.
 *
 * @param scenes  Lista de `{ id, durationSec, component }`.
 * @param fps     Frames por segundo. Default: 30.
 *
 * @example
 * <SequenceBuilder scenes={[
 *   { id: 'intro',   durationSec: 4,  component: <Scene1 /> },
 *   { id: 'meio',    durationSec: 6,  component: <Scene2 /> },
 *   { id: 'final',   durationSec: 5,  component: <Scene3 /> },
 * ]} />
 *
 * @example — fps diferente
 * <SequenceBuilder scenes={scenes} fps={60} />
 */
export const SequenceBuilder: React.FC<{ scenes: SceneEntry[]; fps?: number }> = ({
  scenes,
  fps = 30,
}) => {
  const timeline = buildTimeline(scenes, fps) as ResolvedEntry[];

  return (
    <>
      {timeline.map((s) => (
        <Sequence
          key={s.id}
          from={s.from}
          durationInFrames={s.durationInFrames}
          name={s.id}
        >
          {s.component}
        </Sequence>
      ))}
    </>
  );
};
