import { FiShuffle } from 'react-icons/fi';
import { PiTicketFill, PiRobotFill } from 'react-icons/pi';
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

/** Ficha roxa de bot. */
const Bot: React.FC<{ flagged?: boolean }> = ({ flagged }) => (
  <span
    style={{
      width: 48,
      height: 48,
      borderRadius: '50%',
      background: `${C.bot}33`,
      border: `${flagged ? 3 : 1.5}px solid ${flagged ? C.danger : C.bot}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: flagged ? C.danger : C.bot,
      fontSize: 24,
      boxShadow: flagged ? `0 0 14px ${C.danger}aa` : 'none',
    }}
  >
    <PiRobotFill />
  </span>
);

/**
 * Slide 4 (estático) — Ideia 2: por que sorteio vence o bot (mecanismo, não
 * dica de compra). FIFO (fila ordenada, o bot na frente é premiado — marcado em
 * vermelho) × sorteio uniforme (pool embaralhado: herói e bot com a MESMA
 * probabilidade `p = 1/N`). Badge `FIFO` riscado → `random()`.
 */
export const Slide4Draw: React.FC = () => {
  const t = useStrings();

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.bot]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 30,
        }}
      >
        <CaptionText
          text={t.carousel.c4.title}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        <div style={{ display: 'flex', alignItems: 'stretch', gap: 30 }}>
          {/* FIFO — o bot na frente ganha */}
          <Panel accent={C.danger}>
            <span
              style={{
                fontFamily: theme.mono,
                fontSize: 28,
                fontWeight: 800,
                color: C.danger,
                textDecoration: 'line-through',
              }}
            >
              FIFO
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Bot flagged />
              <Bot />
              <HeroToken
                size={48}
                glyph={<PiTicketFill />}
                delay={6}
                pulse={false}
              />
            </div>
            <span style={{ fontSize: 26, color: C.danger }}>→</span>
          </Panel>

          {/* Sorteio — todos com p = 1/N */}
          <Panel accent={C.lock}>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: theme.mono,
                fontSize: 28,
                fontWeight: 800,
                color: C.lock,
              }}
            >
              <FiShuffle /> random()
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Bot />
              <HeroToken
                size={48}
                glyph={<PiTicketFill />}
                delay={8}
                pulse={false}
              />
              <Bot />
            </div>
            <CodeBadge
              value="p = 1/N"
              color={C.lock}
              fontSize={22}
              delay={10}
            />
          </Panel>
        </div>

        <CaptionText
          text={t.carousel.c4.sub}
          size="body"
          delayIn={14}
          fitWidth={980}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};

const Panel: React.FC<{ accent: string; children: React.ReactNode }> = ({
  accent,
  children,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 18,
      padding: '26px 30px',
      borderRadius: 18,
      background: C.card,
      border: `1.5px solid ${accent}66`,
    }}
  >
    {children}
  </div>
);
