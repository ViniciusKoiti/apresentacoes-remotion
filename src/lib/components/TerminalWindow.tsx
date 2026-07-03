/**
 * @reusable — janela de terminal com digitação caractere a caractere.
 *
 * O dispositivo central da identidade "terminal neon" do canal: chrome de
 * janela (traffic lights + título), prompt, comandos que DIGITAM (slice da
 * string por frame — não opacity por letra) e blocos de output que chegam
 * prontos. Cursor de bloco piscando na linha ativa. Determinístico por frame.
 *
 * O timing é AUTO-SEQUENCIAL por padrão: cada linha começa quando a anterior
 * termina (+ `lineGap`); uma linha pode fixar `typeAt` pra sincronizar com um
 * beat/SFX específico.
 *
 *   <TerminalWindow
 *     title="~/projeto"
 *     lines={[
 *       { text: 'claude "resuma este repo"' },
 *       { text: 'Reading 42 files…', out: true },
 *       { text: 'Done in 3.2s · 12k tokens', out: true, color: '#34d399' },
 *     ]}
 *   />
 */
import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { MONO, palette } from '../theme/palette';
import { neonBox, neonIntensity } from '../fx/neon';

export interface TerminalLine {
  /** Conteúdo da linha. */
  text: string;
  /** Linha de OUTPUT: aparece em bloco (fade), sem prompt nem digitação. */
  out?: boolean;
  /** Frame (relativo à cena) em que a linha começa. Default: auto-sequencial. */
  typeAt?: number;
  /** Cor do texto. Default: textPrimary (comando) / textSecondary (output). */
  color?: string;
  /** Caracteres por frame desta linha. Default: o `typeSpeed` da janela. */
  charsPerFrame?: number;
}

export interface TerminalWindowProps {
  lines: TerminalLine[];
  /** Título na barra da janela. Default: 'terminal'. */
  title?: string;
  /** Prompt dos comandos. Default: '$'. */
  prompt?: string;
  /** Cor do prompt. Default: verde do tema. */
  promptColor?: string;
  /** Frame (relativo à cena) em que o terminal começa. Default: 0. */
  delay?: number;
  /** Caracteres digitados por frame. Default: 1.4 (~42 cps a 30fps). */
  typeSpeed?: number;
  /** Frames de respiro entre uma linha e a próxima. Default: 8. */
  lineGap?: number;
  /** Largura da janela em px. Default: 880. */
  width?: number;
  /** Altura mínima do corpo em px (evita a janela "crescer" ao digitar). */
  minBodyHeight?: number;
  fontSize?: number;
  /** Glow neon na borda: boolean ou intensidade 0–1. Default: 0.35 (sutil). */
  neon?: boolean | number;
  /** Cursor de bloco piscando na linha ativa. Default: true. */
  cursor?: boolean;
  /** Cor de acento (borda/cursor). Default: ciano do tema. */
  accent?: string;
  bg?: string;
  style?: CSSProperties;
}

interface ResolvedLine extends TerminalLine {
  start: number;
  end: number;
}

/** Resolve o frame de início/fim de cada linha (auto-sequencial + typeAt). */
function resolveTimeline(
  lines: TerminalLine[],
  delay: number,
  typeSpeed: number,
  lineGap: number,
): ResolvedLine[] {
  let clock = delay;
  return lines.map((line) => {
    const start = line.typeAt !== undefined ? delay + line.typeAt : clock;
    const speed = line.charsPerFrame ?? typeSpeed;
    const duration = line.out ? 6 : Math.ceil(line.text.length / speed);
    const end = start + duration;
    clock = Math.max(clock, end + lineGap);
    return { ...line, start, end };
  });
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  lines,
  title = 'terminal',
  prompt = '$',
  promptColor = palette.green,
  delay = 0,
  typeSpeed = 1.4,
  lineGap = 8,
  width = 880,
  minBodyHeight,
  fontSize = 26,
  neon = 0.35,
  cursor = true,
  accent = palette.cyan,
  bg = '#0c0f14',
  style,
}) => {
  const frame = useCurrentFrame();
  const timeline = resolveTimeline(lines, delay, typeSpeed, lineGap);
  const glow = neonIntensity(neon);
  const lineHeight = Math.round(fontSize * 1.55);

  const windowIn = interpolate(frame, [delay, delay + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Linha ativa = a última que já começou (cursor mora nela).
  const activeIndex = timeline.reduce(
    (acc, l, i) => (frame >= l.start ? i : acc),
    -1,
  );
  const allDone =
    timeline.length > 0 && frame >= timeline[timeline.length - 1].end;
  const blink = frame % 16 < 9;

  return (
    <div
      style={{
        width,
        borderRadius: 14,
        overflow: 'hidden',
        backgroundColor: bg,
        border: `1.5px solid ${accent}44`,
        ...(glow > 0 ? neonBox(accent, glow) : {}),
        opacity: windowIn,
        transform: `translateY(${(1 - windowIn) * 18}px)`,
        ...style,
      }}
    >
      {/* Barra de título */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '12px 16px',
          backgroundColor: 'rgba(255,255,255,0.04)',
          borderBottom: `1px solid ${accent}22`,
        }}
      >
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
          <span
            key={c}
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              backgroundColor: c,
              opacity: 0.85,
            }}
          />
        ))}
        <span
          style={{
            flex: 1,
            textAlign: 'center',
            fontFamily: MONO,
            fontSize: Math.round(fontSize * 0.62),
            color: palette.textSecondary,
            // compensa a largura dos traffic lights pra centralizar de verdade
            marginRight: 3 * 13 + 2 * 8,
          }}
        >
          {title}
        </span>
      </div>

      {/* Corpo */}
      <div
        style={{
          padding: '20px 24px 24px',
          fontFamily: MONO,
          fontSize,
          lineHeight: `${lineHeight}px`,
          minHeight: minBodyHeight ?? lineHeight * lines.length + 44,
        }}
      >
        {timeline.map((line, i) => {
          if (frame < line.start) return null;
          const speed = line.charsPerFrame ?? typeSpeed;
          const visible = line.out
            ? line.text
            : line.text.slice(0, Math.floor((frame - line.start) * speed) + 1);
          const outFade = line.out
            ? interpolate(frame, [line.start, line.end], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 1;
          const isActive = i === activeIndex && !allDone;
          const showCursor =
            cursor && isActive && (!line.out ? true : frame < line.end);
          return (
            <div key={i} style={{ opacity: outFade, whiteSpace: 'pre-wrap' }}>
              {!line.out && (
                <span style={{ color: promptColor, fontWeight: 700 }}>
                  {prompt}{' '}
                </span>
              )}
              <span
                style={{
                  color:
                    line.color ??
                    (line.out ? palette.textSecondary : palette.textPrimary),
                }}
              >
                {visible}
              </span>
              {showCursor && blink && (
                <span
                  style={{
                    display: 'inline-block',
                    width: fontSize * 0.55,
                    height: fontSize * 1.05,
                    verticalAlign: 'text-bottom',
                    backgroundColor: accent,
                    marginLeft: 2,
                  }}
                />
              )}
            </div>
          );
        })}

        {/* Prompt final com cursor piscando (terminal "vivo" após rodar tudo) */}
        {allDone && (
          <div>
            <span style={{ color: promptColor, fontWeight: 700 }}>
              {prompt}{' '}
            </span>
            {cursor && blink && (
              <span
                style={{
                  display: 'inline-block',
                  width: fontSize * 0.55,
                  height: fontSize * 1.05,
                  verticalAlign: 'text-bottom',
                  backgroundColor: accent,
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
