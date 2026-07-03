/**
 * Roteiro + timing do UnitWaterAiVideo — primeiro vídeo do formato narrado
 * (ver CLAUDE.md "Formato longo (narrado)"). EN-only por decisão do dono
 * (KittenTTS só fala inglês); sem i18n — exceção justificada, não é a regra
 * padrão do canal.
 */

export interface NarrationLine {
  /** Texto de exibição (legenda) — diferente do texto enviado ao TTS, que
   * recebeu siglas soletradas ("G P T three", "G P Us") pra pronúncia correta. */
  text: string;
  /** Frame de início relativo ao começo do áudio (frame 0 = início de narration.mp3). */
  startFrame: number;
  durFrames: number;
}

export const FPS = 30;

// Gerado a partir do áudio real — KittenTTS (voice expr-voice-4-m),
// public/voice/unit-water-ai/narration.mp3, 28.575s / 857 frames @ 30fps.
// Dado-fonte: treinar o GPT-3 consumiu ~700.000 litros de água doce
// (estudo UC Riverside, citado por Bloomberg/CASW — ver docs/tts-samples/).
export const LINES: NarrationLine[] = [
  {
    text: 'Every time an AI model trains, water disappears.',
    startFrame: 0,
    durFrames: 119,
  },
  {
    text: 'Training GPT-3 alone used about 700,000 liters of fresh water.',
    startFrame: 128,
    durFrames: 175,
  },
  {
    text: "That's close to half an Olympic pool.",
    startFrame: 311,
    durFrames: 82,
  },
  {
    text: 'It goes into cooling towers, keeping thousands of GPUs from overheating.',
    startFrame: 402,
    durFrames: 155,
  },
  {
    text: 'Bigger models. Bigger clusters. Bigger thirst.',
    startFrame: 565,
    durFrames: 98,
  },
  {
    text: "So next time you ask a chatbot something: it's not just tokens. It's water too.",
    startFrame: 672,
    durFrames: 185,
  },
];

export const NARRATION_TOTAL_FRAMES = 857;
/** Frames de entrada do Unit antes de começar a falar (spring assentando). */
export const AUDIO_START = 20;
/** Segura o payoff final com Unit em "achou" antes do fade. */
export const POST_HOLD = 36;
/** Fade pro fundo puro no final (diretriz 5 — loop invisível). */
export const FADE_FRAMES = 20;

export const TOTAL_FRAMES = AUDIO_START + NARRATION_TOTAL_FRAMES + POST_HOLD;
