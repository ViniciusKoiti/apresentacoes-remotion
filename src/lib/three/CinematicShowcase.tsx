/**
 * Demo/preview do kit cinematográfico 3D — não publicável. Prova:
 *  (1) o herói com VALOR na face (o "dado", ex.: 320),
 *  (2) o princípio de layering: herói 3D no <CinematicStage> + overlay 2D
 *      Remotion (NeonText/CaptionText) POR CIMA, com texto nítido.
 * Iterar o look e capturar stills aqui (como NeonShowcase/UnitShowcase).
 */
import { AbsoluteFill } from 'remotion';
import { CinematicStage } from './CinematicStage';
import { CinematicCard } from './CinematicCard';
import { CaptionText } from '../components/CaptionText';
import { NeonText } from '../fx/NeonText';
import { HUES } from '../theme/palette';

export const CinematicShowcase: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Camada 3D — herói (dado na face), dark chrome sob ambiente neon,
          com push-in de câmera (dolly) assentando no herói. */}
      <CinematicStage env="neon" dolly={1.6} dollyFrames={45}>
        <CinematicCard
          material="darkChrome"
          face="320"
          faceColor={HUES.cyan}
          delay={6}
        />
      </CinematicStage>

      {/* Camada 2D Remotion — overlay nítido por cima do herói 3D. */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '140px 80px 200px',
          pointerEvents: 'none',
        }}
      >
        <NeonText
          text="memória"
          fontSize={84}
          color={HUES.cyan}
          emphasisAt={3}
          emphasisColor={HUES.purple}
        />
        <CaptionText
          text="um dado, acabamento de produto"
          size="title"
          delayIn={18}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
