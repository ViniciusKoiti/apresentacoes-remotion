// Kit de movimento — "camada cinematográfica" 2.5D (sensação de vídeo-propaganda
// sem 3D): câmera virtual (push-in/deriva/parallax), entrada 2.5D e light sweep.
// Opt-in; compõe com qualquer cena 2D. API em COMPONENTS.md.
export { CameraRig } from './CameraRig';
export type { CameraRigProps } from './CameraRig';
export { CameraShake } from './CameraShake';
export type { CameraShakeProps } from './CameraShake';
export { cameraDrift } from './drift';
export type { DriftOptions } from './drift';
export { Tilt2p5D } from './Tilt2p5D';
export type { Tilt2p5DProps } from './Tilt2p5D';
export { LightSweep } from './LightSweep';
export type { LightSweepProps } from './LightSweep';
export { ParallaxScene } from './ParallaxScene';
export type { ParallaxSceneProps, ParallaxConfig } from './ParallaxScene';
export { ParallaxLayer, PARALLAX_DEPTHS } from './ParallaxLayer';
export type { ParallaxLayerProps } from './ParallaxLayer';
