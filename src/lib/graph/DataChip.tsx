/**
 * @reusable — badge de dados em SVG, centrado em (0,0).
 *
 * Posicione com `<g transform>`. Usado pelo `<GraphNode>` abaixo do círculo,
 * mas pode ser colocado em qualquer ponto de um diagrama custom.
 */
import { interpolate, useCurrentFrame } from 'remotion';
import type { GraphChipDef, GraphColors } from './types';
import { graphColors, GRAPH_FONT, GRAPH_MONO } from './theme';

export interface DataChipProps extends GraphChipDef {
  colors?: Partial<GraphColors>;
}

export const DataChip: React.FC<DataChipProps> = ({
  text,
  color,
  textColor,
  delay = 0,
  width,
  fontSize = 17,
  mono = false,
  colors,
}) => {
  const frame = useCurrentFrame();
  const c = { ...graphColors, ...colors };

  const opacity = interpolate(Math.max(0, frame - delay), [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const accent = color ?? c.success;
  const w = width ?? Math.round(text.length * fontSize * 0.62) + 28;
  const h = Math.round(fontSize * 2.1);

  return (
    <g opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={8}
        fill={c.nodeBg}
        stroke={accent}
        strokeWidth={1.5}
      />
      <text
        y={1}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontSize}
        fontWeight={700}
        fill={textColor ?? accent}
        fontFamily={mono ? GRAPH_MONO : GRAPH_FONT}
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {text}
      </text>
    </g>
  );
};
