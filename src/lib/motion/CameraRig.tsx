/**
 * @reusable — "câmera virtual 2D": dá o movimento de vídeo-propaganda sem 3D.
 * Aplica às camadas-filho um PUSH-IN lento e contínuo (a cena sempre respira pra
 * frente) + uma deriva senoidal sutil (nunca 100% parado). Determinístico por
 * frame; o zoom rampa ao longo do `durationInFrames` da composição.
 *
 *   <CameraRig zoom={0.14}><Cena /></CameraRig>
 *
 * Parallax: aninhe camadas em <CameraRig> com `zoom`/`drift` diferentes (fundo
 * com menos que o primeiro plano) — o que se move menos "fica mais longe".
 */
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from 'remotion';
import { cameraDrift } from './drift';

export interface CameraRigProps {
  /** Escala total adicionada ao longo da composição (push-in). Default: 0.14. */
  zoom?: number;
  /** Amplitude da deriva horizontal em px. Default: 22. */
  driftX?: number;
  /** Amplitude da deriva vertical em px. Default: 14. */
  driftY?: number;
  /** Período da deriva horizontal em frames (maior = mais lenta). Default: 70. */
  freqX?: number;
  /** Período da deriva vertical em frames. Default: 90. */
  freqY?: number;
  /** Fase da deriva em frames — dessincroniza rigs irmãos. Default: 0. */
  phase?: number;
  /** Origem do zoom ('50% 50%' = centro). Default: centro. */
  origin?: string;
  /** Frames em que o push-in completa. `undefined` = `durationInFrames` da composição. Defina (ex.: 90) p/ push-in POR CENA (o frame reinicia por `<Sequence>`). */
  rampFrames?: number;
  children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  zoom = 0.14,
  driftX = 22,
  driftY = 14,
  freqX,
  freqY,
  phase,
  origin = '50% 50%',
  rampFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const scale = interpolate(
    frame,
    [0, rampFrames ?? durationInFrames],
    [1, 1 + zoom],
    {
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.ease),
    },
  );
  const { x, y } = cameraDrift(frame, { driftX, driftY, freqX, freqY, phase });
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale}) translate(${x}px, ${y}px)`,
        transformOrigin: origin,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
