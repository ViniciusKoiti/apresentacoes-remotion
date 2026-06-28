/**
 * @reusable — ator-herói recorrente da "série Copa" (ticket-sales,
 * dynamic-pricing, …). Um token luminoso âmbar que atravessa as cenas como
 * protagonista visual único (regra 2) e acende verde quando "trava"/vence.
 *
 * Promovido de `presentations/ticket-sales/components/HeroToken.tsx` para o kit
 * compartilhado: agora é theme-agnostic (cores via prop, defaults âmbar/verde =
 * `HUES.amber`/`HUES.green`, idênticos ao tema do ticket-sales). É uma FORMA
 * (não texto), então o glow em box-shadow é permitido (a regra de glow ≥40px
 * vale só para texto).
 *
 *   <HeroToken size={64} delay={8} />                 // herói âmbar
 *   <HeroToken state="lock" lockAt={56} />            // acende verde no frame 56
 *   <HeroToken glyph="💲" heroColor="#fbbf24" />       // glifo/cor custom
 */
import { interpolate, useCurrentFrame } from 'remotion';
import { PiTicketFill } from 'react-icons/pi';
import { useSpringIn } from '../hooks/useSpringIn';
import { HUES } from '../theme/palette';

interface Props {
  /** Diâmetro do token em px. Default: 56. */
  size?: number;
  /** Estado de cor: âmbar (padrão) ou verde (travado/vencedor). */
  state?: 'hero' | 'lock';
  /** Frame em que troca de âmbar p/ verde (state animado). Requer state='lock'. */
  lockAt?: number;
  /** Frame de entrada (spring). Default: 0. */
  delay?: number;
  /** Pulso idle senoidal (token "vivo"). Default: true. */
  pulse?: boolean;
  /**
   * Glifo central. Use um ícone `react-icons` (SVG — renderiza sempre, ao
   * contrário de emoji colorido, que vira "tofu" no Chrome headless deste
   * ambiente). Default: `<PiTicketFill>`. O ícone herda `currentColor` (escuro,
   * pra contrastar com o âmbar/verde) e dimensiona por `1em` = `size*0.5`.
   */
  glyph?: React.ReactNode;
  /** Cor do estado herói. Default: âmbar (`HUES.amber`). */
  heroColor?: string;
  /** Cor do estado travado/vencedor. Default: verde (`HUES.green`). */
  lockColor?: string;
}

export const HeroToken: React.FC<Props> = ({
  size = 56,
  state = 'hero',
  lockAt,
  delay = 0,
  pulse = true,
  glyph = <PiTicketFill />,
  heroColor = HUES.amber,
  lockColor = HUES.green,
}) => {
  const frame = useCurrentFrame();
  const enter = useSpringIn(delay);

  // Troca âmbar → verde quando "trava" (vence/crava o ponto ótimo).
  let color: string = heroColor;
  if (state === 'lock') {
    if (lockAt === undefined) {
      color = lockColor;
    } else {
      const f = interpolate(frame, [lockAt, lockAt + 8], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      color = f > 0.5 ? lockColor : heroColor;
    }
  }

  const idle = pulse ? Math.sin((frame - delay) / 14) * 0.06 : 0;
  const scale = enter * (1 + idle);

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${color}, ${color}cc)`,
        border: `2px solid ${color}`,
        boxShadow: `0 0 ${size * 0.5}px ${color}aa, 0 0 ${size}px ${color}55`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.5,
        opacity: enter,
        transform: `scale(${scale})`,
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#0b0d12',
          fontSize: size * 0.5,
        }}
      >
        {glyph}
      </span>
    </div>
  );
};
