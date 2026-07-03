/**
 * @reusable — entrada "2.5D": o truque-chave do movimento de propaganda. Um
 * elemento PLANO entra com leve rotação em perspectiva (parece ter volume) e
 * assenta reto, com spring + fade. Sem 3D de verdade — só CSS perspective.
 *
 *   <Tilt2p5D delay={6}><MemoryStrip … /></Tilt2p5D>
 *   <Tilt2p5D axis="x" fromDeg={18}>…</Tilt2p5D>
 */
import { useSpringIn } from '../hooks/useSpringIn';

export interface Tilt2p5DProps {
  /** Frame de entrada (spring). Default: 0. */
  delay?: number;
  /** Ângulo inicial da inclinação em graus (assenta em 0). Default: 22. */
  fromDeg?: number;
  /** Eixo da rotação em perspectiva. Default: 'y'. */
  axis?: 'x' | 'y';
  /** Distância de perspectiva em px (menor = mais dramático). Default: 1200. */
  perspective?: number;
  /** Afastamento inicial no eixo Z em px (entra "de longe"). Default: 140. */
  depth?: number;
  children: React.ReactNode;
}

export const Tilt2p5D: React.FC<Tilt2p5DProps> = ({
  delay = 0,
  fromDeg = 22,
  axis = 'y',
  perspective = 1200,
  depth = 140,
  children,
}) => {
  const enter = useSpringIn(delay);
  const rot = (1 - enter) * fromDeg;
  const z = (1 - enter) * -depth;
  const rotate = axis === 'y' ? `rotateY(${rot}deg)` : `rotateX(${-rot}deg)`;
  return (
    <div
      style={{
        display: 'inline-block',
        transform: `perspective(${perspective}px) ${rotate} translateZ(${z}px)`,
        transformStyle: 'preserve-3d',
        opacity: enter,
      }}
    >
      {children}
    </div>
  );
};
