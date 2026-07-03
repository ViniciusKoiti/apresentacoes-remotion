/**
 * @reusable — mapa DECLARATIVO de SFX: um array de cues em vez de N
 * `<Sequence><Html5Audio/></Sequence>` copiados à mão em cada AudioTrack.
 *
 *   <SfxTrack cues={[
 *     { at: 50,  src: WHOOSH },                 // troca de cena
 *     { at: 120, src: POP, volume: 0.5 },       // card entrando
 *     { at: 440, src: POP, volume: 0.55 },      // payoff
 *   ]} />
 *
 * Convenção do canal: whoosh nas trocas de cena com push, pop em card/spring,
 * click no CTA, network-break na quebra — os arquivos vivem em `public/sfx/`
 * (passe `staticFile('sfx/...')`).
 */
import { Html5Audio, Sequence } from 'remotion';

export interface SfxCue {
  /** Frame (absoluto na composição) em que o SFX dispara. */
  at: number;
  /** Src do arquivo (use `staticFile('sfx/...')`). */
  src: string;
  /** Volume. Default: 0.5 (SFX é tempero, não protagonista). */
  volume?: number;
  /** Janela do SFX em frames. Default: 18. */
  durationInFrames?: number;
  playbackRate?: number;
}

export interface SfxTrackProps {
  cues: SfxCue[];
}

export const SfxTrack: React.FC<SfxTrackProps> = ({ cues }) => (
  <>
    {cues.map((cue, i) => (
      <Sequence
        key={`${cue.at}-${i}`}
        from={cue.at}
        durationInFrames={cue.durationInFrames ?? 18}
      >
        <Html5Audio
          src={cue.src}
          volume={cue.volume ?? 0.5}
          playbackRate={cue.playbackRate}
        />
      </Sequence>
    ))}
  </>
);
