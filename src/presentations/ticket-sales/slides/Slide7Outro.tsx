import { FiInbox, FiShuffle, FiLock } from 'react-icons/fi';
import { PiQrCodeFill, PiTicketFill } from 'react-icons/pi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  HeroToken,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;

/**
 * Slide 7 (estático) — fecho técnico. Headline REUSA `cta` (a pergunta de 2
 * lados já existe no dicionário do vídeo); `c7.sub` dá o trade-off de engenharia.
 * Token âmbar→verde travado (state lock) + recap minúsculo do pipeline (fila →
 * sorteio → lock → QR, só ícones). A pergunta + hashtags vão também na LEGENDA.
 */
export const Slide7Outro: React.FC = () => {
  const t = useStrings();

  const recap = [
    { icon: <FiInbox />, color: C.queue },
    { icon: <FiShuffle />, color: C.bot },
    { icon: <FiLock />, color: C.lock },
    { icon: <PiQrCodeFill />, color: C.lock },
  ];

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.lock]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 40,
        }}
      >
        <HeroToken size={108} glyph={<PiTicketFill />} state="lock" delay={4} />

        <CaptionText
          text={t.cta}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        {/* Recap do pipeline: fila → sorteio → lock → QR (só ícones) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {recap.map((r, i) => (
            <div
              key={i}
              style={{ display: 'flex', alignItems: 'center', gap: 16 }}
            >
              <div
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  background: C.card,
                  border: `1.5px solid ${r.color}66`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 32,
                  color: r.color,
                }}
              >
                {r.icon}
              </div>
              {i < recap.length - 1 && (
                <span style={{ fontSize: 32, color: C.textSecondary }}>→</span>
              )}
            </div>
          ))}
        </div>

        <CaptionText
          text={t.carousel.c7.sub}
          size="body"
          delayIn={10}
          fitWidth={980}
          color={C.textSecondary}
        />
      </div>
    </SceneLayout>
  );
};
