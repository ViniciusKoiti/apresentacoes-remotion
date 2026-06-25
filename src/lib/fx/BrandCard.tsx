/**
 * @reusable — card de marca/tecnologia: o logo como protagonista.
 *
 * O destino visual é "logotipos oficiais flutuando em cards neon". Este card
 * recebe o logo como nó React (use `react-icons/si` p/ marcas — SiNetflix,
 * SiAmazon… — ou `react-icons/di` p/ tecnologias) e aplica entrada em spring,
 * borda neon na cor da marca, glow e flutuação idle.
 *
 *   import { SiNetflix } from 'react-icons/si';
 *   <BrandCard
 *     logo={<SiNetflix />}
 *     name="Netflix"
 *     color="#E50914"
 *     delay={10}
 *   />
 *
 * Para foco dirigido, embrulhe em <Focusable id="…">.
 */
import { useCurrentFrame } from 'remotion';
import { useSpringIn } from '../hooks/useSpringIn';
import { neonBox, floatIdle, neonStroke } from './neon';
import { FONT } from '../theme/palette';

export interface BrandCardProps {
  /** Logo como nó React (ex.: `<SiNetflix />`). */
  logo: React.ReactNode;
  /** Nome exibido abaixo do logo. Opcional. */
  name?: string;
  /** Cor da marca — borda neon, glow e tint do logo. Default: ciano. */
  color?: string;
  /** Tamanho do logo (px). Default: 88. */
  logoSize?: number;
  /** Delay de entrada (frames). Default: 0. */
  delay?: number;
  /** Intensidade do glow neon. Default: 1. */
  intensity?: number;
  /** Flutuação idle contínua. Default: true. */
  float?: boolean;
  /** Semente da fase de flutuação (cada card flutua fora de sincronia). */
  floatSeed?: number;
  /** Cor de fundo do card. Default: #161a24. */
  bg?: string;
  width?: number | string;
  minHeight?: number;
  style?: React.CSSProperties;
}

export const BrandCard: React.FC<BrandCardProps> = ({
  logo,
  name,
  color = '#38bdf8',
  logoSize = 88,
  delay = 0,
  intensity = 1,
  float = true,
  floatSeed = 0,
  bg = '#161a24',
  width = 260,
  minHeight,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = useSpringIn(delay);
  const drift = float ? floatIdle(frame, floatSeed) : 0;

  return (
    <div
      style={{
        width,
        minHeight,
        backgroundColor: bg,
        borderRadius: 22,
        padding: '34px 28px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 18,
        boxSizing: 'border-box',
        opacity: progress,
        transform: `scale(${progress}) translateY(${(1 - progress) * 24 + drift}px)`,
        ...neonBox(color, intensity * progress),
        ...style,
      }}
    >
      <div
        style={{
          fontSize: logoSize,
          lineHeight: 1,
          color,
          display: 'flex',
          filter: neonStroke(color, intensity * 0.7),
        }}
      >
        {logo}
      </div>
      {name && (
        <span
          style={{
            fontFamily: FONT,
            fontSize: 26,
            fontWeight: 700,
            color: '#f5f7fa',
            letterSpacing: '-0.01em',
          }}
        >
          {name}
        </span>
      )}
    </div>
  );
};
