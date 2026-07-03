/**
 * @reusable — deriva senoidal da "câmera de mão" virtual, compartilhada por
 * <CameraRig> e <ParallaxLayer> (antes cada um repetia a fórmula com as
 * constantes 70/90 hardcoded). Determinística por frame.
 *
 * `freqX`/`freqY` são PERÍODOS em frames (maior = deriva mais lenta); usar dois
 * períodos diferentes evita movimento circular perfeito (lê mais orgânico).
 * `phase` desloca o ciclo — dê fases diferentes a camadas irmãs para elas não
 * derivarem em uníssono.
 */
export interface DriftOptions {
  /** Amplitude horizontal em px. Default: 22. */
  driftX?: number;
  /** Amplitude vertical em px. Default: 14. */
  driftY?: number;
  /** Período horizontal em frames. Default: 70. */
  freqX?: number;
  /** Período vertical em frames. Default: 90. */
  freqY?: number;
  /** Deslocamento de fase em frames. Default: 0. */
  phase?: number;
}

export const cameraDrift = (
  frame: number,
  {
    driftX = 22,
    driftY = 14,
    freqX = 70,
    freqY = 90,
    phase = 0,
  }: DriftOptions = {},
): { x: number; y: number } => ({
  x: Math.sin((frame + phase) / freqX) * driftX,
  y: Math.cos((frame + phase) / freqY) * driftY,
});
