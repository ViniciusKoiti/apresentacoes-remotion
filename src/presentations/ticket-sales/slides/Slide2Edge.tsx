import { FiShield, FiServer } from 'react-icons/fi';
import { PiTicketFill } from 'react-icons/pi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  HeroToken,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;
const SEATS = 20_000;

/**
 * Slide 2 (estático) — TESE de arquitetura: a multidão NUNCA toca o estoque.
 * Diagrama em 2 colunas — massa de requests (roxo) → uma BORDA ciano (parede com
 * escudo) → 1 core/estoque atrás, calmo. A borda é a protagonista; o token-herói
 * âmbar está na multidão, ainda do lado de fora.
 */
export const Slide2Edge: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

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
          gap: 44,
        }}
      >
        <CaptionText
          text={t.carousel.c2.title}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          {/* Massa de requests (com o herói âmbar dentro) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 12,
              width: 250,
            }}
          >
            {Array.from({ length: 12 }).map((_, i) =>
              i === 5 ? (
                <HeroToken
                  key={i}
                  size={44}
                  glyph={<PiTicketFill />}
                  delay={6}
                  pulse={false}
                />
              ) : (
                <span
                  key={i}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: `${C.bot}33`,
                    border: `1.5px solid ${C.bot}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: C.bot,
                    fontSize: 22,
                  }}
                >
                  <PiTicketFill />
                </span>
              ),
            )}
          </div>

          {/* A BORDA ciano — parede com escudo */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              padding: '34px 22px',
              borderRadius: 18,
              background: `${C.queue}1a`,
              border: `2px solid ${C.queue}`,
              boxShadow: `0 0 26px ${C.queue}66`,
            }}
          >
            <span
              style={{
                fontSize: 64,
                color: C.queue,
                display: 'flex',
                filter: `drop-shadow(0 0 14px ${C.queue}aa)`,
              }}
            >
              <FiShield />
            </span>
          </div>

          <span style={{ fontSize: 40, color: C.queue }}>→</span>

          {/* Core/estoque calmo atrás */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              padding: '28px 30px',
              borderRadius: 18,
              background: C.card,
              border: `1.5px solid ${C.lock}66`,
            }}
          >
            <span style={{ fontSize: 56, color: C.lock, display: 'flex' }}>
              <FiServer />
            </span>
            <span
              style={{
                fontFamily: theme.mono,
                fontSize: 26,
                fontWeight: 700,
                color: C.lock,
              }}
            >
              {`${n(SEATS)} ${t.seatLabel}`}
            </span>
          </div>
        </div>

        <CaptionText
          text={t.carousel.c2.sub}
          size="body"
          delayIn={12}
          fitWidth={980}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};
