/**
 * Demo/preview do `<MemoryStrip>` — não publicável, só pra iterar o look da
 * "prateleira da memória" da série de algoritmos (Cap 2) e capturar stills.
 * Mostra os dois modos (array contíguo × lista encadeada) e os estados de
 * célula (idle/highlight/sorted/cost) com o dado-herói (playlist por plays).
 */
import { AbsoluteFill } from 'remotion';
import { SceneBackground } from '../fx/SceneBackground';
import { CaptionText } from './CaptionText';
import { MemoryStrip } from './MemoryStrip';
import { HUES } from '../theme/palette';

// Dado-herói da série: playlist por plays (mesmo nos 3 idiomas).
const PLAYS = [320, 540, 110, 700, 230];

export const MemoryStripShowcase: React.FC = () => {
  return (
    <AbsoluteFill>
      <SceneBackground variant="grid" accents={[HUES.cyan, HUES.purple]} />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 90,
          padding: 80,
        }}
      >
        <CaptionText
          text="MemoryStrip"
          sub="a prateleira da memória"
          size="title"
          neon
        />

        {/* ARRAY — contíguo, com endereços; uma célula em foco (âmbar). */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <CaptionText
            text="array · contíguo"
            size="body"
            color={HUES.cyan}
            delayIn={4}
          />
          <MemoryStrip
            mode="array"
            delay={6}
            showAddresses
            cells={PLAYS.map((v, i) => ({
              value: v,
              state: i === 2 ? 'highlight' : 'idle',
            }))}
          />
        </div>

        {/* LIST — espalhado, ligado por setas-ponteiro. */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <CaptionText
            text="lista · ponteiros"
            size="body"
            color={HUES.purple}
            delayIn={10}
          />
          <MemoryStrip
            mode="list"
            delay={14}
            cells={PLAYS.map((v) => ({ value: v }))}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
