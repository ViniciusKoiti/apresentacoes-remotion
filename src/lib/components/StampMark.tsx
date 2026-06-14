/**
 * @reusable — depende só do hook useSpringIn da lib.
 * Os defaults seguem o tema dark deste projeto; sobrescreva por props.
 */
import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn } from '../hooks/useSpringIn';
import { palette } from '../theme/palette';

interface Props {
  /** Conteúdo carimbado (ex.: o <CodeBadge> de uma query que falha). */
  children: React.ReactNode;
  /** Símbolo do carimbo. Default: "✗". */
  mark?: string;
  /** Frame em que o carimbo bate. Default: 10. */
  at?: number;
  /** Cor do carimbo. Default: vermelho (#f87171). */
  color?: string;
  /** Tamanho do carimbo em px. Default: 130. */
  size?: number;
  /** Rotação do carimbo em graus. Default: -12. */
  rotate?: number;
  /** Tremor horizontal no conteúdo no impacto. Default: true. */
  shake?: boolean;
  /** Glow do carimbo (text-shadow). Default: derivado de `color`. */
  glow?: string;
}

/**
 * Carimbo com snap-spring sobre um conteúdo: bate no frame `at` com pop,
 * rotação e glow, sacudindo o que está embaixo. Átomo de hook invertido —
 * "isso falha" (✗) ou "achou" (✓) no primeiro meio segundo (diretriz 1).
 *
 * @example — query que falha no hook
 * <StampMark at={10}>
 *   <CodeBadge value='LIKE "%tênis%"' color={theme.colors.slow} fontSize={30} />
 * </StampMark>
 *
 * @example — acerto, em verde
 * <StampMark mark="✓" color={theme.colors.fast} rotate={8}>
 *   <CodeBadge value='"sapato esportivo"' color={theme.colors.fast} />
 * </StampMark>
 */
export const StampMark: React.FC<Props> = ({
  children,
  mark = '✗',
  at = 10,
  color = palette.red,
  size = 130,
  rotate = -12,
  shake = true,
  glow,
}) => {
  const frame = useCurrentFrame();
  const pop = useSpringIn(at, { damping: 12, stiffness: 220 });

  // Jitter horizontal decaindo no impacto — trava a atenção no badge.
  const sinceStamp = frame - at;
  const shakeX =
    shake && sinceStamp > 0 && sinceStamp < 12
      ? Math.sin(sinceStamp * 2.4) * (12 - sinceStamp) * 0.9
      : 0;

  const markOpacity = interpolate(frame, [at, at + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ position: 'relative', transform: `translateX(${shakeX}px)` }}>
      {children}
      <span
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          fontSize: size,
          fontWeight: 900,
          color,
          opacity: markOpacity,
          transform: `translate(-50%, -54%) rotate(${rotate}deg) scale(${pop})`,
          textShadow: glow ?? `0 0 40px ${color}73`,
          pointerEvents: 'none',
        }}
      >
        {mark}
      </span>
    </div>
  );
};
