/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion sem modificação.
 *
 * Produz os valores de opacity e translateY para um fade-in + slide-up
 * suave, prontos para aplicar via `style`.
 */
import { Easing, interpolate, useCurrentFrame } from 'remotion';

interface AnimateInResult {
  opacity: number;
  translateY: number;
  style: React.CSSProperties;
}

/**
 * Fade-in + slide-up animado.
 *
 * @param delay     Frame (relativo à cena atual) em que a animação começa. Default: 0.
 * @param duration  Quantos frames até completar. Default: 18 (≈ 0.6s a 30fps).
 * @param distance  Deslocamento inicial em px (positivo = sobe de baixo). Default: 24.
 * @param easing    Curva custom. Default: ease-out cúbico (NÃO troque sem motivo —
 *                  é o default seguro do guia de animação).
 *
 * @example
 * const { style } = useAnimateIn(10);
 * <p style={style}>Texto que aparece suavemente</p>
 *
 * @example
 * const { opacity, translateY } = useAnimateIn(0, 24, 40);
 * <div style={{ opacity, transform: `translateY(${translateY}px) scale(${opacity})` }}>
 */
export function useAnimateIn(
  delay = 0,
  duration = 18,
  distance = 24,
  easing: (t: number) => number = Easing.out(Easing.cubic),
): AnimateInResult {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const opacity = interpolate(f, [0, duration], [0, 1], {
    extrapolateRight: 'clamp',
    easing,
  });
  const translateY = interpolate(f, [0, duration], [distance, 0], {
    extrapolateRight: 'clamp',
    easing,
  });

  return {
    opacity,
    translateY,
    style: { opacity, transform: `translateY(${translateY}px)` },
  };
}
