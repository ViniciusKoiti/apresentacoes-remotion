/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion sem modificação.
 *
 * Abstrai o boilerplate de `spring()` + `useCurrentFrame()` + `useVideoConfig()`
 * que se repete em todo componente com animação de entrada.
 */
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SpringConfig } from 'remotion';

const DEFAULT_CONFIG: SpringConfig = {
  damping: 20,
  stiffness: 100,
  mass: 0.9,
  overshootClamping: false,
};

/**
 * Spring entrance — retorna um número `0→1` com física de mola.
 * Use para escalar, deslocar ou revelar elementos com animação orgânica.
 *
 * @param delay             Frame (relativo à cena atual) em que a mola começa. Default: 0.
 * @param config            Parâmetros da mola. Omita para usar o preset suave padrão.
 * @param durationInFrames  Frames até a mola assentar. Default: 40.
 *
 * @example
 * const scale = useSpringIn(10);
 * <div style={{ transform: `scale(${scale})`, opacity: scale }}>
 *
 * @example — mola mais rígida e sem bounce
 * const p = useSpringIn(0, { damping: 40, stiffness: 200, overshootClamping: true });
 */
export function useSpringIn(
  delay = 0,
  config: Partial<SpringConfig> = {},
  durationInFrames = 40,
): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);

  return spring({
    fps,
    frame: f,
    config: { ...DEFAULT_CONFIG, ...config },
    durationInFrames,
  });
}
