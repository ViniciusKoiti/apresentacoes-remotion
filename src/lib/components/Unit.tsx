/**
 * @reusable — `root` (nº de série UNIT-0): robô-guia terminal, ator-herói
 * recorrente da série "Entendendo Algoritmos". Cabeça + visor cuja "cara" muda
 * por ESTADO + antena que pulsa. É uma FORMA (não texto) → glow em box-shadow
 * permitido (a regra de glow ≥40px vale só pra texto). Zero emoji: usa
 * `react-icons` no visor (emoji colorido vira "tofu" no Chrome headless).
 *
 *   <Unit size={120} state="pensando" delay={6} />
 *   <Unit state="achou" />     // verde, ✓ no visor, glow reforçado
 *   <Unit state="erro" />      // vermelho, ✗, leve shake amortecido
 *
 * Estados (cores = tokens do canal, `HUES`):
 *   pensando(ciano) · procurando(âmbar, varredura) · achou(verde) · erro(vermelho)
 * A troca de estado entre cenas é feita por <Sequence> (um <Unit> por beat),
 * no mesmo padrão do resto do kit.
 *
 * `speaking` (formato longo/narrado): sobrepõe uma "boca" de equalizador (5
 * barrinhas) por cima de qualquer `state`. Ligar durante os frames em que a
 * narração toca; desligar nos silêncios. Sem `mouthLevels`, as barras animam
 * num padrão sintético (demo/showcase sem áudio). Com `mouthLevels` (0..1 por
 * barra, tipicamente vindo de `visualizeAudio` do `@remotion/media-utils`
 * lendo o áudio real da composição), o equalizador reage à amplitude de
 * verdade — ver `src/presentations/unit-water-ai/Composition.tsx`.
 *
 *   <Unit state="pensando" speaking={true} />                    // sintético
 *   <Unit state="pensando" speaking={true} mouthLevels={[.2,.8,.5,.9,.3]} />
 */
import { useCurrentFrame } from 'remotion';
import { FiCheck, FiX } from 'react-icons/fi';
import { useSpringIn } from '../hooks/useSpringIn';
import { HUES } from '../theme/palette';

export type UnitState = 'pensando' | 'procurando' | 'achou' | 'erro';

const STATE_COLOR: Record<UnitState, string> = {
  pensando: HUES.cyan,
  procurando: HUES.amber,
  achou: HUES.green,
  erro: HUES.red,
};

interface Props {
  /** Altura da cabeça em px (o resto escala junto). Default: 120. */
  size?: number;
  /** Expressão/cor do robô. Default: 'pensando'. */
  state?: UnitState;
  /** Frame de entrada (spring). Default: 0. */
  delay?: number;
  /** Antena pulsando + micro-respiração idle ("vivo"). Default: true. */
  pulse?: boolean;
  /** Sobrescreve a cor do estado (ex.: tema custom). */
  color?: string;
  /** Boca animando (formato narrado) — ligar durante os frames com áudio. Default: false. */
  speaking?: boolean;
  /** Amplitude real por barra do equalizador (0..1). Sem isso, padrão sintético. */
  mouthLevels?: number[];
}

export const Unit: React.FC<Props> = ({
  size = 120,
  state = 'pensando',
  delay = 0,
  pulse = true,
  color,
  speaking = false,
  mouthLevels,
}) => {
  const frame = useCurrentFrame();
  const enter = useSpringIn(delay);
  const t = frame - delay;
  const c = color ?? STATE_COLOR[state];

  // "achou" acende mais forte; "erro" treme amortecendo nos primeiros frames.
  const glowI = state === 'achou' ? 1.7 : 1;
  const shakeX =
    state === 'erro' ? Math.sin(t / 1.4) * Math.max(0, 5 - t * 0.12) : 0;

  // Vida: antena pulsa, corpo respira de leve.
  const antennaGlow = pulse ? 0.55 + 0.45 * Math.abs(Math.sin(t / 12)) : 1;
  const breathe = pulse ? Math.sin(t / 16) * 0.02 : 0;
  const scale = enter * (1 + breathe);

  // Olhos: piscam devagar no idle; "procurando" mantém acesos + linha varre.
  const blink =
    state === 'pensando' ? 0.45 + 0.55 * Math.abs(Math.sin(t / 16)) : 0.95;
  const scan = (Math.sin(t / 8) + 1) / 2; // 0..1 — posição da varredura

  // Boca: equalizador de barras. Com `mouthLevels` usa amplitude real (0..1
  // por barra); sem isso, cada barra oscila num seno com fase/período
  // próprios (padrão sintético pro showcase/demo sem áudio).
  const BAR_COUNT = 5;
  const barLevels: number[] | null = speaking
    ? (mouthLevels ??
      Array.from({ length: BAR_COUNT }, (_, i) =>
        Math.abs(Math.sin(t / (1.7 + i * 0.35) + i * 1.3)),
      ))
    : null;

  const headH = size * 0.82;
  const eyeW = size * 0.11;
  const eyeH = size * 0.17;
  const eye: React.CSSProperties = {
    width: eyeW,
    height: eyeH,
    borderRadius: eyeW,
    background: c,
    boxShadow: `0 0 ${size * 0.06}px ${c}`,
    opacity: blink,
  };

  return (
    <div
      style={{
        opacity: enter,
        transform: `translateX(${shakeX}px) scale(${scale})`,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* antena */}
      <div
        style={{ width: 2.5, height: size * 0.2, background: c, opacity: 0.6 }}
      />
      <div
        style={{
          width: size * 0.1,
          height: size * 0.1,
          borderRadius: '50%',
          background: c,
          boxShadow: `0 0 ${size * 0.13}px ${c}`,
          opacity: antennaGlow,
          marginBottom: -size * 0.03,
        }}
      />

      {/* cabeça */}
      <div
        style={{
          width: size,
          height: headH,
          borderRadius: size * 0.2,
          background: 'linear-gradient(160deg, #161a24, #0b0d12)',
          border: `2.5px solid ${c}`,
          boxShadow: `0 0 ${10 * glowI}px ${c}, 0 0 ${30 * glowI}px ${c}66, inset 0 0 14px ${c}22`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* visor */}
        <div
          style={{
            position: 'relative',
            width: size * 0.66,
            height: size * 0.4,
            borderRadius: size * 0.08,
            background: '#05070b',
            border: `1.5px solid ${c}55`,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: size * 0.05,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: size * 0.13,
            }}
          >
            {state === 'achou' && (
              <FiCheck
                style={{
                  color: c,
                  fontSize: size * 0.34,
                  filter: `drop-shadow(0 0 ${size * 0.08}px ${c})`,
                }}
              />
            )}
            {state === 'erro' && (
              <FiX
                style={{
                  color: c,
                  fontSize: size * 0.34,
                  filter: `drop-shadow(0 0 ${size * 0.06}px ${c})`,
                }}
              />
            )}
            {(state === 'pensando' || state === 'procurando') && (
              <>
                <div style={eye} />
                <div style={eye} />
              </>
            )}
          </div>
          {state === 'procurando' && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 3,
                left: `${scan * 100}%`,
                background: c,
                boxShadow: `0 0 ${size * 0.08}px ${c}`,
                opacity: 0.8,
              }}
            />
          )}
          {barLevels && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: size * 0.015,
                height: size * 0.14,
              }}
            >
              {barLevels.map((level, i) => (
                <div
                  key={i}
                  style={{
                    width: size * 0.03,
                    height: Math.max(
                      2,
                      size * (0.02 + 0.12 * Math.min(1, level)),
                    ),
                    borderRadius: size * 0.015,
                    background: c,
                    boxShadow: `0 0 ${size * 0.04}px ${c}`,
                    opacity: 0.85,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
