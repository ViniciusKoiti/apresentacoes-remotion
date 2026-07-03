/**
 * @reusable — esteira horizontal de estágios com itens FLUINDO.
 *
 * O dispositivo central do estilo ByteByteGo: caixas nomeadas (estágios) e
 * pontos de luz correndo entre elas — movimento contínuo que segura o olho
 * entre beats. Versão linear/standalone do que o `<AnimatedGraph>` faz em
 * grafo; cabe melhor em 9:16 que layout radial.
 *
 *   <Pipeline stages={[
 *     { label: 'fila', color: HUES.cyan },
 *     { label: 'sorteio', color: HUES.purple },
 *     { label: 'lock', color: HUES.green },
 *   ]} />
 *
 * Um estágio pode `rejectRatio` (itens que caem fora ali — backpressure/erro).
 */
import type { CSSProperties } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { useSpringIn } from '../hooks/useSpringIn';
import { useStagger } from '../hooks/useStagger';
import { FONT, MONO, palette } from '../theme/palette';
import { neonBox } from '../fx/neon';

export interface PipelineStage {
  label: string;
  /** Cor da borda/acento do estágio. Default: ciano. */
  color?: string;
  /** Sub-rótulo mono pequeno (ex.: 'TTL 5min', 'p99 12ms'). */
  sublabel?: string;
}

export interface PipelineProps {
  stages: PipelineStage[];
  /** Frame de entrada (estágios entram staggered). Default: 0. */
  delay?: number;
  /** Largura total em px. Default: 920. */
  width?: number;
  /** Altura dos cards de estágio em px. Default: 108. */
  stageHeight?: number;
  /** Cor dos itens fluindo. Default: âmbar. */
  itemColor?: string;
  /** Quantos itens simultâneos na esteira. Default: 4. */
  itemCount?: number;
  /** Frames para um item atravessar a esteira inteira. Default: 100. */
  flowDuration?: number;
  /** Raio do item em px. Default: 7. */
  itemR?: number;
  /** Frame em que o fluxo começa. Default: depois dos estágios entrarem. */
  flowDelay?: number;
  fontSize?: number;
  style?: CSSProperties;
}

export const Pipeline: React.FC<PipelineProps> = ({
  stages,
  delay = 0,
  width = 920,
  stageHeight = 108,
  itemColor = palette.amber,
  itemCount = 4,
  flowDuration = 100,
  itemR = 7,
  flowDelay,
  fontSize = 26,
  style,
}) => {
  const frame = useCurrentFrame();
  const delays = useStagger(stages.length, 7, delay);
  const flowStart = flowDelay ?? delay + stages.length * 7 + 14;

  const flowIn = interpolate(frame, [flowStart, flowStart + 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'relative',
        width,
        height: stageHeight,
        ...style,
      }}
    >
      {/* Trilho + itens fluindo — ATRÁS dos cards (os itens "entram" neles) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 2,
          backgroundColor: palette.line,
          opacity: flowIn,
        }}
      />
      {flowIn > 0 &&
        Array.from({ length: itemCount }, (_, i) => {
          const t =
            ((((frame - flowStart) / flowDuration + i / itemCount) % 1) + 1) %
            1;
          const x = t * width;
          const edgeFade = Math.min(1, Math.sin(Math.PI * t) * 2.2);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x - itemR,
                top: `calc(50% - ${itemR}px)`,
                width: itemR * 2,
                height: itemR * 2,
                borderRadius: '50%',
                backgroundColor: itemColor,
                boxShadow: `0 0 ${itemR * 1.8}px ${itemColor}`,
                opacity: flowIn * edgeFade * 0.95,
              }}
            />
          );
        })}

      {/* Estágios por cima do trilho */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'space-between',
          height: '100%',
        }}
      >
        {stages.map((stage, i) => (
          <StageCard
            key={i}
            stage={stage}
            delay={delays[i]}
            minWidth={width / stages.length - 26}
            height={stageHeight}
            fontSize={fontSize}
          />
        ))}
      </div>
    </div>
  );
};

/** Card de estágio — componente próprio para o spring (rules-of-hooks). */
const StageCard: React.FC<{
  stage: PipelineStage;
  delay: number;
  minWidth: number;
  height: number;
  fontSize: number;
}> = ({ stage, delay, minWidth, height, fontSize }) => {
  const enter = useSpringIn(delay);
  const color = stage.color ?? palette.cyan;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        minWidth,
        height,
        padding: '0 18px',
        borderRadius: 14,
        backgroundColor: palette.card,
        border: `2px solid ${color}`,
        ...neonBox(color, 0.4),
        opacity: enter,
        transform: `scale(${0.85 + 0.15 * enter})`,
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontSize,
          fontWeight: 700,
          color: palette.textPrimary,
        }}
      >
        {stage.label}
      </span>
      {stage.sublabel && (
        <span
          style={{
            fontFamily: MONO,
            fontSize: Math.max(18, Math.round(fontSize * 0.68)),
            color,
          }}
        >
          {stage.sublabel}
        </span>
      )}
    </div>
  );
};
