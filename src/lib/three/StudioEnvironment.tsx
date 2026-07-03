/**
 * @reusable — ambiente de iluminação (IBL) do kit cinematográfico 3D.
 *
 * Softboxes virtuais (`<Lightformer>`) renderizados num cubemap offline (sem
 * HDRI externo → funciona no render headless) que viram REFLEXO nos materiais
 * metálicos/vidro. Três presets, alinhados à identidade do canal:
 *
 *   neon    → reflexos ciano/roxo/âmbar (look terminal do canal) — default
 *   studio  → branco neutro, brilhante (comercial de produto, "premium")
 *   warm    → quente/estádio, mais dramático (mood opcional)
 *
 * Use dentro de um <ThreeCanvas> (via <CinematicStage>), não solto.
 */
import { Environment, Lightformer } from '@react-three/drei';

export type EnvPreset = 'neon' | 'studio' | 'warm';

export const StudioEnvironment: React.FC<{ preset?: EnvPreset }> = ({
  preset = 'neon',
}) => {
  if (preset === 'studio') {
    return (
      <Environment resolution={256}>
        <Lightformer
          intensity={3.6}
          position={[0, 3, 4]}
          scale={[9, 5, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={2.2}
          position={[-5, 0, 2]}
          scale={[3, 7, 1]}
          color="#ffffff"
        />
        <Lightformer
          intensity={2.2}
          position={[5, 0, 2]}
          scale={[3, 7, 1]}
          color="#eef0ff"
        />
        <Lightformer
          intensity={1.4}
          position={[0, -4, 3]}
          scale={[7, 2, 1]}
          color="#ffffff"
        />
      </Environment>
    );
  }
  if (preset === 'warm') {
    return (
      <Environment resolution={256}>
        <Lightformer
          intensity={3.6}
          position={[0, 3, 4]}
          scale={[8, 3, 1]}
          color="#ffd9a0"
        />
        <Lightformer
          intensity={2.4}
          position={[-5, 2, 2]}
          scale={[2, 4, 1]}
          color="#fff2dc"
        />
        <Lightformer
          intensity={1.4}
          position={[5, -2, 2]}
          scale={[3, 3, 1]}
          color="#7aa0ff"
        />
      </Environment>
    );
  }
  // neon (canal)
  return (
    <Environment resolution={256}>
      <Lightformer
        intensity={2.6}
        position={[0, 2.5, 4]}
        scale={[7, 4, 1]}
        color="#fff6e8"
      />
      <Lightformer
        intensity={2.2}
        position={[-5, 1, 2]}
        scale={[3, 5, 1]}
        color="#38bdf8"
      />
      <Lightformer
        intensity={1.8}
        position={[5, -1, 2]}
        scale={[3, 5, 1]}
        color="#a78bfa"
      />
      <Lightformer
        intensity={1.4}
        position={[0, -3, 3]}
        scale={[6, 2, 1]}
        color="#fbbf24"
      />
    </Environment>
  );
};

/** Cor de fundo recomendada por preset (combina com a vinheta da cena). */
export const ENV_BG: Record<EnvPreset, string> = {
  neon: '#0a0c10',
  studio: '#15171c',
  warm: '#120e0a',
};
