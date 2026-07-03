/**
 * @reusable — o "glint" de propaganda: uma faixa de brilho diagonal que VARRE a
 * área uma vez (ou em loop), dando sensação de material/vidro. Overlay não-
 * interativo, em `mix-blend-mode: screen`. Determinístico por frame.
 *
 *   <div style={{ position:'relative' }}>
 *     <Hero />
 *     <LightSweep delay={30} duration={40} />
 *   </div>
 *
 * Cobre o pai posicionado (position:relative). Clipa no próprio retângulo.
 */
import { useCurrentFrame, interpolate } from 'remotion';

export interface LightSweepProps {
  /** Frame em que a varredura começa. Default: 0. */
  delay?: number;
  /** Duração da varredura em frames. Default: 45. */
  duration?: number;
  /** Ângulo da faixa em graus. Default: 18. */
  angle?: number;
  /** Cor do brilho. Default: branco. */
  color?: string;
  /** Largura da faixa como fração da área. Default: 0.35. */
  width?: number;
  /** Repete em loop (senão varre uma vez e some). Default: false. */
  loop?: boolean;
  /** Intervalo do loop em frames (só com loop). Default: 150. */
  loopEvery?: number;
}

export const LightSweep: React.FC<LightSweepProps> = ({
  delay = 0,
  duration = 45,
  angle = 18,
  color = '#ffffff',
  width = 0.35,
  loop = false,
  loopEvery = 150,
}) => {
  const frame = useCurrentFrame();
  const local = loop ? (frame - delay) % loopEvery : frame - delay;
  const t = interpolate(local, [0, duration], [-width - 0.2, 1.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const visible = local >= 0 && local <= duration;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-50%',
          bottom: '-50%',
          left: `${t * 100}%`,
          width: `${width * 100}%`,
          transform: `rotate(${angle}deg)`,
          background: `linear-gradient(90deg, transparent, ${color}00 10%, ${color}cc 50%, ${color}00 90%, transparent)`,
          filter: 'blur(6px)',
        }}
      />
    </div>
  );
};
