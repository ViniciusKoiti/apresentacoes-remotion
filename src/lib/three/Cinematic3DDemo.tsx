/**
 * Demo/preview de COMPARAÇÃO do kit 3D (Fase 3) — não publicável. Quatro cenas
 * sequenciais, cada uma isolando um recurso novo da câmera/herói, com o rótulo
 * do que está sendo testado no overlay 2D. Use no Studio pra comparar looks e
 * decidir o que entra no próximo vídeo real:
 *
 *   1. dolly        — push-in original (baseline)
 *   2. órbita       — arco ao redor do target + lookAt (novo)
 *   3. DoF          — 2 heróis em profundidade + bokeh (novo)
 *   4. entrada/saída — ciclo de vida do herói com exitAt (novo)
 */
import { AbsoluteFill } from 'remotion';
import { CinematicStage } from './CinematicStage';
import { CinematicCard } from './CinematicCard';
import { SequenceBuilder } from '../components/SequenceBuilder';
import { CaptionText } from '../components/CaptionText';
import { CodeBadge } from '../components/CodeBadge';
import { HUES } from '../theme/palette';

const Label: React.FC<{ title: string; props: string; color?: string }> = ({
  title,
  props,
  color = HUES.cyan,
}) => (
  <AbsoluteFill
    style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '160px 80px 220px',
      pointerEvents: 'none',
    }}
  >
    <CaptionText text={title} size="title" delayIn={4} color={color} />
    <CodeBadge value={props} color={color} delay={10} fontSize={22} />
  </AbsoluteFill>
);

/** 1 — baseline: o push-in que já existia. */
const SceneDolly: React.FC = () => (
  <AbsoluteFill>
    <CinematicStage env="neon" dolly={1.6} dollyFrames={45}>
      <CinematicCard
        material="darkChrome"
        face="320"
        faceColor={HUES.cyan}
        delay={6}
      />
    </CinematicStage>
    <Label title="1 · dolly (baseline)" props="dolly={1.6} dollyFrames={45}" />
  </AbsoluteFill>
);

/** 2 — novo: órbita ao redor do herói, sempre olhando o target. */
const SceneOrbit: React.FC = () => (
  <AbsoluteFill>
    <CinematicStage
      env="studio"
      orbit={26}
      orbitFrames={110}
      cameraY={0.5}
      cameraZ={8.5}
      dolly={0.8}
    >
      <CinematicCard
        material="gold"
        face="8 KB"
        faceColor="#1a1408"
        spin={0.1}
        delay={4}
      />
    </CinematicStage>
    <Label
      title="2 · órbita + target"
      props="orbit={26} cameraY={0.5} cameraZ={8.5}"
      color={HUES.amber}
    />
  </AbsoluteFill>
);

/** 3 — novo: profundidade de campo com 2 heróis em planos diferentes. */
const SceneDof: React.FC = () => (
  <AbsoluteFill>
    <CinematicStage
      env="warm"
      dof={2}
      dofTarget={[-0.35, -0.3, 0.8]}
      cameraZ={9}
      dolly={1.0}
      keyLight={{ intensity: 1.2 }}
    >
      <CinematicCard
        material="copper"
        face="A"
        faceColor="#ffd9b0"
        delay={4}
        position={[-0.35, -0.3, 0.8]}
        spin={0.1}
      />
      <CinematicCard
        material="darkChrome"
        face="B"
        faceColor={HUES.purple}
        delay={10}
        position={[1.3, 0.9, -3.0]}
        spin={0.25}
      />
    </CinematicStage>
    <Label
      title="3 · DoF (2 planos)"
      props="dof={2} dofTarget=A · keyLight 1.2"
      color={HUES.red}
    />
  </AbsoluteFill>
);

/** 4 — novo: ciclo de vida — o herói entra, vive e SAI de cena. */
const SceneLifecycle: React.FC = () => (
  <AbsoluteFill>
    <CinematicStage env="neon" dolly={0.6}>
      <CinematicCard
        material="glass"
        face="TTL"
        faceColor={HUES.green}
        delay={6}
        exitAt={84}
        spinAxis="z"
        spin={0.12}
      />
    </CinematicStage>
    <Label
      title="4 · entrada → saída"
      props="delay={6} exitAt={84} spinAxis='z'"
      color={HUES.green}
    />
  </AbsoluteFill>
);

export const CINEMATIC_3D_DEMO_FRAMES = 480; // 4 cenas × 120

export const Cinematic3DDemo: React.FC = () => (
  <SequenceBuilder
    scenes={[
      { id: 'dolly', durationSec: 4, component: <SceneDolly /> },
      { id: 'orbita', durationSec: 4, component: <SceneOrbit /> },
      { id: 'dof', durationSec: 4, component: <SceneDof /> },
      { id: 'ciclo', durationSec: 4, component: <SceneLifecycle /> },
    ]}
  />
);
