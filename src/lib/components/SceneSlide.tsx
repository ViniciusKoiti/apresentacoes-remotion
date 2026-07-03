/**
 * @reusable — sem dependências de tema ou projeto.
 * Funciona em qualquer composição Remotion.
 *
 * Transição entre cenas. O modo padrão é o push horizontal: o conteúdo entra
 * deslizando da direita e/ou sai pela esquerda nos últimos frames. Como as
 * <Sequence> não se sobrepõem, o push é fingido — saída de A + entrada de B
 * em cortes consecutivos leem como um movimento contínuo a 30fps. O whoosh do
 * AudioTrack casa com esse movimento (diretriz 7 do CLAUDE.md).
 *
 * Variações opt-in (defaults preservam o comportamento original):
 * - `axis="y"` — push vertical (entra de baixo, sai por cima); útil quando a
 *   narrativa "sobe de nível" (ex.: zoom-out conceitual entre cenas).
 * - `mode="dissolve"` — só fade, sem deslocamento (transição calma).
 * - `mode="zoom"` — entra levemente menor e assenta / sai crescendo (dolly
 *   fingido; pareia bem com cena seguinte em `zoom` também).
 */
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

/** Duração da entrada. Exportado p/ o SequenceBuilder. */
export const SLIDE_ENTER_FRAMES = 10;
/** Duração da saída. Exportado p/ o SequenceBuilder. */
export const SLIDE_EXIT_FRAMES = 8;

export type SlideAxis = 'x' | 'y';
export type SlideMode = 'push' | 'dissolve' | 'zoom';

interface Props {
  children: React.ReactNode;
  /** Anima a entrada nos primeiros frames da cena. */
  enter?: boolean;
  /** Frame (relativo à cena) em que a saída começa. */
  exitAt?: number;
  /** Distância do push em px. Default: 70. */
  distance?: number;
  /** Eixo do push: 'x' (direita→esquerda) ou 'y' (baixo→cima). Default: 'x'. */
  axis?: SlideAxis;
  /** Forma da transição: push (desliza), dissolve (só fade), zoom (escala). Default: 'push'. */
  mode?: SlideMode;
}

/**
 * @example — cena que entra deslizando e sai antes do corte
 * <SceneSlide enter exitAt={172}>
 *   <SceneLayout>…</SceneLayout>
 * </SceneSlide>
 *
 * @example — dissolve calmo (vídeo educativo sem whoosh)
 * <SceneSlide enter exitAt={172} mode="dissolve">…</SceneSlide>
 */
export const SceneSlide: React.FC<Props> = ({
  children,
  enter = false,
  exitAt,
  distance = 70,
  axis = 'x',
  mode = 'push',
}) => {
  const frame = useCurrentFrame();

  let shift = 0;
  let scale = 1;
  let opacity = 1;

  if (enter) {
    const p = interpolate(frame, [0, SLIDE_ENTER_FRAMES], [1, 0], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    if (mode === 'push') shift += distance * p;
    if (mode === 'zoom') scale *= 1 - 0.04 * p;
    opacity *= interpolate(frame, [0, SLIDE_ENTER_FRAMES], [0, 1], {
      extrapolateRight: 'clamp',
    });
  }

  if (exitAt !== undefined) {
    const p = interpolate(frame, [exitAt, exitAt + SLIDE_EXIT_FRAMES], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    });
    if (mode === 'push') shift += -distance * p;
    if (mode === 'zoom') scale *= 1 + 0.04 * p;
    opacity *= interpolate(
      frame,
      [exitAt, exitAt + SLIDE_EXIT_FRAMES],
      [1, 0],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      },
    );
  }

  const translate =
    axis === 'x' ? `translateX(${shift}px)` : `translateY(${shift}px)`;

  return (
    <AbsoluteFill
      style={{
        transform: scale !== 1 ? `${translate} scale(${scale})` : translate,
        opacity,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
