import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn } from '../../../lib';

interface Props {
  delay?: number;
  /** Aumenta os blocos para uso em cena solo. Default: false. */
  large?: boolean;
}

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const BG = '#1e2535';

export const WALFlow: React.FC<Props> = ({ delay = 0, large = false }) => {
  const blockW = large ? 320 : 200;
  const labelSize = large ? 26 : 20;
  const subSize = large ? 18 : 14;
  const arrowSize = large ? 28 : 22;
  const gap = large ? 12 : 8;

  const frame = useCurrentFrame();

  const p0 = useSpringIn(delay);
  const p1 = useSpringIn(delay + 10);
  const p2 = useSpringIn(delay + 24);
  const p3 = useSpringIn(delay + 40);
  const p4 = useSpringIn(delay + 54);

  const arrowOpacity = (d: number) =>
    interpolate(frame, [d, d + 10], [0, 1], { extrapolateRight: 'clamp' });

  const pulseOpacity = interpolate(frame % 40, [0, 20, 40], [0.65, 1, 0.65], {
    extrapolateRight: 'clamp',
  });

  const block = (
    label: string,
    color: string,
    progress: number,
    sublabel?: string,
    pulse = false,
  ) => (
    <div
      style={{
        opacity: progress * (pulse ? pulseOpacity : 1),
        transform: `scale(${progress}) translateY(${(1 - progress) * 16}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 4,
      }}
    >
      <div
        style={{
          width: blockW,
          padding: large ? '14px 22px' : '10px 18px',
          borderRadius: 10,
          backgroundColor: BG,
          border: `1.5px solid ${color}66`,
          boxShadow: `0 0 16px ${color}18`,
        }}
      >
        <span
          style={{
            fontSize: labelSize,
            fontWeight: 700,
            color,
            fontFamily: FONT,
          }}
        >
          {label}
        </span>
      </div>
      {sublabel && (
        <span
          style={{
            fontSize: subSize,
            color: '#aab2c0',
            fontFamily: FONT,
            marginLeft: 4,
          }}
        >
          {sublabel}
        </span>
      )}
    </div>
  );

  const arrow = (d: number) => (
    <span
      style={{
        fontSize: arrowSize,
        color: '#aab2c0',
        opacity: arrowOpacity(d),
        marginLeft: 14,
      }}
    >
      ↓
    </span>
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap,
      }}
    >
      {block('Write', '#f5f7fa', p0)}
      {arrow(delay + 8)}
      {block('WAL Log', '#34d399', p1, 'gravado antes do dado', true)}
      {arrow(delay + 18)}
      {block('Dado em disco', '#38bdf8', p2)}
      {arrow(delay + 32)}
      {block('Réplica', '#38bdf8', p3, 'sync — espera ack')}
      {arrow(delay + 48)}
      {block('Confirma ✓', '#34d399', p4)}
    </div>
  );
};
