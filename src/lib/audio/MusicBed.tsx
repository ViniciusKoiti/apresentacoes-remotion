/**
 * @reusable — o padrão DUAS-FAIXAS (diretrizes 8–10) componentizado.
 *
 * Todo AudioTrack do canal reescreve as mesmas ~60 linhas: faixa de tensão como
 * cama do problema, MERGULHO (dip) nos ~20 frames pré-drop, riser subindo, e a
 * faixa do drop entrando no tempo forte exatamente no frame da virada visual.
 * Este componente encapsula essa coreografia:
 *
 *   <MusicBed
 *     tension={staticFile('music/minha-apr/tension.mp3')}
 *     drop={staticFile('music/minha-apr/drop.mp3')}
 *     dropAt={360}
 *     dropStartFrom={15}   // downbeat medido por RMS — continue medindo!
 *   />
 *
 * Sem `drop`, vira o padrão faixa-única calma (série educativa): tensão cobre
 * o vídeo inteiro com fade in/out.
 *
 * O que NÃO faz (segue com o sonoplasta): medir o downbeat por RMS, calibrar
 * o alvo de −17 dBFS por seção e os dips finos sob janelas de SFX — os volumes
 * aqui são os DEFAULTS da diretriz; ajuste por props quando a mixagem pedir.
 */
import { Html5Audio, Sequence, interpolate, useVideoConfig } from 'remotion';

export interface MusicBedProps {
  /** Src da faixa de tensão (use `staticFile(...)`). */
  tension: string;
  /** Src da faixa do drop. Omitido = modo faixa-única. */
  drop?: string;
  /** Frame da virada visual — o corte seco onde o drop entra. */
  dropAt?: number;
  /** `startFrom` da tensão (offset dentro do arquivo). Default: 0. */
  tensionStartFrom?: number;
  /** `startFrom` do drop — alinhe o DOWNBEAT (medido por RMS) ao `dropAt`. Default: 0. */
  dropStartFrom?: number;
  /** Volume-cama da tensão. Default: 1.0. */
  tensionVolume?: number;
  /** Volume-cama do drop (alvo ≈ −17 dBFS). Default: 0.7. */
  dropVolume?: number;
  /** Frames de mergulho da tensão antes do drop. Default: 20. */
  dipFrames?: number;
  /** Volume da tensão no fundo do mergulho. Default: 0.12. */
  dipTo?: number;
  /** Src do riser pré-drop. `false` desliga. Default: nenhum (passe `staticFile('sfx/riser.mp3')`). */
  riser?: string | false;
  /** Duração do riser em frames (termina no `dropAt`). Default: 20. */
  riserFrames?: number;
  riserVolume?: number;
  /** Frames de fade-in da tensão. Default: 10. */
  fadeIn?: number;
  /** Frame em que a trilha começa o fade final (loop invisível). Default: 12 frames antes do fim. */
  fadeOutAt?: number;
  /** Duração do fade final. Default: 12. */
  fadeOutFrames?: number;
}

export const MusicBed: React.FC<MusicBedProps> = ({
  tension,
  drop,
  dropAt,
  tensionStartFrom = 0,
  dropStartFrom = 0,
  tensionVolume = 1.0,
  dropVolume = 0.7,
  dipFrames = 20,
  dipTo = 0.12,
  riser = false,
  riserFrames = 20,
  riserVolume = 0.65,
  fadeIn = 10,
  fadeOutAt,
  fadeOutFrames = 12,
}) => {
  const { durationInFrames } = useVideoConfig();
  const outAt = fadeOutAt ?? durationInFrames - fadeOutFrames;
  const hasDrop = drop !== undefined && dropAt !== undefined;

  return (
    <>
      {/* Faixa 1 — tensão: cama do problema; mergulha sob o riser pré-drop */}
      <Sequence from={0} durationInFrames={hasDrop ? dropAt : undefined}>
        <Html5Audio
          src={tension}
          startFrom={tensionStartFrom}
          volume={(f) =>
            hasDrop
              ? interpolate(
                  f,
                  [0, fadeIn, dropAt! - dipFrames, dropAt! - 1],
                  [0, tensionVolume, tensionVolume, dipTo],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                )
              : interpolate(
                  f,
                  [0, fadeIn, outAt, outAt + fadeOutFrames],
                  [0, tensionVolume, tensionVolume, 0],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
                )
          }
        />
      </Sequence>

      {/* Faixa 2 — drop: entra no tempo forte do frame da virada */}
      {hasDrop && (
        <Sequence from={dropAt}>
          <Html5Audio
            src={drop}
            startFrom={dropStartFrom}
            volume={(f) =>
              interpolate(
                f,
                [0, outAt - dropAt!, outAt - dropAt! + fadeOutFrames],
                [dropVolume, dropVolume, 0],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
              )
            }
          />
        </Sequence>
      )}

      {/* Riser — sobe até cravar no drop */}
      {hasDrop && riser !== false && riser !== undefined && (
        <Sequence from={dropAt! - riserFrames} durationInFrames={riserFrames}>
          <Html5Audio src={riser} volume={riserVolume} />
        </Sequence>
      )}
    </>
  );
};
