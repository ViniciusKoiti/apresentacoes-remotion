import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { MONO } from '../../../lib';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Caixa lateral rotulada (o "disco" que faz I/O no beat s2, o "índice" que
 * aponta pra página no beat s6). Ícone opcional + título + linha mono opcional.
 */
export const SideChip: React.FC<{
  icon?: React.ReactNode;
  title: string;
  mono?: string;
  accent?: string;
  delay?: number;
  width?: number;
}> = ({ icon, title, mono, accent = C.page, delay = 0, width = 190 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const x = interpolate(frame, [delay, delay + 14], [-24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        width,
        opacity,
        transform: `translateX(${x}px)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        padding: '20px 16px',
        borderRadius: 14,
        background: C.card,
        border: `2px solid ${accent}88`,
        boxShadow: `0 0 40px ${accent}1f`,
      }}
    >
      {icon && (
        <div style={{ fontSize: 44, color: accent, lineHeight: 1 }}>{icon}</div>
      )}
      <div style={{ fontSize: 20, fontWeight: 700, color: C.textPrimary }}>
        {title}
      </div>
      {mono && (
        <div
          style={{
            fontFamily: MONO,
            fontSize: 17,
            color: accent,
            whiteSpace: 'nowrap',
          }}
        >
          {mono}
        </div>
      )}
    </div>
  );
};

/** Seta horizontal que aparece com leve atraso — liga o chip lateral à página. */
export const FlowArrow: React.FC<{ delay?: number; color?: string }> = ({
  delay = 0,
  color = C.page,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        opacity,
        fontSize: 56,
        fontWeight: 800,
        color,
        margin: '0 6px',
        lineHeight: 1,
      }}
    >
      →
    </div>
  );
};
