/**
 * @reusable — sem dependências de tema ou projeto.
 * Card técnico que exibe um banco de dados com sua classificação CAP,
 * o que ele garante e o que sacrifica num cenário distribuído.
 *
 * Usa as definições de `DatabaseDef` de `src/lib/data/databases`.
 */
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { DatabaseDef } from '../data/databases';

const FONT =
  'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif';
const MONO =
  '"SF Mono", "Fira Code", "Cascadia Code", "Courier New", monospace';
const BG = '#1b1f2a';
const TEXT_PRIMARY = '#f5f7fa';
const TEXT_SECONDARY = '#aab2c0';
const CP_COLOR = '#38bdf8';
const AP_COLOR = '#fbbf24';
const SUCCESS = '#34d399';
const DANGER = '#f87171';

interface Props {
  db: DatabaseDef;
  /** Delay de entrada em frames. Default: 0. */
  delay?: number;
  /** Largura do card em px. Default: 460. */
  width?: number;
  /**
   * Layout horizontal: ícone + nome + badge à esquerda, garante/sacrifica à direita.
   * Ideal para ocupar a largura total de uma cena. Default: false.
   */
  horizontal?: boolean;
}

/**
 * Card animado com spring entrance para apresentar um banco de dados
 * e sua posição no Teorema CAP.
 *
 * @example
 * import { databases } from '../../lib/data/databases';
 * <DatabaseCapCard db={databases[0]} delay={8} width={460} />
 */
export const DatabaseCapCard: React.FC<Props> = ({
  db,
  delay = 0,
  width = 460,
  horizontal = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f = Math.max(0, frame - delay);
  const progress = spring({
    fps,
    frame: f,
    config: { damping: 20, stiffness: 90, mass: 1 },
    durationInFrames: 40,
  });

  const capColor = db.capClass === 'CP' ? CP_COLOR : AP_COLOR;

  if (horizontal) {
    return (
      <div
        style={{
          width,
          backgroundColor: BG,
          border: `1.5px solid ${db.color}33`,
          borderRadius: 20,
          padding: '18px 28px',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 24,
          opacity: progress,
          transform: `scale(${progress}) translateY(${(1 - progress) * 24}px)`,
          boxShadow: `0 8px 40px ${db.color}12`,
          position: 'relative',
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at 50% 0%, ${db.color}14 0%, transparent 65%)`,
            pointerEvents: 'none',
          }}
        />

        {/* Left: icon + name + badge */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            flexShrink: 0,
            position: 'relative',
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: `${db.color}22`,
              border: `1.5px solid ${db.color}44`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {db.Icon ? (
              <db.Icon size={30} color={db.color} />
            ) : (
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: db.color,
                  fontFamily: FONT,
                }}
              >
                {db.abbr}
              </span>
            )}
          </div>

          <span
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: TEXT_PRIMARY,
              fontFamily: FONT,
              letterSpacing: '-0.02em',
            }}
          >
            {db.label}
          </span>

          <div
            style={{
              padding: '3px 10px',
              borderRadius: 6,
              backgroundColor: `${capColor}18`,
              border: `1.5px solid ${capColor}55`,
              fontSize: 15,
              fontWeight: 800,
              color: capColor,
              letterSpacing: '0.05em',
              fontFamily: MONO,
            }}
          >
            {db.capClass}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: 1,
            alignSelf: 'stretch',
            backgroundColor: `${db.color}22`,
            position: 'relative',
            flexShrink: 0,
          }}
        />

        {/* Right: guarantee + sacrifice */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'row',
            gap: 24,
            position: 'relative',
          }}
        >
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: SUCCESS,
                fontFamily: FONT,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              ✓ garante
            </span>
            <span
              style={{
                fontSize: 17,
                fontWeight: 500,
                color: TEXT_PRIMARY,
                fontFamily: FONT,
                lineHeight: 1.4,
              }}
            >
              {db.guarantee}
            </span>
          </div>

          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: DANGER,
                fontFamily: FONT,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              ✗ sacrifica
            </span>
            <span
              style={{
                fontSize: 17,
                fontWeight: 500,
                color: TEXT_SECONDARY,
                fontFamily: FONT,
                lineHeight: 1.4,
              }}
            >
              {db.sacrifice}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width,
        backgroundColor: BG,
        border: `1.5px solid ${db.color}33`,
        borderRadius: 20,
        padding: '24px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        opacity: progress,
        transform: `scale(${progress}) translateY(${(1 - progress) * 24}px)`,
        boxShadow: `0 8px 40px ${db.color}12`,
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      {/* Radial glow no topo */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${db.color}14 0%, transparent 65%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Header: ícone + nome + badge CP/AP */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          position: 'relative',
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 12,
            backgroundColor: `${db.color}22`,
            border: `1.5px solid ${db.color}44`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {db.Icon ? (
            <db.Icon size={34} color={db.color} />
          ) : (
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                color: db.color,
                fontFamily: FONT,
              }}
            >
              {db.abbr}
            </span>
          )}
        </div>

        <span
          style={{
            flex: 1,
            fontSize: 28,
            fontWeight: 700,
            color: TEXT_PRIMARY,
            fontFamily: FONT,
            letterSpacing: '-0.02em',
          }}
        >
          {db.label}
        </span>

        <div
          style={{
            padding: '4px 12px',
            borderRadius: 6,
            backgroundColor: `${capColor}18`,
            border: `1.5px solid ${capColor}55`,
            fontSize: 17,
            fontWeight: 800,
            color: capColor,
            letterSpacing: '0.05em',
            fontFamily: MONO,
          }}
        >
          {db.capClass}
        </div>
      </div>

      {/* Divisor */}
      <div
        style={{
          width: '100%',
          height: 1,
          backgroundColor: `${db.color}22`,
          position: 'relative',
        }}
      />

      {/* Garante */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          position: 'relative',
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: SUCCESS,
            fontFamily: FONT,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          ✓ garante
        </span>
        <span
          style={{
            fontSize: 21,
            fontWeight: 500,
            color: TEXT_PRIMARY,
            fontFamily: FONT,
            lineHeight: 1.4,
          }}
        >
          {db.guarantee}
        </span>
      </div>

      {/* Sacrifica */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          position: 'relative',
        }}
      >
        <span
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: DANGER,
            fontFamily: FONT,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          ✗ sacrifica
        </span>
        <span
          style={{
            fontSize: 21,
            fontWeight: 500,
            color: TEXT_SECONDARY,
            fontFamily: FONT,
            lineHeight: 1.4,
          }}
        >
          {db.sacrifice}
        </span>
      </div>
    </div>
  );
};
