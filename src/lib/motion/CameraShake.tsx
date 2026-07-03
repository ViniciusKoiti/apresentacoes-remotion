/**
 * @reusable — tremor de impacto da câmera virtual. Para o BEAT de pancada:
 * o erro 503, a partição de rede, o carimbo ✗ — o frame inteiro treme e
 * assenta. Complementa o <CameraRig> (que só faz push-in/deriva suaves).
 *
 * Determinístico por frame (mistura de senos com períodos não harmônicos —
 * nada de Math.random, que quebra o render paralelo do Remotion). Envelope
 * quadrático: pancada forte no `at`, decaindo a zero em `decayFrames`.
 *
 *   <CameraShake at={30} amplitude={16}>
 *     <Cena />
 *   </CameraShake>
 *
 * Vários impactos na mesma cena: passe um array em `at`.
 * Disciplina (guia de animação): use no beat de impacto, não como idle —
 * para "nunca 100% parado" a deriva do <CameraRig> já cobre.
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export interface CameraShakeProps {
  /** Frame(s) do impacto, relativo(s) à cena. */
  at: number | number[];
  /** Deslocamento máximo em px no frame do impacto. Default: 14. */
  amplitude?: number;
  /** Frames até o tremor assentar. Default: 18. */
  decayFrames?: number;
  /** Rotação máxima em graus (0 desliga). Default: 0.5. */
  rotate?: number;
  /** Varia o padrão do tremor entre cenas/impactos irmãos. Default: 0. */
  seed?: number;
  children: React.ReactNode;
}

export const CameraShake: React.FC<CameraShakeProps> = ({
  at,
  amplitude = 14,
  decayFrames = 18,
  rotate = 0.5,
  seed = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const impacts = Array.isArray(at) ? at : [at];

  let x = 0;
  let y = 0;
  let rot = 0;
  for (const hit of impacts) {
    const t = frame - hit;
    if (t < 0 || t > decayFrames) continue;
    const envelope = (1 - t / decayFrames) ** 2;
    // Períodos não harmônicos (2.1 / 2.7 / 1.9) → tremor irregular sem RNG.
    x += Math.sin(t * 2.1 + seed) * amplitude * envelope;
    y += Math.cos(t * 2.7 + seed * 1.3) * amplitude * 0.8 * envelope;
    rot += Math.sin(t * 1.9 + seed * 2.1) * rotate * envelope;
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${x}px, ${y}px)${rot !== 0 ? ` rotate(${rot}deg)` : ''}`,
        transformOrigin: '50% 50%',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
