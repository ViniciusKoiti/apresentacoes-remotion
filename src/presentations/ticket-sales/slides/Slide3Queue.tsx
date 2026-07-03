import { FiInbox } from 'react-icons/fi';
import { PiTicketFill } from 'react-icons/pi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  CodeBadge,
  HeroToken,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Slide 3 (estático) — Ideia 1: fila virtual = admissão controlada por taxa. Um
 * token bucket na borda libera N por segundo; o herói âmbar sai admitido enquanto
 * o resto (roxo) espera. Reusa `queueName`/`edgeShield` como rótulo. Chips mono:
 * `token bucket` · `rate` · `503 → fila`.
 */
export const Slide3Queue: React.FC = () => {
  const t = useStrings();

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.queue]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 36,
        }}
      >
        <CaptionText
          text={t.carousel.c3.title}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          {/* Multidão esperando */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: `${C.bot}33`,
                  border: `1.5px solid ${C.bot}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: C.bot,
                  fontSize: 20,
                }}
              >
                <PiTicketFill />
              </span>
            ))}
          </div>

          <span style={{ fontSize: 36, color: C.queue }}>→</span>

          {/* Token bucket na borda */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              padding: '26px 30px',
              borderRadius: 18,
              background: `${C.queue}1a`,
              border: `2px solid ${C.queue}`,
              boxShadow: `0 0 24px ${C.queue}55`,
            }}
          >
            <span
              style={{
                fontSize: 54,
                color: C.queue,
                display: 'flex',
                filter: `drop-shadow(0 0 12px ${C.queue}aa)`,
              }}
            >
              <FiInbox />
            </span>
            <span
              style={{
                fontFamily: theme.font,
                fontSize: 22,
                fontWeight: 700,
                color: C.queue,
                textAlign: 'center',
              }}
            >
              {t.queueName}
            </span>
          </div>

          {/* Gotejamento da admissão */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: C.queue,
              fontSize: 30,
            }}
          >
            <span>↓</span>
          </div>

          {/* Herói admitido */}
          <HeroToken size={68} glyph={<PiTicketFill />} delay={8} />
        </div>

        <div style={{ display: 'flex', gap: 14 }}>
          <CodeBadge
            value="token bucket"
            color={C.queue}
            fontSize={22}
            delay={8}
          />
          <CodeBadge value="rate" color={C.queue} fontSize={22} delay={10} />
          <CodeBadge
            value="503 → fila"
            color={C.hero}
            fontSize={22}
            delay={12}
          />
        </div>

        <CaptionText
          text={t.carousel.c3.sub}
          size="body"
          delayIn={14}
          fitWidth={980}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};
