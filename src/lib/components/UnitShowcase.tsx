/**
 * Demo/preview do `root` (<Unit>) — não publicável, só pra iterar a "cara" do
 * robô-guia da série "Entendendo Algoritmos" e capturar stills. Mostra os 4
 * estados lado a lado sobre o fundo em grade do canal.
 */
import { AbsoluteFill } from 'remotion';
import { SceneBackground } from '../fx/SceneBackground';
import { CaptionText } from './CaptionText';
import { Unit, type UnitState } from './Unit';
import { HUES } from '../theme/palette';

const STATES: { state: UnitState; label: string; speaking?: boolean }[] = [
  { state: 'pensando', label: 'pensando' },
  { state: 'procurando', label: 'procurando' },
  { state: 'achou', label: 'achou' },
  { state: 'erro', label: 'erro' },
  { state: 'pensando', label: 'falando', speaking: true },
];

export const UnitShowcase: React.FC = () => {
  return (
    <AbsoluteFill>
      <SceneBackground variant="grid" accents={[HUES.cyan]} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 80,
          padding: 80,
        }}
      >
        <CaptionText
          text="root · UNIT-0"
          sub="o guia da série"
          size="title"
          neon
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 90,
            placeItems: 'center',
          }}
        >
          {STATES.map(({ state, label, speaking }, i) => (
            <div
              key={label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 24,
              }}
            >
              <Unit
                size={180}
                state={state}
                speaking={speaking}
                delay={i * 6}
              />
              <CaptionText text={label} size="body" delayIn={i * 6 + 6} />
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
