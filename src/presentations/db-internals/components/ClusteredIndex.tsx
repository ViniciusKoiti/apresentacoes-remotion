import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn } from '../../../lib';

interface Props {
  delay?: number;
}

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';
const BG = '#1e2535';
const PG_COLOR = '#336791';
const MYSQL_COLOR = '#4479A1';

export const ClusteredIndex: React.FC<Props> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();

  // Heap side — rows appear in stagger
  const heapP0 = useSpringIn(delay);
  const heapP1 = useSpringIn(delay + 6);
  const heapP2 = useSpringIn(delay + 12);
  const heapLabel = interpolate(frame, [delay, delay + 12], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const heapSubLabel = interpolate(frame, [delay + 8, delay + 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Clustered side — delayed
  const clustP0 = useSpringIn(delay + 16);
  const clustP1 = useSpringIn(delay + 22);
  const clustP2 = useSpringIn(delay + 28);
  const clustLabel = interpolate(frame, [delay + 16, delay + 28], [0, 1], {
    extrapolateRight: 'clamp',
  });
  const clustSubLabel = interpolate(frame, [delay + 28, delay + 40], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const rowStyle = (progress: number, color: string, bordered = false) => ({
    opacity: progress,
    transform: `scale(${progress})`,
    padding: '6px 10px',
    borderRadius: 8,
    backgroundColor: BG,
    border: bordered ? `2px solid ${color}` : `1.5px solid ${color}66`,
    fontSize: 15,
    fontWeight: 600 as const,
    color,
    fontFamily: MONO,
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: 28,
        alignItems: 'flex-start',
      }}
    >
      {/* Heap (PostgreSQL) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: PG_COLOR,
            fontFamily: FONT,
            opacity: heapLabel,
          }}
        >
          Heap (PostgreSQL)
        </span>

        <div style={{ display: 'flex', flexDirection: 'row', gap: 6 }}>
          <div style={rowStyle(heapP0, PG_COLOR)}>id=3</div>
          <div style={rowStyle(heapP1, PG_COLOR)}>id=1</div>
          <div style={rowStyle(heapP2, PG_COLOR)}>id=7</div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            opacity: heapSubLabel,
          }}
        >
          <div
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              backgroundColor: BG,
              border: `1.5px solid rgba(255,255,255,0.2)`,
              fontSize: 13,
              color: '#aab2c0',
              fontFamily: MONO,
            }}
          >
            Index
          </div>
          <span style={{ fontSize: 16, color: '#aab2c0' }}>↓</span>
          <span
            style={{
              fontSize: 12,
              color: '#aab2c0',
              fontFamily: FONT,
              textAlign: 'center',
            }}
          >
            index → ponteiro → dado
          </span>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          width: 1,
          height: 150,
          backgroundColor: 'rgba(255,255,255,0.1)',
          alignSelf: 'center',
        }}
      />

      {/* Clustered (MySQL) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: MYSQL_COLOR,
            fontFamily: FONT,
            opacity: clustLabel,
          }}
        >
          Clustered (MySQL)
        </span>

        <div style={{ display: 'flex', flexDirection: 'row', gap: 6 }}>
          <div style={rowStyle(clustP0, MYSQL_COLOR, true)}>id=1</div>
          <div style={rowStyle(clustP1, MYSQL_COLOR, true)}>id=3</div>
          <div style={rowStyle(clustP2, MYSQL_COLOR, true)}>id=7</div>
        </div>

        <span
          style={{
            fontSize: 12,
            color: '#aab2c0',
            fontFamily: FONT,
            opacity: clustSubLabel,
            textAlign: 'center',
          }}
        >
          PK = dado (juntos)
        </span>
      </div>
    </div>
  );
};
