import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { useAudioData, visualizeAudio } from '@remotion/media-utils';
import { SceneBackground, CaptionText, Unit, HUES } from '../../lib';
import {
  LINES,
  NARRATION_TOTAL_FRAMES,
  AUDIO_START,
  FADE_FRAMES,
  TOTAL_FRAMES,
  FPS,
  type NarrationLine,
} from './script';

const NARRATION_SRC = staticFile('voice/unit-water-ai/narration.mp3');

// Boca do Unit = equalizador de 5 barras. `visualizeAudio` devolve um
// espectro (bins de frequência); pegamos os graves/médios-graves (índices
// 1-5, pulando o bin 0 = DC) onde a energia da fala se concentra, e
// escalamos porque a magnitude crua do FFT fica bem abaixo de 1.
const SPECTRUM_SAMPLES = 16; // precisa manter sampleSize=2N potência de 2
const BIN_START = 1;
const BAR_COUNT = 5;
const LEVEL_GAIN = 6;

/**
 * UnitWaterAiVideo — primeiro vídeo do formato narrado (ver CLAUDE.md
 * "Formato longo (narrado)"). Unit conta, com a própria voz (KittenTTS), por
 * que treinar IA consome água — cena única contínua (não há corte de cena:
 * o ator fica em quadro do início ao fim, só a legenda e o estado de fala
 * mudam por frase). EN-only, sem i18n — exceção justificada (regra 1 do
 * canal é pro formato curto; ver seção do CLAUDE.md).
 */

// Última linha cujo startFrame já passou — mantém a legenda visível durante
// as pausas entre frases (não fica piscando pro vazio).
function currentLine(t: number): NarrationLine | null {
  let found: NarrationLine | null = null;
  for (const line of LINES) {
    if (line.startFrame <= t) found = line;
    else break;
  }
  return found;
}

const Stage: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame - AUDIO_START;

  const line = currentLine(t);
  const speaking = line !== null && t < line.startFrame + line.durFrames;
  const narrationDone = t >= NARRATION_TOTAL_FRAMES;

  // Amplitude real do narration.mp3 (não o flap sintético do Unit) — só dá
  // pra pedir o espectro dentro da janela em que o áudio de fato existe.
  const audioData = useAudioData(NARRATION_SRC);
  let mouthLevels: number[] | undefined;
  if (speaking && audioData && t >= 0 && t < NARRATION_TOTAL_FRAMES) {
    const spectrum = visualizeAudio({
      fps: FPS,
      frame: t,
      audioData,
      numberOfSamples: SPECTRUM_SAMPLES,
    });
    mouthLevels = spectrum
      .slice(BIN_START, BIN_START + BAR_COUNT)
      .map((v) => Math.min(1, v * LEVEL_GAIN));
  }

  const fadeOpacity = interpolate(
    frame,
    [TOTAL_FRAMES - FADE_FRAMES, TOTAL_FRAMES],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    },
  );

  return (
    <AbsoluteFill
      style={{
        opacity: fadeOpacity,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 64,
        padding: 80,
      }}
    >
      <Unit
        size={300}
        state={narrationDone ? 'achou' : 'pensando'}
        speaking={speaking}
        mouthLevels={mouthLevels}
        delay={0}
      />

      {line && (
        <CaptionText
          text={line.text}
          size="title"
          fitWidth={880}
          fitMaxLines={3}
          delayIn={AUDIO_START + line.startFrame}
        />
      )}
    </AbsoluteFill>
  );
};

export const UnitWaterAiVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#111318' }}>
      <SceneBackground variant="grid" accents={[HUES.cyan]} />
      <Stage />
      <Sequence from={AUDIO_START}>
        <Audio src={NARRATION_SRC} />
      </Sequence>
    </AbsoluteFill>
  );
};

export { TOTAL_FRAMES };
