/**
 * @reusable — envelope do kit cinematográfico 3D. Encapsula TODO o acabamento
 * (canvas WebGL + tone mapping ACES + ambiente de estúdio p/ reflexo + sombra de
 * contato + bloom + vinheta + DoF opcional) pra que a cena só precise pôr o
 * herói dentro:
 *
 *   <CinematicStage env="neon">
 *     <CinematicCard material="darkChrome" face="320" />
 *   </CinematicStage>
 *
 * PRINCÍPIO: 3D só pro herói; títulos/HUDs/legendas continuam 2D Remotion POR
 * CIMA (texto nítido, clareza didática). O <CinematicStage> é a camada de fundo.
 * Custo: WebGL renderiza mais lento que 2D → usar nos beats de hook/payoff, não
 * na apresentação inteira. Determinístico por frame (sync de áudio/i18n de graça).
 *
 * Movimento de câmera (compõe livremente):
 * - `dolly` — push-in no eixo da câmera (assenta em `cameraZ`).
 * - `orbit` — arco em graus ao redor do alvo ao longo de `orbitFrames`
 *   (ease-in-out); negativo orbita pro outro lado.
 * - `cameraY` + `target` — enquadra herói fora do centro / câmera alta-baixa.
 */
import * as THREE from 'three';
import { useVideoConfig, useCurrentFrame, interpolate, Easing } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { ContactShadows, PerspectiveCamera } from '@react-three/drei';
import {
  EffectComposer,
  Bloom,
  Vignette,
  DepthOfField,
} from '@react-three/postprocessing';
import { StudioEnvironment, ENV_BG, type EnvPreset } from './StudioEnvironment';

/**
 * Câmera dirigida por frame: push-in (dolly) + órbita ao redor do `target`,
 * sempre olhando pra ele. Determinístico (sem useFrame/relógio).
 */
const StageCamera: React.FC<{
  cameraZ: number;
  cameraY: number;
  fov: number;
  dolly: number;
  dollyFrames: number;
  orbit: number;
  orbitFrames: number;
  target: [number, number, number];
}> = ({
  cameraZ,
  cameraY,
  fov,
  dolly,
  dollyFrames,
  orbit,
  orbitFrames,
  target,
}) => {
  const frame = useCurrentFrame();
  const radius =
    dolly > 0
      ? interpolate(frame, [0, dollyFrames], [cameraZ + dolly, cameraZ], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        })
      : cameraZ;
  const angle =
    orbit !== 0
      ? (interpolate(frame, [0, orbitFrames], [0, orbit], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.ease),
        }) *
          Math.PI) /
        180
      : 0;
  const x = target[0] + Math.sin(angle) * radius;
  const z = target[2] + Math.cos(angle) * radius;
  return (
    <PerspectiveCamera
      makeDefault
      position={[x, cameraY, z]}
      fov={fov}
      onUpdate={(cam) => cam.lookAt(...target)}
    />
  );
};

export interface CinematicStageProps {
  /** Preset de iluminação/reflexo. Default: 'neon'. */
  env?: EnvPreset;
  /** Intensidade do bloom (0 desliga). Default: 0.5. */
  bloom?: number;
  /** Escuridão da vinheta (0 desliga). Default: 0.82. */
  vignette?: number;
  /**
   * Profundidade de campo (bokeh). 0 desliga (default). 1–4 = intensidade do
   * desfoque fora do plano de foco; o plano de foco fica em `dofTarget`.
   */
  dof?: number;
  /** Ponto de FOCO do DoF em coordenadas de mundo. Default: o `target` da câmera (o herói fica nítido, o resto desfoca). */
  dofTarget?: [number, number, number];
  /** Sombra de contato sob o herói. Default: true. */
  shadow?: boolean;
  /** Altura Y da sombra de contato (o "chão"). Default: -2.0. */
  shadowY?: number;
  /** Opacidade da sombra de contato. Default: 0.55. */
  shadowOpacity?: number;
  /** Distância da câmera no eixo Z. Default: 6.4. */
  cameraZ?: number;
  /** Altura da câmera no eixo Y (câmera alta/baixa). Default: 0. */
  cameraY?: number;
  /** Ponto que a câmera enquadra/persegue. Default: [0, 0, 0]. */
  target?: [number, number, number];
  /** Campo de visão da câmera. Default: 40. */
  fov?: number;
  /** Push-in: unidades extras de afastamento no frame 0 que assentam em cameraZ. 0 = estática. Default: 0. */
  dolly?: number;
  /** Duração do push-in em frames. Default: 40. */
  dollyFrames?: number;
  /** Arco de órbita em graus ao redor do target (0 = sem órbita; negativo inverte). Default: 0. */
  orbit?: number;
  /** Frames até a órbita completar o arco. Default: 120. */
  orbitFrames?: number;
  /** Intensidade da luz ambiente. Default: 0.18. */
  ambient?: number;
  /** Luz principal (key): posição/intensidade/cor. Default: [3,5,4] · 0.9 · branca. */
  keyLight?: {
    position?: [number, number, number];
    intensity?: number;
    color?: string;
  };
  /** Exposição do tone mapping ACES. Default: 1.05. */
  exposure?: number;
  /** Cor de fundo. Default: a recomendada do preset. */
  background?: string;
  /** Os heróis 3D (<CinematicCard> etc.). */
  children: React.ReactNode;
}

export const CinematicStage: React.FC<CinematicStageProps> = ({
  env = 'neon',
  bloom = 0.5,
  vignette = 0.82,
  dof = 0,
  dofTarget,
  shadow = true,
  shadowY = -2.0,
  shadowOpacity = 0.55,
  cameraZ = 6.4,
  cameraY = 0,
  target = [0, 0, 0],
  fov = 40,
  dolly = 0,
  dollyFrames = 40,
  orbit = 0,
  orbitFrames = 120,
  ambient = 0.18,
  keyLight,
  exposure = 1.05,
  background,
  children,
}) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, cameraY, cameraZ], fov }}
      gl={{
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: exposure,
      }}
      style={{ backgroundColor: background ?? ENV_BG[env] }}
    >
      <StageCamera
        cameraZ={cameraZ}
        cameraY={cameraY}
        fov={fov}
        dolly={dolly}
        dollyFrames={dollyFrames}
        orbit={orbit}
        orbitFrames={orbitFrames}
        target={target}
      />
      <ambientLight intensity={ambient} />
      <directionalLight
        position={keyLight?.position ?? [3, 5, 4]}
        intensity={keyLight?.intensity ?? 0.9}
        color={keyLight?.color ?? '#ffffff'}
      />

      <StudioEnvironment preset={env} />

      {children}

      {shadow && (
        <ContactShadows
          position={[0, shadowY, 0]}
          opacity={shadowOpacity}
          scale={10}
          blur={2.6}
          far={4}
          color="#000000"
        />
      )}

      {(bloom > 0 || vignette > 0 || dof > 0) && (
        <EffectComposer>
          {dof > 0 ? (
            <DepthOfField
              target={dofTarget ?? target}
              focalLength={0.05}
              bokehScale={dof}
            />
          ) : (
            <></>
          )}
          {bloom > 0 ? (
            <Bloom
              intensity={bloom}
              luminanceThreshold={0.7}
              luminanceSmoothing={0.3}
              mipmapBlur
            />
          ) : (
            <></>
          )}
          {vignette > 0 ? (
            <Vignette eskil={false} offset={0.22} darkness={vignette} />
          ) : (
            <></>
          )}
        </EffectComposer>
      )}
    </ThreeCanvas>
  );
};
