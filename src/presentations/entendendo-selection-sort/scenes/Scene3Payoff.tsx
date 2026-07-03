/**
 * Cena 3 — Payoff (360–494, 4.5s). O contraste-chave num beat só: cada item
 * varre todos os outros → `O(n²)`. `5 songs → 10 checks` vira
 * `1,000 songs → ~500,000` (o estouro). NeonText grande acende no `O(n²)`.
 */
import { AbsoluteFill } from 'remotion';
import { CameraRig, Unit, NeonText, CaptionText } from '../../../lib';
import { theme } from '../theme';
import { STRINGS } from '../strings';

export const Scene3Payoff: React.FC = () => (
  <AbsoluteFill>
    <CameraRig zoom={0.12} rampFrames={130} driftX={14} driftY={10}>
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56,
        }}
      >
        <Unit size={150} state="pensando" delay={4} />

        <NeonText
          text={STRINGS.payoff.law}
          fontSize={190}
          color={theme.colors.cost}
          emphasisAt={2}
          emphasisColor={theme.colors.scan}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <CaptionText
            text={STRINGS.payoff.small}
            size="title"
            delayIn={44}
            color={theme.colors.done}
          />
          <CaptionText
            text={STRINGS.payoff.big}
            size="headline"
            delayIn={72}
            neon
            color={theme.colors.cost}
          />
        </div>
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
        text={STRINGS.payoff.caption}
        size="title"
        delayIn={10}
        color={theme.colors.textSecondary}
      />
    </AbsoluteFill>
  </AbsoluteFill>
);
