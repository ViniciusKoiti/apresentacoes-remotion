/**
 * Demo/preview do lote 3 (componentes dirigidos por pauta) — não publicável.
 * Cinco cenas rotuladas, com o `<MusicBed>` em MODO FAIXA-ÚNICA (a trilha
 * calma da série educativa — o modo que a demo do lote 2 não mostrou):
 *
 *   1. MemoryStrip++      — swap em arco + ponteiros nomeados (Cap 4 quicksort)
 *   2. TokenStream        — prefill (paralelo) × decode (sequencial)
 *   3. ContextWindow      — cache enchendo + beat de invalidação
 *   4. TxTimeline         — anomalia de isolamento entre T1 e T2 (D19)
 *   5. DpGrid             — tabela da mochila preenchendo (Cap 9)
 */
import { AbsoluteFill, staticFile } from 'remotion';
import { SequenceBuilder } from './SequenceBuilder';
import { CaptionText } from './CaptionText';
import { MemoryStrip } from './MemoryStrip';
import { TokenStream } from './TokenStream';
import { ContextWindow } from './ContextWindow';
import { TxTimeline } from './TxTimeline';
import { DpGrid } from './DpGrid';
import { MusicBed } from '../audio/MusicBed';
import { SfxTrack } from '../audio/SfxTrack';
import { SceneBackground } from '../fx';
import { HUES, palette } from '../theme/palette';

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
        gap: 56,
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

/** 1 — swap em arco + ponteiro `min` varrendo (selection sort em miniatura). */
const SceneSwap: React.FC = () => (
  <Frame title="1 · MemoryStrip: swap + ponteiros">
    <MemoryStrip
      mode="array"
      size={116}
      showAddresses
      cells={[{ value: 320 }, { value: 540 }, { value: 110 }]}
      pointers={[
        {
          label: 'min',
          color: HUES.green,
          steps: [
            { at: 25, index: 0 },
            { at: 50, index: 2 },
          ],
        },
      ]}
      swaps={[{ a: 0, b: 2, at: 85 }]}
    />
    <CaptionText
      text="a célula VIAJA — não teleporta"
      size="body"
      delayIn={100}
      color={palette.textSecondary}
    />
  </Frame>
);

/** 2 — prefill × decode: por que output custa 5×. */
const SceneTokens: React.FC = () => (
  <Frame title="2 · TokenStream">
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 40,
      }}
    >
      <CaptionText
        text="input: 1 passe paralelo"
        size="body"
        delayIn={10}
        color={HUES.cyan}
      />
      <TokenStream
        tokens={['resuma', 'este', 'repositório', 'por', 'favor']}
        mode="parallel"
        delay={20}
        color={HUES.cyan}
        variant="chip"
        fontSize={30}
      />
      <CaptionText
        text="output: N passes, um token por vez"
        size="body"
        delayIn={55}
        color={HUES.red}
      />
      <TokenStream
        tokens={['O', 'repo', 'gera', 'vídeos', 'com', 'Remotion']}
        mode="sequential"
        delay={70}
        gap={14}
        color={HUES.red}
        fontSize={34}
      />
    </div>
  </Frame>
);

/** 3 — a janela de contexto enchendo; 1 byte mudou → cache cai dali em diante. */
const SceneContext: React.FC = () => (
  <Frame title="3 · ContextWindow">
    <ContextWindow
      capacity={200_000}
      segments={[
        { tokens: 62_000, kind: 'cached', label: 'system + repo' },
        { tokens: 38_000, kind: 'cached', label: 'histórico' },
        { tokens: 16_000, kind: 'new', label: 'pergunta' },
      ]}
      delay={15}
      invalidateFrom={1}
      invalidateAt={100}
      capacityLabel="200k"
    />
    <CaptionText
      text="1 byte mudado → o cache cai dali em diante"
      size="body"
      delayIn={104}
      color={HUES.red}
    />
  </Frame>
);

/** 4 — isolamento: T1 lê o que T2 ainda não commitou. */
const SceneTx: React.FC = () => (
  <Frame title="4 · TxTimeline">
    <TxTimeline
      width={920}
      lanes={[
        {
          name: 'T1',
          color: HUES.cyan,
          ops: [
            { t: 0.06, at: 15, label: 'BEGIN' },
            {
              t: 0.62,
              at: 75,
              label: 'SELECT saldo',
              kind: 'anomaly',
              linkTo: { lane: 1, t: 0.38 },
            },
          ],
        },
        {
          name: 'T2',
          color: HUES.purple,
          ops: [
            { t: 0.16, at: 30, label: 'BEGIN' },
            { t: 0.38, at: 48, label: 'UPDATE saldo' },
            { t: 0.86, at: 110, label: 'ROLLBACK', kind: 'commit' },
          ],
        },
      ]}
    />
    <CaptionText
      text="dirty read: T1 viu o que T2 desfez"
      size="body"
      delayIn={116}
      color={palette.textSecondary}
    />
  </Frame>
);

/** 5 — a tabela da mochila enchendo célula a célula; resposta acende. */
const SceneDp: React.FC = () => (
  <Frame title="5 · DpGrid">
    <DpGrid
      rowLabels={['—', 'violão', 'notebook', 'toca-discos']}
      colLabels={['1kg', '2kg', '3kg', '4kg']}
      values={[
        [0, 0, 0, 0],
        [1500, 1500, 1500, 1500],
        [1500, 3000, 3500, 3500],
        [1500, 3000, 3500, 4000],
      ]}
      delay={10}
      fillGap={4}
      cellSize={116}
      fontSize={24}
      highlights={[
        { r: 2, c: 3, at: 108, color: HUES.amber },
        { r: 3, c: 3, at: 122, color: HUES.green },
      ]}
    />
    <CaptionText
      text="cada célula usa a resposta da anterior"
      size="body"
      delayIn={126}
      color={palette.textSecondary}
    />
  </Frame>
);

export const COMPONENTES_LOTE3_DEMO_FRAMES = 750; // 5 cenas × 5s

export const ComponentesLote3Demo: React.FC = () => (
  <AbsoluteFill>
    <SequenceBuilder
      transition="slide"
      scenes={[
        { id: 'swap', durationSec: 5, component: <SceneSwap /> },
        { id: 'tokens', durationSec: 5, component: <SceneTokens /> },
        { id: 'context', durationSec: 5, component: <SceneContext /> },
        { id: 'tx', durationSec: 5, component: <SceneTx /> },
        { id: 'dp', durationSec: 5, component: <SceneDp /> },
      ]}
    />

    {/* MusicBed em modo FAIXA-ÚNICA (sem drop): a trilha calma da série */}
    <MusicBed
      tension={staticFile('music/storage-page/main.mp3')}
      tensionVolume={0.9}
    />
    <SfxTrack
      cues={[
        { at: 85, src: staticFile('sfx/card-pop.mp3'), volume: 0.5 }, // swap
        { at: 142, src: staticFile('sfx/whoosh.mp3'), volume: 0.35 },
        { at: 250, src: staticFile('sfx/whoosh.mp3'), volume: 0.35 },
        { at: 400, src: staticFile('sfx/network-break.mp3'), volume: 0.22 }, // invalidação
        { at: 442, src: staticFile('sfx/whoosh.mp3'), volume: 0.35 },
        { at: 525, src: staticFile('sfx/card-pop.mp3'), volume: 0.45 }, // anomalia
        { at: 592, src: staticFile('sfx/whoosh.mp3'), volume: 0.35 },
        { at: 722, src: staticFile('sfx/card-pop.mp3'), volume: 0.5 }, // resposta DP
      ]}
    />
  </AbsoluteFill>
);
