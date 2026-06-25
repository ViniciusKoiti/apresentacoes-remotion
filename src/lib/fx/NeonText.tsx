/**
 * @reusable — texto de destaque grande, grosso e luminoso (look neon).
 *
 * Os "números/frases gigantes que acendem e mudam de cor na ênfase" do destino
 * visual. Entra com fade + leve scale, glow em camadas (neonText) e, opcional,
 * troca de cor num frame de ênfase (interpolateColors) com pulso de brilho.
 *
 *   <NeonText text="2.500.000.000" fontSize={120} color="#38bdf8"
 *             emphasisColor="#ff2e88" emphasisAt={30} />
 *
 * Para texto de cena comum (título/sub) continue usando <CaptionText> — agora
 * com a prop `neon`. Este é o primitivo do destaque protagonista.
 */
import { interpolate, interpolateColors, useCurrentFrame } from 'remotion';
import { neonText } from './neon';
import { FONT } from '../theme/palette';

export interface NeonTextProps {
  text: string;
  /** Tamanho da fonte (px). Default: 96. */
  fontSize?: number;
  /** Peso. Default: 800. */
  fontWeight?: number;
  /** Cor inicial (e final, se não houver ênfase). Default: ciano. */
  color?: string;
  /** Intensidade do glow base. Default: 1. */
  intensity?: number;
  /** Frame de entrada. Default: 0. */
  delay?: number;
  /** Frame em que a cor troca (ênfase). Requer `emphasisColor`. */
  emphasisAt?: number;
  /** Cor de destaque na ênfase (ex.: rosa-choque). */
  emphasisColor?: string;
  /** Família de fonte. Default: sans do projeto. */
  fontFamily?: string;
  align?: 'center' | 'left';
  style?: React.CSSProperties;
}

export const NeonText: React.FC<NeonTextProps> = ({
  text,
  fontSize = 96,
  fontWeight = 800,
  color = '#38bdf8',
  intensity = 1,
  delay = 0,
  emphasisAt,
  emphasisColor,
  fontFamily = FONT,
  align = 'center',
  style,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const opacity = interpolate(f, [0, 16], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const scale = interpolate(f, [0, 16], [0.86, 1], {
    extrapolateRight: 'clamp',
  });

  // Ênfase: troca de cor + pulso de brilho num beat (mais luz no instante).
  let activeColor = color;
  let glow = intensity;
  if (emphasisAt !== undefined && emphasisColor) {
    const e = interpolate(frame, [emphasisAt, emphasisAt + 10], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    activeColor = interpolateColors(e, [0, 1], [color, emphasisColor]);
    // pico de brilho no instante da troca, depois assenta um pouco acima
    const pulse = interpolate(
      frame,
      [emphasisAt, emphasisAt + 6, emphasisAt + 18],
      [intensity, intensity * 1.8, intensity * 1.25],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
    );
    glow = pulse;
  }

  return (
    <div style={{ textAlign: align, width: '100%', ...style }}>
      <span
        style={{
          display: 'inline-block',
          fontFamily,
          fontSize,
          fontWeight,
          letterSpacing: '-0.02em',
          opacity,
          transform: `scale(${scale})`,
          ...neonText(activeColor, glow),
        }}
      >
        {text}
      </span>
    </div>
  );
};
