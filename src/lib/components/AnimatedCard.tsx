/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Para adaptar a outro tema, passe `bg`, `accentColor` e `radius` como props.
 * O default `bg` segue o tom dark deste projeto; sobrescreva conforme necessário.
 */
import { useCurrentFrame } from 'remotion';
import { useSpringIn } from '../hooks/useSpringIn';
import { neonBox, floatIdle, neonIntensity } from '../fx/neon';

interface Props {
  /** Delay de entrada em frames. Default: 0. */
  delay?: number;
  /** Cor de destaque usada na borda, sombra e radial glow. Opcional. */
  accentColor?: string;
  /**
   * Acabamento neon: troca borda/sombra suaves pelo glow em camadas na cor
   * `accentColor`. `true` = intensidade 1; número = custom. Default off.
   */
  neon?: boolean | number;
  /** Flutuação idle contínua (card "vivo"). Default: false. */
  float?: boolean;
  /** Semente da fase de flutuação (cards fora de sincronia). Default: 0. */
  floatSeed?: number;
  /** Cor de fundo do card. Default: #1b1f2a (dark). */
  bg?: string;
  /** Border-radius em px. Default: 20. */
  radius?: number;
  /** Largura do card. Default: '100%'. */
  width?: number | string;
  /** Altura mínima do card. */
  minHeight?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * Card com animação de spring entrance (escala + fade + slide).
 *
 * Substitui o padrão repetitivo de `spring()` + `scale` + `opacity`
 * que aparece em todo componente de card em vídeos Remotion.
 *
 * Com `accentColor`, adiciona automaticamente:
 * - Borda colorida semitransparente
 * - Sombra colorida suave
 * - Radial gradient no topo (glow effect)
 *
 * @example — card neutro
 * <AnimatedCard delay={10} width={400} minHeight={300}>
 *   <p>Conteúdo</p>
 * </AnimatedCard>
 *
 * @example — card com destaque azul
 * <AnimatedCard delay={20} accentColor="#38bdf8" bg="#0f172a">
 *   <p>Feature de consistência</p>
 * </AnimatedCard>
 */
export const AnimatedCard: React.FC<Props> = ({
  delay = 0,
  accentColor,
  neon = false,
  float = false,
  floatSeed = 0,
  bg = '#1b1f2a',
  radius = 20,
  width = '100%',
  minHeight,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = useSpringIn(delay);
  const glow = neonIntensity(neon);
  const drift = float ? floatIdle(frame, floatSeed) : 0;

  // Acabamento neon (se ligado e houver cor de acento) sobrepõe borda/sombra.
  const neonStyle =
    glow > 0 && accentColor ? neonBox(accentColor, glow * progress) : {};

  return (
    <div
      style={{
        width,
        minHeight,
        backgroundColor: bg,
        border: `1.5px solid ${accentColor ? `${accentColor}44` : 'rgba(255,255,255,0.08)'}`,
        borderRadius: radius,
        padding: '40px 32px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 20,
        opacity: progress,
        transform: `scale(${progress}) translateY(${(1 - progress) * 24 + drift}px)`,
        boxShadow: accentColor
          ? `0 8px 40px ${accentColor}18`
          : '0 4px 24px rgba(0,0,0,0.3)',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        ...neonStyle,
        ...style,
      }}
    >
      {accentColor && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at 50% 0%, ${accentColor}18 0%, transparent 65%)`,
            pointerEvents: 'none',
          }}
        />
      )}
      <div style={{ position: 'relative', width: '100%' }}>{children}</div>
    </div>
  );
};
