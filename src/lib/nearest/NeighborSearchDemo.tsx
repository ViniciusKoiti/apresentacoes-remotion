/**
 * Demo/preview do kit nearest — não é uma apresentação publicável, só um
 * laboratório pra iterar no <NeighborSearch> no Studio e renderizar stills.
 * (Mesmo espírito das composições "Compare*" do kit de grafos.)
 */
import { AbsoluteFill } from 'remotion';
import {
  SceneLayout,
  CaptionText,
  NeighborSearch,
  SceneBackground,
  FilmGrain,
} from '../index';
import type { NeighborPoint } from '../index';

const QUERY = { x: 0.46, y: 0.5, label: '"tênis de corrida"' };

// Espaço semântico: um cluster perto da query (calçado esportivo) e
// outliers longe (categorias não relacionadas), espalhados por todo o campo.
const POINTS: NeighborPoint[] = [
  { x: 0.56, y: 0.41, label: '"sapato esportivo"' },
  { x: 0.36, y: 0.4 },
  { x: 0.58, y: 0.6 },
  { x: 0.08, y: 0.12 },
  { x: 0.9, y: 0.1 },
  { x: 0.95, y: 0.45 },
  { x: 0.82, y: 0.74 },
  { x: 0.14, y: 0.86 },
  { x: 0.05, y: 0.52 },
  { x: 0.48, y: 0.06 },
  { x: 0.74, y: 0.28 },
  { x: 0.92, y: 0.92 },
  { x: 0.22, y: 0.18 },
  { x: 0.28, y: 0.72 },
  { x: 0.66, y: 0.9 },
  { x: 0.5, y: 0.94 },
];

export const NeighborSearchDemo: React.FC = () => (
  <AbsoluteFill>
    <SceneBackground variant="aurora" />
    <SceneLayout justify="space-between" bg="transparent">
      <div style={{ marginTop: 48, width: '100%' }}>
        <CaptionText
          text="Buscar por significado é achar o vizinho mais próximo."
          size="title"
          delayIn={0}
          fitWidth={940}
        />
      </div>
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <NeighborSearch
          query={QUERY}
          points={POINTS}
          k={3}
          width={980}
          height={900}
          padding={90}
          pointsDelay={6}
          scanStart={36}
          scanDuration={54}
        />
      </div>
    </SceneLayout>
    <FilmGrain />
  </AbsoluteFill>
);
