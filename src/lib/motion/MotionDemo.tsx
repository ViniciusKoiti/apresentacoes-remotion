/**
 * Demo/preview do kit de movimento — não publicável. Mostra a "camada
 * cinematográfica" 2.5D aplicada ao <MemoryStrip>: fundo em parallax desfocado,
 * câmera com push-in (<CameraRig>), a fita entrando em 2.5D (<Tilt2p5D>) com
 * light sweep varrendo, e um título 2D nítido por cima. Renderizar como MP4
 * curto pra sentir o movimento (still não faz jus).
 */
import { AbsoluteFill } from 'remotion';
import { Tilt2p5D } from './Tilt2p5D';
import { LightSweep } from './LightSweep';
import { ParallaxScene } from './ParallaxScene';
import { ParallaxLayer } from './ParallaxLayer';
import { MemoryStrip } from '../components/MemoryStrip';
import { SceneBackground } from '../fx/SceneBackground';
import { CaptionText } from '../components/CaptionText';
import { HUES } from '../theme/palette';

const PLAYS = [320, 540, 110, 700, 230];

export const MotionDemo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0a0c10' }}>
      {/* Parallax declarativo: uma câmera, camadas por profundidade. */}
      <ParallaxScene zoom={0.16} driftX={26} driftY={16}>
        {/* Fundo: longe (depth baixo → quase parado) + DoF */}
        <ParallaxLayer depth={0.3} blur={7} opacity={0.7}>
          <SceneBackground variant="grid" accents={[HUES.cyan, HUES.purple]} />
        </ParallaxLayer>

        {/* Herói: perto (depth=1 → câmera cheia) */}
        <ParallaxLayer depth={1}>
          <AbsoluteFill
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ position: 'relative' }}>
              <Tilt2p5D delay={4} fromDeg={26}>
                <MemoryStrip
                  mode="array"
                  delay={8}
                  stagger={6}
                  showAddresses
                  cells={PLAYS.map((v, i) => ({
                    value: v,
                    state: i === 3 ? 'highlight' : 'idle',
                  }))}
                />
              </Tilt2p5D>
              <LightSweep delay={34} duration={44} color={HUES.cyan} />
            </div>
          </AbsoluteFill>
        </ParallaxLayer>
      </ParallaxScene>

      {/* Overlay 2D nítido (não entra na câmera) */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          alignItems: 'center',
          padding: '150px 80px 0',
          pointerEvents: 'none',
        }}
      >
        <CaptionText
          text="array"
          sub="movimento cinematográfico 2.5D"
          size="title"
          neon
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
