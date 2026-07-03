/**
 * Cena 1 — Hook (0–119, 4s). O ator `root` (pensando) encara a playlist
 * bagunçada (o array-herói) e FALA a pergunta que abre o loop num balão ao
 * lado ("where do you even start?" — `SpeechCard`, kit compartilhado).
 * Movimento: push-in por cena + entrada 2.5D da fita.
 */
import { AbsoluteFill } from 'remotion';
import {
  CameraRig,
  Tilt2p5D,
  MemoryStrip,
  Unit,
  CaptionText,
  SpeechCard,
} from '../../../lib';
import { theme, PLAYS } from '../theme';
import { STRINGS } from '../strings';

export const Scene1Hook: React.FC = () => (
  <AbsoluteFill>
    <CameraRig zoom={0.1} rampFrames={110} driftX={16} driftY={10}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 70,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
          <Unit size={210} state="pensando" delay={6} />
          <SpeechCard
            text={STRINGS.hook.question}
            color={theme.colors.array}
            delay={64}
            tailSide="left"
          />
        </div>
        <Tilt2p5D delay={22} fromDeg={24}>
          <MemoryStrip
            mode="array"
            size={116}
            delay={26}
            stagger={6}
            showAddresses
            cells={PLAYS.map((v) => ({ value: v }))}
          />
        </Tilt2p5D>
      </AbsoluteFill>
    </CameraRig>

    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        padding: '150px 80px 0',
        pointerEvents: 'none',
      }}
    >
      <CaptionText
        text={STRINGS.hook.setup}
        size="title"
        delayIn={10}
        neon
        color={theme.colors.array}
      />
    </AbsoluteFill>
  </AbsoluteFill>
);
