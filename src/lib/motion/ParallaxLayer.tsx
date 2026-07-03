/**
 * @reusable — uma camada de profundidade dentro de <ParallaxScene>. Aplica a
 * câmera compartilhada ESCALADA por `depth`: near (1) recebe o push-in/deriva
 * cheios, far (→0) fica quase parado ("mais longe"). `blur` dá o DoF do fundo.
 *
 *   <ParallaxLayer depth={0.3} blur={7}><SceneBackground variant="grid" /></ParallaxLayer>
 *   <ParallaxLayer depth={1}><Herói /></ParallaxLayer>
 */
import { useContext } from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from 'remotion';
import { ParallaxContext } from './ParallaxScene';
import { cameraDrift } from './drift';

export interface ParallaxLayerProps {
  /** Profundidade: 0 = fundo (quase parado) … 1 = frente (câmera cheia). Default: 1. */
  depth?: number;
  /** Desfoque em px (DoF — normalmente em camadas de fundo). Default: 0. */
  blur?: number;
  /** Opacidade da camada. Default: 1. */
  opacity?: number;
  /** Fase da deriva em frames — dessincroniza camadas irmãs. Default: 0. */
  phase?: number;
  children: React.ReactNode;
}

/** Profundidades canônicas — receita de 3 camadas sem engenharia por cena. */
export const PARALLAX_DEPTHS = {
  /** Fundo/atmosfera (SceneBackground): quase parado, aceita blur. */
  far: 0.25,
  /** Elementos de apoio (chips, labels, decoração). */
  mid: 0.6,
  /** O herói/ator — câmera cheia. */
  near: 1,
} as const;

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  depth = 1,
  blur = 0,
  opacity = 1,
  phase = 0,
  children,
}) => {
  const { zoom, driftX, driftY, freqX, freqY, rampFrames } =
    useContext(ParallaxContext);
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const ramp = rampFrames ?? durationInFrames;
  const p = interpolate(frame, [0, ramp], [0, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.ease),
  });
  const scale = 1 + zoom * depth * p;
  const drift = cameraDrift(frame, { driftX, driftY, freqX, freqY, phase });
  const x = drift.x * depth;
  const y = drift.y * depth;
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale}) translate(${x}px, ${y}px)`,
        transformOrigin: '50% 50%',
        filter: blur > 0 ? `blur(${blur}px)` : undefined,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
