/**
 * Demo/preview do lote 2 (produção + acabamento) — não publicável.
 * Quatro cenas rotuladas E COM ÁUDIO: a trilha do vídeo é tocada pelo próprio
 * `<MusicBed>` (tensão nas cenas 1–2 → drop cravado no frame 360, a cena do
 * Odometer) e os SFX pelo `<SfxTrack>` — os componentes de áudio se
 * demonstram sozinhos.
 *
 *   1. VersusSplit      — comparação A × B com beat do vencedor
 *   2. Pipeline         — esteira de estágios com itens fluindo
 *   3. Odometer + SparkBurst — payoff com dígitos rolando + fagulhas (drop!)
 *   4. MusicBed + SfxTrack   — o que você acabou de OUVIR
 */
import { AbsoluteFill, staticFile } from 'remotion';
import { SequenceBuilder } from './SequenceBuilder';
import { CaptionText } from './CaptionText';
import { CodeBadge } from './CodeBadge';
import { VersusSplit } from './VersusSplit';
import { Pipeline } from './Pipeline';
import { Odometer } from './Odometer';
import { MusicBed } from '../audio/MusicBed';
import { SfxTrack } from '../audio/SfxTrack';
import { SparkBurst } from '../fx/SparkBurst';
import { SceneBackground } from '../fx';
import { useFadeToLoop } from '../hooks/useFadeToLoop';
import { HUES, palette } from '../theme/palette';

const DROP_AT = 360; // corte seco: cena 2 → cena 3 (payoff)

const Frame: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <AbsoluteFill>
    <SceneBackground variant="grid" width={1080} height={1920} />
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 60,
        padding: '160px 70px 220px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <CaptionText text={title} size="title" delayIn={2} />
      {children}
    </AbsoluteFill>
  </AbsoluteFill>
);

/** 1 — VersusSplit: o layout A × B; Huffman vence no beat 120. */
const SceneVersus: React.FC = () => (
  <Frame title="1 · VersusSplit">
    <VersusSplit
      width={940}
      height={560}
      winner="right"
      winnerAt={120}
      left={{
        title: 'RLE',
        color: HUES.cyan,
        content: (
          <>
            <CodeBadge value="AAAAA → 5A" color={HUES.cyan} delay={20} />
            <CodeBadge value="48 bits" color={HUES.cyan} delay={34} />
          </>
        ),
      }}
      right={{
        title: 'Huffman',
        color: HUES.purple,
        content: (
          <>
            <CodeBadge value="A → 0" color={HUES.purple} delay={28} />
            <CodeBadge value="15 bits" color={HUES.green} delay={42} />
          </>
        ),
      }}
    />
  </Frame>
);

/** 2 — Pipeline: a esteira do ticket-sales em uma tag. */
const ScenePipeline: React.FC = () => (
  <Frame title="2 · Pipeline">
    <Pipeline
      width={940}
      stages={[
        { label: 'fila', color: HUES.cyan },
        { label: 'sorteio', color: HUES.purple },
        { label: 'lock', color: HUES.green, sublabel: 'TTL 5min' },
      ]}
    />
    <CaptionText
      text="itens fluindo seguram o olho entre beats"
      size="body"
      delayIn={40}
      color={palette.textSecondary}
    />
  </Frame>
);

/** 3 — Payoff (o DROP cai aqui): dígitos rolando + fagulhas no assentar. */
const ScenePayoff: React.FC = () => (
  <Frame title="3 · Odometer + SparkBurst">
    <div style={{ position: 'relative' }}>
      <Odometer
        to={1_000_000}
        delay={10}
        duration={68}
        fontSize={104}
        color={HUES.green}
      />
      <SparkBurst
        at={80}
        color={[HUES.green, HUES.cyan, HUES.amber]}
        count={14}
        radius={190}
        duration={18}
      />
    </div>
    <CaptionText
      text="comparações economizadas"
      size="body"
      delayIn={86}
      color={palette.textSecondary}
    />
  </Frame>
);

/** 4 — O áudio que você ouviu: MusicBed + SfxTrack declarativos. */
const SceneAudio: React.FC = () => {
  const fade = useFadeToLoop(134, 14);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Frame title="4 · MusicBed + SfxTrack">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <CodeBadge
            value="MusicBed: tensão → drop @360"
            color={HUES.amber}
            delay={16}
            fontSize={26}
          />
          <CodeBadge
            value="riser automático nos 20 frames pré-drop"
            color={HUES.purple}
            delay={30}
            fontSize={26}
          />
          <CodeBadge
            value="SfxTrack: 5 cues num array"
            color={HUES.cyan}
            delay={44}
            fontSize={26}
          />
        </div>
        <CaptionText
          text="você acabou de OUVIR os dois"
          size="body"
          delayIn={58}
          color={palette.textSecondary}
        />
      </Frame>
    </AbsoluteFill>
  );
};

export const COMPONENTES_LOTE2_DEMO_FRAMES = 690; // 6+6+6+5s

export const ComponentesLote2Demo: React.FC = () => (
  <AbsoluteFill>
    <SequenceBuilder
      transition="slide"
      scenes={[
        { id: 'versus', durationSec: 6, component: <SceneVersus /> },
        { id: 'pipeline', durationSec: 6, component: <ScenePipeline /> },
        // corte seco: o drop do MusicBed cai exatamente aqui (frame 360)
        {
          id: 'payoff',
          durationSec: 6,
          component: <ScenePayoff />,
          transition: 'cut',
        },
        { id: 'audio', durationSec: 5, component: <SceneAudio /> },
      ]}
    />

    {/* A trilha da demo É a demo: duas faixas + riser via MusicBed */}
    <MusicBed
      tension={staticFile('music/vector-db-performance/tension.mp3')}
      tensionStartFrom={240}
      drop={staticFile('music/vector-db-performance/drop.mp3')}
      dropStartFrom={414}
      dropAt={DROP_AT}
      riser={staticFile('sfx/riser.mp3')}
    />
    <SfxTrack
      cues={[
        { at: 120, src: staticFile('sfx/card-pop.mp3'), volume: 0.55 }, // vencedor
        { at: 172, src: staticFile('sfx/whoosh.mp3'), volume: 0.4 }, // push 1→2
        { at: DROP_AT, src: staticFile('sfx/network-break.mp3'), volume: 0.3 }, // corte
        { at: 440, src: staticFile('sfx/card-pop.mp3'), volume: 0.55 }, // burst
        { at: 532, src: staticFile('sfx/whoosh.mp3'), volume: 0.4 }, // push 3→4
      ]}
    />
  </AbsoluteFill>
);
