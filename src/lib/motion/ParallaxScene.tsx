/**
 * @reusable — parallax DECLARATIVO por profundidade. Em vez de aninhar
 * <CameraRig> na mão com zoom/drift diferentes por camada, você declara UMA
 * câmera aqui e cada <ParallaxLayer depth> se move proporcionalmente:
 *
 *   <ParallaxScene zoom={0.16}>
 *     <ParallaxLayer depth={0.3} blur={7}><Fundo /></ParallaxLayer>   // longe, quase parado
 *     <ParallaxLayer depth={1}><Herói /></ParallaxLayer>              // perto, câmera cheia
 *   </ParallaxScene>
 *
 * A câmera (push-in + deriva) vive no context; as camadas só consomem. Sem
 * provider, <ParallaxLayer> usa os defaults (funciona solta também).
 */
import { createContext } from 'react';
import { AbsoluteFill } from 'remotion';

export interface ParallaxConfig {
  /** Escala total do push-in (na camada depth=1). */
  zoom: number;
  /** Amplitude da deriva horizontal em px (na depth=1). */
  driftX: number;
  /** Amplitude da deriva vertical em px (na depth=1). */
  driftY: number;
  /** Período da deriva horizontal em frames (maior = mais lenta). Default: 70. */
  freqX?: number;
  /** Período da deriva vertical em frames. Default: 90. */
  freqY?: number;
  /**
   * Frames em que o push-in completa. `undefined` = usa o `durationInFrames` da
   * composição (vídeo inteiro). Defina (ex.: 90) para um push-in POR CENA quando
   * a cena for uma `<Sequence>` curta (o frame reinicia a cada cena).
   */
  rampFrames?: number;
}

export const ParallaxContext = createContext<ParallaxConfig>({
  zoom: 0.16,
  driftX: 24,
  driftY: 14,
});

export interface ParallaxSceneProps extends Partial<ParallaxConfig> {
  children: React.ReactNode;
}

export const ParallaxScene: React.FC<ParallaxSceneProps> = ({
  zoom = 0.16,
  driftX = 24,
  driftY = 14,
  freqX,
  freqY,
  rampFrames,
  children,
}) => (
  <ParallaxContext.Provider
    value={{ zoom, driftX, driftY, freqX, freqY, rampFrames }}
  >
    <AbsoluteFill>{children}</AbsoluteFill>
  </ParallaxContext.Provider>
);
