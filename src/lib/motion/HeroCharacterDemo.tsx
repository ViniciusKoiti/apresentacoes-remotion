/**
 * Demo/preview — o PERSONAGEM (root 2D) + o HERÓI (o array) dentro da linguagem
 * de movimento 2.5D. Embrião da cena de mecânica do Cap 2 (ordenação por
 * seleção): root VARRE o array (procurando), a varredura passa célula a célula,
 * acha o menor (110) e acende verde (achou). Câmera/parallax + 2.5D + light
 * sweep. Texto em inglês. Renderizar como MP4 pra sentir o movimento.
 */
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Tilt2p5D } from './Tilt2p5D';
import { LightSweep } from './LightSweep';
import { ParallaxScene } from './ParallaxScene';
import { ParallaxLayer } from './ParallaxLayer';
import { MemoryStrip, type MemoryCellState } from '../components/MemoryStrip';
import { Unit, type UnitState } from '../components/Unit';
import { SceneBackground } from '../fx/SceneBackground';
import { CaptionText } from '../components/CaptionText';
import { HUES } from '../theme/palette';

const PLAYS = [320, 540, 110, 700, 230];
const MIN_INDEX = 2; // 110 é o menor

export const HeroCharacterDemo: React.FC = () => {
  const frame = useCurrentFrame();

  // Arco do personagem: pensa → varre → acha.
  const state: UnitState =
    frame < 44 ? 'pensando' : frame < 118 ? 'procurando' : 'achou';
  const found = frame >= 118;

  // Varredura da seleção: um destaque âmbar corre célula a célula.
  const scanIdx = Math.min(4, Math.max(0, Math.floor((frame - 44) / 14)));

  const cells = PLAYS.map((v, i) => {
    let cellState: MemoryCellState = 'idle';
    if (found && i === MIN_INDEX) cellState = 'sorted';
    else if (state === 'procurando' && i === scanIdx) cellState = 'highlight';
    return { value: v, state: cellState };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0c10' }}>
      <ParallaxScene zoom={0.14} driftX={22} driftY={14}>
        {/* Fundo em parallax + DoF */}
        <ParallaxLayer depth={0.3} blur={7} opacity={0.7}>
          <SceneBackground variant="grid" accents={[HUES.cyan, HUES.green]} />
        </ParallaxLayer>

        {/* Personagem + herói, câmera cheia */}
        <ParallaxLayer depth={1}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 90,
            }}
          >
            <Unit size={230} state={state} delay={6} />

            <div style={{ position: 'relative' }}>
              <Tilt2p5D delay={30} fromDeg={24}>
                <MemoryStrip
                  mode="array"
                  delay={34}
                  stagger={6}
                  showAddresses
                  cells={cells}
                />
              </Tilt2p5D>
              <LightSweep delay={60} duration={44} color={HUES.cyan} />
            </div>
          </AbsoluteFill>
        </ParallaxLayer>
      </ParallaxScene>

      {/* Overlay 2D nítido — o que root "explica" */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '150px 80px 210px',
          pointerEvents: 'none',
        }}
      >
        <CaptionText
          text="root scans the array"
          size="title"
          delayIn={12}
          neon
        />
        {found && (
          <CaptionText
            text="smallest: 110"
            size="headline"
            delayIn={120}
            color={HUES.green}
            neon
          />
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
