/**
 * @reusable — herói 3D cinematográfico do canal: um slab/cartão arredondado
 * com material PBR, rotação idle suave, spring de entrada e (opcional) um VALOR
 * na face (o "dado" protagonista — ex.: um número de célula de memória).
 *
 * É o átomo que substitui o "cartão vazio" da referência pelo NOSSO herói: dado.
 * Determinístico por frame (sem Math.random/Date). Use SEMPRE dentro de
 * <CinematicStage> (que fornece canvas, luz de ambiente, sombra e finish).
 *
 *   <CinematicCard material="darkChrome" face="320" delay={6} />
 *   <CinematicCard material="glass" backdrop face="0x1F" faceColor="#38bdf8" />
 *
 * Materiais: copper · gold · darkChrome (espelho preto + rim neon) · glass
 * (refrata o backdrop neon — ligue `backdrop`).
 */
import { useMemo } from 'react';
import * as THREE from 'three';
import { interpolate, Easing, useCurrentFrame } from 'remotion';
import { RoundedBox, MeshTransmissionMaterial } from '@react-three/drei';
import { useSpringIn } from '../hooks/useSpringIn';
import { MONO } from '../theme/palette';

export type CardMaterial = 'copper' | 'gold' | 'darkChrome' | 'glass';
export type SpinAxis = 'x' | 'y' | 'z';

export interface CinematicCardProps {
  /** Material PBR do herói. Default: 'darkChrome'. */
  material?: CardMaterial;
  /** Dimensões [largura, altura, espessura] em unidades de cena. Default: [2.3, 3.4, 0.16]. */
  size?: [number, number, number];
  /** Raio do canto arredondado. Default: 0.13. */
  radius?: number;
  /** Amplitude da rotação idle (rad). 0 = parado. Default: 0.4. */
  spin?: number;
  /** Eixo da rotação idle. Default: 'y'. */
  spinAxis?: SpinAxis;
  /** Período da rotação idle em frames (maior = mais lenta). Default: 55 (≈ um vai-e-vem a cada ~11,5s). */
  spinPeriod?: number;
  /** Inclinação fixa em X (rad) — o "queixo" do herói. Default: 0.1. */
  tilt?: number;
  /** Frame de entrada (spring de escala). Default: 0. */
  delay?: number;
  /**
   * Frame (relativo à cena) em que o herói SAI — encolhe com ease-in e some.
   * `undefined` = nunca sai (comportamento original).
   */
  exitAt?: number;
  /** Duração da saída em frames. Default: 14. */
  exitFrames?: number;
  /** Posição do herói na cena. Default: [0, 0, 0]. */
  position?: [number, number, number];
  /** Valor exibido na face (o "dado"). Ex.: 320, '0x1F', 'A'. */
  face?: string | number;
  /** Cor do valor na face. Default: branco (#f5f7fa). */
  faceColor?: string;
  /** Barras neon atrás (o vidro refrata). Default: liga sozinho p/ material 'glass'. */
  backdrop?: boolean;
  /** Cores das barras do backdrop. Default: ciano/roxo/âmbar do canal. */
  backdropColors?: string[];
}

/** Textura de canvas com o valor centralizado (offline-safe — usa fonte do sistema). */
function useFaceTexture(
  value: string | number | undefined,
  color: string,
  aspect: number,
): THREE.CanvasTexture | null {
  return useMemo(() => {
    if (value === undefined) return null;
    const w = 640;
    const h = Math.round(w * aspect);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(w * 0.3)}px ${MONO}`;
    ctx.shadowColor = color;
    ctx.shadowBlur = w * 0.028;
    ctx.fillText(String(value), w / 2, h / 2);
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [value, color, aspect]);
}

const CardMaterialDef: React.FC<{ kind: CardMaterial }> = ({ kind }) => {
  switch (kind) {
    case 'copper':
      return (
        <meshStandardMaterial
          color="#b46a33"
          metalness={1}
          roughness={0.22}
          envMapIntensity={1.6}
        />
      );
    case 'gold':
      return (
        <meshStandardMaterial
          color="#e6b94d"
          metalness={1}
          roughness={0.12}
          envMapIntensity={1.7}
        />
      );
    case 'glass':
      return (
        <MeshTransmissionMaterial
          transmission={1}
          thickness={0.45}
          roughness={0.05}
          ior={1.45}
          chromaticAberration={0.06}
          anisotropy={0.2}
          distortion={0.2}
          distortionScale={0.4}
          temporalDistortion={0}
          backside
          samples={6}
          resolution={512}
          color="#eaf6ff"
        />
      );
    case 'darkChrome':
    default:
      return (
        <meshStandardMaterial
          color="#20242e"
          metalness={1}
          roughness={0.07}
          envMapIntensity={1.7}
        />
      );
  }
};

/** Barras neon emissivas atrás do herói (o material glass refrata/distorce). */
const NeonBackdrop: React.FC<{ colors?: string[] }> = ({
  colors = ['#38bdf8', '#a78bfa', '#fbbf24'],
}) => {
  const span = (colors.length - 1) * 1.4;
  return (
    <group position={[0, 0, -2.2]}>
      {colors.map((c, i) => (
        <mesh key={i} position={[i * 1.4 - span / 2, 0, 0]}>
          <planeGeometry args={[0.5, 7]} />
          <meshBasicMaterial color={c} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

export const CinematicCard: React.FC<CinematicCardProps> = ({
  material = 'darkChrome',
  size = [2.3, 3.4, 0.16],
  radius = 0.13,
  spin = 0.4,
  spinAxis = 'y',
  spinPeriod = 55,
  tilt = 0.1,
  delay = 0,
  exitAt,
  exitFrames = 14,
  position = [0, 0, 0],
  face,
  faceColor = '#f5f7fa',
  backdrop,
  backdropColors,
}) => {
  const frame = useCurrentFrame();
  const enter = useSpringIn(delay);
  const [w, h, d] = size;
  const idle = Math.sin((frame - delay) / spinPeriod) * spin;
  const rotation: [number, number, number] =
    spinAxis === 'x'
      ? [tilt + idle, 0, 0]
      : spinAxis === 'z'
        ? [tilt, 0, idle]
        : [tilt, idle, 0];

  const exit =
    exitAt !== undefined
      ? interpolate(frame, [exitAt, exitAt + exitFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.in(Easing.cubic),
        })
      : 1;
  const scale = (0.6 + 0.4 * enter) * exit;
  const showBackdrop = backdrop ?? material === 'glass';
  const faceTex = useFaceTexture(face, faceColor, h / w);

  if (scale <= 0) return null;

  return (
    <group position={position}>
      {showBackdrop && <NeonBackdrop colors={backdropColors} />}
      <group rotation={rotation} scale={scale}>
        <RoundedBox args={[w, h, d]} radius={radius} smoothness={6}>
          <CardMaterialDef kind={material} />
        </RoundedBox>
        {faceTex && (
          <mesh position={[0, 0, d / 2 + 0.012]}>
            <planeGeometry args={[w * 0.9, h * 0.9]} />
            <meshBasicMaterial map={faceTex} transparent toneMapped={false} />
          </mesh>
        )}
      </group>
    </group>
  );
};
