/**
 * Demo/preview do kit fx — não publicável, só pra iterar e renderizar stills.
 */
import { AbsoluteFill } from 'remotion';
import { SceneBackground, GlitchText, FilmGrain } from './index';
import { CaptionText } from '../index';

export const FxShowcase: React.FC = () => (
  <AbsoluteFill>
    <SceneBackground variant="aurora" />
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
      }}
    >
      <GlitchText text="VECTOR SEARCH" fontSize={92} intensity={12} />
      <CaptionText
        text="atmosfera + glitch + grão"
        size="body"
        delayIn={0}
        color="#aab2c0"
      />
    </AbsoluteFill>
    <FilmGrain />
  </AbsoluteFill>
);
