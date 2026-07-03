/**
 * Demo/preview do lote 4 (acabamento com @remotion/paths) — não publicável.
 * Duas cenas rotuladas:
 *
 *   1. Marker — círculo/sublinhado/riscado/seta "de caneta" (draw-on + jitter)
 *   2. Gauge  — a agulha do p99 varrendo até a zona vermelha (dor de hook)
 */
import { AbsoluteFill, staticFile } from 'remotion';
import { SequenceBuilder } from './SequenceBuilder';
import { CaptionText } from './CaptionText';
import { Gauge } from './Gauge';
import { Marker } from '../fx/Marker';
import { MusicBed } from '../audio/MusicBed';
import { SfxTrack } from '../audio/SfxTrack';
import { SceneBackground } from '../fx';
import { CameraShake } from '../motion/CameraShake';
import { HUES, MONO, palette } from '../theme/palette';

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
        gap: 64,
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

/** Alvo de texto com marker por cima (wrapper relative + medidas explícitas). */
const Target: React.FC<{
  text: string;
  color?: string;
  fontSize?: number;
  children: React.ReactNode;
}> = ({ text, color = palette.textPrimary, fontSize = 56, children }) => (
  <span
    style={{
      position: 'relative',
      display: 'inline-block',
      fontFamily: MONO,
      fontSize,
      fontWeight: 800,
      color,
    }}
  >
    {text}
    {children}
  </span>
);

/** 1 — os quatro traços do Marker, um beat de cada vez. */
const SceneMarker: React.FC = () => (
  <Frame title="1 · Marker (@remotion/paths)">
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 72,
      }}
    >
      <Target text="5× mais caro" fontSize={64}>
        {/* círculo rabiscado em volta do "5×" */}
        <Marker
          kind="circle"
          at={30}
          width={170}
          height={90}
          color={HUES.pink}
          style={{ left: -22, top: -8, width: 170, height: 90 }}
        />
      </Target>

      <Target text="completion rate" color={HUES.cyan}>
        <Marker kind="underline" at={70} width={470} height={62} seed={2} />
      </Target>

      <Target text="margem do provedor" color={palette.textSecondary}>
        <Marker
          kind="strike"
          at={110}
          width={600}
          height={62}
          color={HUES.red}
          seed={4}
        />
      </Target>

      <Target text="é física" color={HUES.green} fontSize={64}>
        <Marker
          kind="arrow"
          at={140}
          width={250}
          height={70}
          color={HUES.amber}
          seed={6}
        />
      </Target>
    </div>
  </Frame>
);

/** 2 — o p99 estourando: agulha varre até o vermelho + tremor no pico.
 *  (CameraShake é um AbsoluteFill → embrulha a CENA inteira, não um filho
 *  do flex — senão o conteúdo escapa do layout.) */
const SceneGauge: React.FC = () => (
  <CameraShake at={62} amplitude={10} decayFrames={16}>
    <Frame title="2 · Gauge">
      <Gauge
        max={1000}
        from={40}
        to={912}
        delay={15}
        duration={52}
        unit="ms"
        label="p99"
        size={420}
      />
      <CaptionText
        text="a agulha no vermelho é a dor do hook"
        size="body"
        delayIn={80}
        color={palette.textSecondary}
      />
    </Frame>
  </CameraShake>
);

export const COMPONENTES_LOTE4_DEMO_FRAMES = 390; // 7s + 6s

export const ComponentesLote4Demo: React.FC = () => (
  <AbsoluteFill>
    <SequenceBuilder
      transition="slide"
      scenes={[
        { id: 'marker', durationSec: 7, component: <SceneMarker /> },
        { id: 'gauge', durationSec: 6, component: <SceneGauge /> },
      ]}
    />
    <MusicBed
      tension={staticFile('music/storage-page/main.mp3')}
      tensionVolume={0.9}
    />
    <SfxTrack
      cues={[
        { at: 30, src: staticFile('sfx/card-pop.mp3'), volume: 0.4 },
        { at: 110, src: staticFile('sfx/card-pop.mp3'), volume: 0.4 },
        { at: 202, src: staticFile('sfx/whoosh.mp3'), volume: 0.35 },
        { at: 272, src: staticFile('sfx/network-break.mp3'), volume: 0.25 }, // agulha no vermelho
      ]}
    />
  </AbsoluteFill>
);
