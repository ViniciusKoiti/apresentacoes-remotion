import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn } from '../../../lib';
import { FiZap } from 'react-icons/fi';

interface Props {
  delay?: number;
  /** Aumenta os blocos para uso em cena solo. Default: false. */
  large?: boolean;
}

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const BG = '#1e2535';

export const LSMPipeline: React.FC<Props> = ({ delay = 0, large = false }) => {
  const blockW = large ? 290 : 210;
  const labelSize = large ? 24 : 19;
  const subSize = large ? 17 : 13;
  const arrowSize = large ? 24 : 18;
  const arrowLabelSize = large ? 16 : 13;
  const gap = large ? 10 : 6;

  const frame = useCurrentFrame();

  const p0 = useSpringIn(delay);
  const p1 = useSpringIn(delay + 14);
  const p2 = useSpringIn(delay + 28);
  const p3 = useSpringIn(delay + 42);

  const arrowOp = (d: number) =>
    interpolate(frame, [d, d + 10], [0, 1], { extrapolateRight: 'clamp' });

  const writeOpacity = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const readOpacity = interpolate(frame, [delay + 56, delay + 70], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const pipe = (
    label: string,
    color: string,
    progress: number,
    sublabel?: string,
  ) => (
    <div
      style={{
        opacity: progress,
        transform: `scale(${progress}) translateY(${(1 - progress) * 12}px)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      <div
        style={{
          width: blockW,
          padding: large ? '12px 20px' : '10px 16px',
          borderRadius: 10,
          backgroundColor: BG,
          border: `1.5px solid ${color}66`,
          boxShadow: `0 0 14px ${color}18`,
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

  const arrow = (d: number, label?: string) => (
    <div
      style={{
        opacity: arrowOp(d),
        marginLeft: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      <span style={{ fontSize: arrowSize, color: '#aab2c0' }}>↓</span>
      {label && (
        <span
          style={{
            fontSize: arrowLabelSize,
            color: '#aab2c0',
            fontFamily: FONT,
          }}
        >
          {label}
        </span>
      )}
    </div>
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
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          opacity: writeOpacity,
          marginBottom: 4,
        }}
      >
        <FiZap size={large ? 20 : 16} color="#fbbf24" />
        <span
          style={{
            fontSize: large ? 18 : 15,
            fontWeight: 700,
            color: '#fbbf24',
            fontFamily: FONT,
          }}
        >
          write: O(1)
        </span>
      </div>

      {pipe('Memtable', '#fbbf24', p0, 'escrita vai aqui primeiro')}
      {arrow(delay + 8, 'flush')}
      {pipe('SSTable 1', '#818cf8', p1, 'imutável')}
      {arrow(delay + 22)}
      {pipe('SSTable 2', '#818cf8', p2, 'imutável')}
      {arrow(delay + 36, 'compaction')}
      {pipe('SSTable merged', '#a78bfa', p3, 'merge + dedup')}

      <span
        style={{
          fontSize: subSize,
          color: '#aab2c0',
          fontFamily: FONT,
          opacity: readOpacity,
          marginTop: 6,
          marginLeft: 4,
        }}
      >
        read: O(log n) — mais lento que B-Tree
      </span>
    </div>
  );
};
