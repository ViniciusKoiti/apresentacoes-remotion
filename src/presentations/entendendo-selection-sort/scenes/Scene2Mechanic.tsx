/**
 * Cena 2 — Mecânica (120–359, 8s). O CORAÇÃO: `root` (procurando) varre o array
 * célula a célula, um HUD conta as comparações subindo, e o menor (110) acende
 * verde (root → achou). Caption ensina "scan all → take the smallest … then do
 * it again". Movimento: push-in por cena, entrada 2.5D, light sweep.
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import {
  CameraRig,
  Tilt2p5D,
  LightSweep,
  MemoryStrip,
  Unit,
  CaptionText,
  Hud,
  useCountUp,
  type MemoryCellState,
  type UnitState,
} from '../../../lib';
import { theme, PLAYS, MIN_INDEX } from '../theme';
import { STRINGS } from '../strings';

export const Scene2Mechanic: React.FC = () => {
  const frame = useCurrentFrame();

  const state: UnitState =
    frame < 20 ? 'pensando' : frame < 150 ? 'procurando' : 'achou';
  const found = frame >= 150;
  const scanIdx = Math.min(4, Math.max(0, Math.floor((frame - 30) / 24)));
  const comparisons = useCountUp(30, 120, 0, 10);

  const cellState = (i: number): MemoryCellState => {
    if (found && i === MIN_INDEX) return 'sorted';
    if (state === 'procurando' && i === scanIdx) return 'highlight';
    return 'idle';
  };

  return (
    <AbsoluteFill>
      <CameraRig zoom={0.12} rampFrames={200} driftX={18} driftY={12}>
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 64,
          }}
        >
          <Unit size={200} state={state} delay={4} />

          <div style={{ position: 'relative' }}>
            <Tilt2p5D delay={10} fromDeg={20}>
              <MemoryStrip
                mode="array"
                size={116}
                delay={14}
                stagger={5}
                showAddresses
                cells={PLAYS.map((v, i) => ({ value: v, state: cellState(i) }))}
              />
            </Tilt2p5D>
            <LightSweep delay={30} duration={46} color={theme.colors.array} />
          </div>

          {/* HUD — comparações subindo */}
          <Hud
            value={comparisons}
            label={STRINGS.mechanic.comparisons}
            labelAfter
            mono
            size={40}
            labelSize={40}
            color={theme.colors.scan}
            labelColor={theme.colors.scan}
          />
        </AbsoluteFill>
      </CameraRig>

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '140px 80px 210px',
          pointerEvents: 'none',
        }}
      >
        <CaptionText
          text={STRINGS.mechanic.step}
          size="title"
          delayIn={12}
          neon
        />
        {frame >= 158 && (
          <CaptionText
            text={STRINGS.mechanic.repeat}
            size="title"
            delayIn={158}
            neon
            color={theme.colors.accent}
          />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
