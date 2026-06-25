/**
 * @reusable — foco dirigido: esmaece tudo menos o alvo + contorno brilhante.
 *
 * O padrão "diagrama grande → escurece o resto, acende o bloco explicado" do
 * destino visual. Genérico: funciona por cima de cards, nós de grafo, blocos
 * de código — qualquer filho embrulhado em <Focusable>.
 *
 *   // estático (still / slide do carrossel)
 *   <FocusGroup active="cacheA">
 *     <Focusable id="cacheA"><AnimatedCard …/></Focusable>
 *     <Focusable id="db"><AnimatedCard …/></Focusable>
 *   </FocusGroup>
 *
 *   // temporizado (vídeo) — o foco caminha pela cena, com fade suave
 *   <FocusGroup schedule={[
 *     { id: 'cacheA', from: 30, to: 110 },
 *     { id: 'db',     from: 110, to: 200 },
 *   ]}>
 *     …
 *   </FocusGroup>
 *
 * Sem `active`/`schedule` (ou antes do primeiro intervalo), nada é esmaecido —
 * a cena aparece neutra.
 *
 * O fade dim↔foco é interpolado por frame (não CSS transition, que não anima
 * no render frame-a-frame do Remotion).
 */
import { createContext, useContext } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { neonBox } from './neon';

interface FocusWindow {
  id: string;
  /** Frame em que este id entra em foco. */
  from: number;
  /** Frame em que sai de foco (exclusivo). */
  to: number;
}

interface FocusContextValue {
  /** 0 = fora de foco · 1 = em foco · valores intermediários = fade. */
  focusAmount: (id: string) => number;
  /** true quando ninguém está em foco agora (cena neutra). */
  neutral: boolean;
  accent: string;
  /** Opacidade dos itens fora de foco (0..1). */
  dimOpacity: number;
  /** Blur (px) dos itens fora de foco. */
  dimBlur: number;
}

const FocusContext = createContext<FocusContextValue | null>(null);

export interface FocusGroupProps {
  /** Foco estático: um id ou vários. Ignorado se `schedule` for passado. */
  active?: string | string[];
  /** Foco temporizado: janelas `{ id, from, to }` em frames da cena. */
  schedule?: FocusWindow[];
  /** Cor do contorno/glow do item em foco. Default: ciano. */
  accent?: string;
  /** Opacidade dos itens fora de foco. Default: 0.25. */
  dimOpacity?: number;
  /** Blur (px) dos itens fora de foco. Default: 2. */
  dimBlur?: number;
  /** Frames de fade ao entrar/sair de foco (modo `schedule`). Default: 10. */
  ramp?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const FocusGroup: React.FC<FocusGroupProps> = ({
  active,
  schedule,
  accent = '#38bdf8',
  dimOpacity = 0.25,
  dimBlur = 2,
  ramp = 10,
  children,
  style,
}) => {
  const frame = useCurrentFrame();

  let focusAmount: (id: string) => number;
  let neutral: boolean;

  if (schedule && schedule.length) {
    const anyActive = schedule.some(
      (w) => frame >= w.from - ramp && frame < w.to,
    );
    neutral = !anyActive;
    focusAmount = (id) => {
      const wins = schedule.filter((w) => w.id === id);
      let amt = 0;
      for (const w of wins) {
        const a = interpolate(
          frame,
          [w.from - ramp, w.from, w.to - ramp, w.to],
          [0, 1, 1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
        );
        amt = Math.max(amt, a);
      }
      return amt;
    };
  } else {
    const ids =
      active === undefined ? [] : Array.isArray(active) ? active : [active];
    neutral = ids.length === 0;
    focusAmount = (id) => (ids.includes(id) ? 1 : 0);
  }

  return (
    <FocusContext.Provider
      value={{ focusAmount, neutral, accent, dimOpacity, dimBlur }}
    >
      <div style={style}>{children}</div>
    </FocusContext.Provider>
  );
};

export interface FocusableProps {
  /** Identificador casado com `active`/`schedule` do <FocusGroup>. */
  id: string;
  /** Border-radius do contorno de foco (px). Default: 20 — casa com cards. */
  radius?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * Envolve um bloco e reage ao foco do <FocusGroup> pai: em foco ganha glow
 * outline (neon), fora de foco esmaece (opacity + blur). Fora de um
 * <FocusGroup>, ou enquanto a cena está neutra, renderiza passthrough.
 */
export const Focusable: React.FC<FocusableProps> = ({
  id,
  radius = 20,
  children,
  style,
}) => {
  const ctx = useContext(FocusContext);

  if (!ctx || ctx.neutral) {
    return <div style={style}>{children}</div>;
  }

  const amt = ctx.focusAmount(id);
  const opacity = interpolate(amt, [0, 1], [ctx.dimOpacity, 1]);
  const blur = interpolate(amt, [0, 1], [ctx.dimBlur, 0]);
  const neon = neonBox(ctx.accent, amt);

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: radius,
        opacity,
        filter: blur > 0.05 ? `blur(${blur}px)` : 'none',
        ...neon,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
