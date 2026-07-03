import { useCurrentFrame, interpolate, Easing } from 'remotion';
import { theme } from '../theme';

/**
 * Visualiza a busca binária: uma barra (a lista ordenada) com o alvo fixo em
 * `targetP`. A cada passo a "janela" de busca pula para a metade que contém o
 * alvo e ENCOLHE pela metade — convergindo (zoom) até o alvo. Mostra a forma do
 * O(log n): poucos cortes engolem um espaço gigante. Sem escala numérica no
 * desenho (a contagem vem nos HUDs da cena — anti-engano).
 */
interface Props {
  /** Posição do alvo na lista, 0..1. Default: 0.62. */
  targetP?: number;
  /** Frame em que o 1º corte acontece. Default: 24. */
  startDelay?: number;
  /** Frames entre cortes. Default: 26. */
  stepGap?: number;
  /** Quantos cortes mostrar. Default: 6. */
  steps?: number;
  /** Largura da barra em px. Default: 860. */
  width?: number;
}

/** Janela [lo, hi] após `k` cortes, sempre seguindo a metade com o alvo. */
const windowAfter = (k: number, targetP: number): [number, number] => {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < k; i++) {
    const mid = (lo + hi) / 2;
    if (targetP >= mid) lo = mid;
    else hi = mid;
  }
  return [lo, hi];
};

export const HalvingBar: React.FC<Props> = ({
  targetP = 0.62,
  startDelay = 24,
  stepGap = 26,
  steps = 6,
  width = 860,
}) => {
  const frame = useCurrentFrame();
  const H = 64;

  const stepF = (frame - startDelay) / stepGap;
  const k = Math.max(0, Math.min(steps, Math.floor(stepF) + 1));
  // Progresso suave do corte atual (0→1) para a janela animar, não pular.
  const prog = interpolate(stepF - (k - 1), [0, 0.55], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const [prevLo, prevHi] = windowAfter(Math.max(0, k - 1), targetP);
  const [curLo, curHi] = windowAfter(k, targetP);
  const lo = prevLo + (curLo - prevLo) * prog;
  const hi = prevHi + (curHi - prevHi) * prog;

  const mid = (lo + hi) / 2;

  const px = (p: number) => p * width;
  // A janela NÃO "acha" aqui — só encolhe (a busca chega ao alvo no payoff,
  // em ~30 cortes; estes 6 são ilustrativos). Sem verde de sucesso na Cena 2.
  const winColor = theme.colors.cut;

  return (
    <svg
      width={width}
      height={H + 70}
      viewBox={`0 0 ${width} ${H + 70}`}
      style={{ overflow: 'visible' }}
    >
      {/* trilho completo (lista inteira, esmaecida) */}
      <rect
        x={0}
        y={0}
        width={width}
        height={H}
        rx={14}
        fill="#161a24"
        stroke={`${theme.colors.space}44`}
        strokeWidth={2}
      />

      {/* janela de busca ativa */}
      <rect
        x={px(lo)}
        y={-4}
        width={Math.max(2, px(hi - lo))}
        height={H + 8}
        rx={14}
        fill={`${winColor}22`}
        stroke={winColor}
        strokeWidth={3}
        style={{ filter: `drop-shadow(0 0 10px ${winColor}aa)` }}
      />

      {/* marca do meio (o ponto que a busca compara) */}
      <line
        x1={px(mid)}
        y1={-12}
        x2={px(mid)}
        y2={H + 12}
        stroke={theme.colors.cut}
        strokeWidth={3}
        strokeDasharray="6 5"
        opacity={0.8}
      />

      {/* alvo fixo (âmbar) — sempre dentro da janela que encolhe */}
      <g
        transform={`translate(${px(targetP)}, ${H / 2})`}
        style={{ filter: `drop-shadow(0 0 8px ${theme.colors.target})` }}
      >
        <circle
          r={11}
          fill={theme.colors.target}
          stroke="#0b0d12"
          strokeWidth={2}
        />
      </g>

      {/* rótulo do alvo abaixo (≥40px → glow permitido) */}
      <text
        x={px(targetP)}
        y={H + 48}
        textAnchor="middle"
        fontFamily='"SF Mono","Fira Code",monospace'
        fontSize={44}
        fontWeight={700}
        fill={theme.colors.target}
        style={{ filter: `drop-shadow(0 0 8px ${theme.colors.target}88)` }}
      >
        ?
      </text>
    </svg>
  );
};
