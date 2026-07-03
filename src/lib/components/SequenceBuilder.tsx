/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Elimina o cálculo manual de `from` e `durationInFrames` para cada `<Sequence>`.
 * Recebe uma lista de cenas com duração em segundos e monta os `<Sequence>` automaticamente.
 *
 * Também centraliza a POLÍTICA DE TRANSIÇÃO (diretriz 7): com
 * `transition="slide"`, cada corte vira um push horizontal (`<SceneSlide>`)
 * sem que as cenas precisem se embrulhar uma a uma — e uma cena pode forçar
 * `transition: 'cut'` na sua entrada (a virada problema→solução, que casa
 * com o drop musical, é corte seco deliberado).
 */
import { Sequence, useVideoConfig } from 'remotion';
import { buildTimeline } from '../utils/sequences';
import type { SceneDef } from '../utils/sequences';
import { SceneSlide, SLIDE_EXIT_FRAMES } from './SceneSlide';
import type { SlideAxis, SlideMode } from './SceneSlide';

/** Como uma cena ENTRA: push horizontal ou corte seco. */
export type SceneTransition = 'slide' | 'cut';

interface SceneEntry extends SceneDef {
  component: React.ReactNode;
  /**
   * Sobrescreve a transição de ENTRADA desta cena (a saída da cena anterior
   * acompanha). Só tem efeito quando o builder tem `transition="slide"`.
   */
  transition?: SceneTransition;
}

interface ResolvedEntry extends SceneEntry {
  from: number;
  durationInFrames: number;
}

/**
 * Monta `<Sequence>` automaticamente a partir de cenas com duração em segundos.
 *
 * @param scenes      Lista de `{ id, durationSec, component, transition? }`.
 * @param fps         Frames por segundo. Default: o fps da composição.
 * @param transition  Política entre cenas. Default: 'none' (cortes secos —
 *                    comportamento original). Com 'slide', cada troca de cena
 *                    vira push horizontal, exceto onde a cena marca
 *                    `transition: 'cut'`.
 * @param slideDistance  Distância do push em px (repassado ao SceneSlide).
 *
 * @example
 * <SequenceBuilder scenes={[
 *   { id: 'intro',   durationSec: 4,  component: <Scene1 /> },
 *   { id: 'meio',    durationSec: 6,  component: <Scene2 /> },
 *   { id: 'final',   durationSec: 5,  component: <Scene3 /> },
 * ]} />
 *
 * @example — política de push com corte seco na virada (drop musical)
 * <SequenceBuilder transition="slide" scenes={[
 *   { id: 'hook',    durationSec: 4, component: <Scene1 /> },
 *   { id: 'problema',durationSec: 6, component: <Scene2 /> },
 *   { id: 'virada',  durationSec: 6, component: <Scene3 />, transition: 'cut' },
 *   { id: 'cta',     durationSec: 3, component: <Scene4 /> },
 * ]} />
 */
export const SequenceBuilder: React.FC<{
  scenes: SceneEntry[];
  fps?: number;
  transition?: 'slide' | 'none';
  slideDistance?: number;
  /** Eixo do push ('x' horizontal, 'y' vertical). Default: 'x'. */
  slideAxis?: SlideAxis;
  /** Forma da transição (push / dissolve / zoom). Default: 'push'. */
  slideMode?: SlideMode;
}> = ({
  scenes,
  fps,
  transition = 'none',
  slideDistance,
  slideAxis,
  slideMode,
}) => {
  const { fps: videoFps } = useVideoConfig();
  const timeline = buildTimeline(scenes, fps ?? videoFps) as ResolvedEntry[];

  const entryMode = (s: ResolvedEntry): SceneTransition =>
    transition === 'slide' ? (s.transition ?? 'slide') : 'cut';

  return (
    <>
      {timeline.map((s, i) => {
        const next = timeline[i + 1];
        const enter = i > 0 && entryMode(s) === 'slide';
        const exitAt =
          next && entryMode(next) === 'slide'
            ? s.durationInFrames - SLIDE_EXIT_FRAMES
            : undefined;

        const content =
          enter || exitAt !== undefined ? (
            <SceneSlide
              enter={enter}
              exitAt={exitAt}
              distance={slideDistance}
              axis={slideAxis}
              mode={slideMode}
            >
              {s.component}
            </SceneSlide>
          ) : (
            s.component
          );

        return (
          <Sequence
            key={s.id}
            from={s.from}
            durationInFrames={s.durationInFrames}
            name={s.id}
          >
            {content}
          </Sequence>
        );
      })}
    </>
  );
};
