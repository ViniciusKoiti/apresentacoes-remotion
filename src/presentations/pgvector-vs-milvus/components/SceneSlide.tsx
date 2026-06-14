/**
 * Push horizontal entre cenas: o conteúdo entra deslizando da direita
 * e/ou sai pela esquerda nos últimos frames. Como as <Sequence> não se
 * sobrepõem, o push é fingido — saída de A + entrada de B em cortes
 * consecutivos leem como um movimento contínuo a 30fps. O whoosh do
 * AudioTrack casa com esse movimento (diretriz 7).
 */
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';

const ENTER_FRAMES = 10;
const EXIT_FRAMES = 8;

export const SceneSlide: React.FC<{
  children: React.ReactNode;
  /** Desliza da direita nos primeiros frames da cena. */
  enter?: boolean;
  /** Frame (relativo à cena) em que a saída pela esquerda começa. */
  exitAt?: number;
}> = ({ children, enter = false, exitAt }) => {
  const frame = useCurrentFrame();

  let x = 0;
  let opacity = 1;

  if (enter) {
    x += interpolate(frame, [0, ENTER_FRAMES], [70, 0], {
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
    opacity *= interpolate(frame, [0, ENTER_FRAMES], [0, 1], {
      extrapolateRight: 'clamp',
    });
  }

  if (exitAt !== undefined) {
    x += interpolate(frame, [exitAt, exitAt + EXIT_FRAMES], [0, -70], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.cubic),
    });
    opacity *= interpolate(frame, [exitAt, exitAt + EXIT_FRAMES], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  }

  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px)`, opacity }}>
      {children}
    </AbsoluteFill>
  );
};
