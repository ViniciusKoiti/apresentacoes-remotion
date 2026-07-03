import {
  FiActivity,
  FiDatabase,
  FiServer,
  FiLock,
  FiDollarSign,
} from 'react-icons/fi';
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
 * Slide 7 (estático) — fecho técnico. O token âmbar→verde travado (state lock) +
 * recap minúsculo do PIPELINE (sinais → feature store → pricing service → lock,
 * só ícones, language-neutral). A pergunta de 2 lados (regra fixa × motor
 * adaptativo) e as hashtags vão na LEGENDA do post — NÃO no slide (diretriz 5).
 */
export const Slide7Outro: React.FC = () => {
  const t = useStrings();

  const recap = [
    { icon: <FiActivity />, color: C.supply },
    { icon: <FiDatabase />, color: C.indigo },
    { icon: <FiServer />, color: C.indigo },
    { icon: <FiLock />, color: C.peak },
  ];

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.peak]} />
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
        <HeroToken size={108} glyph={<FiDollarSign />} state="lock" delay={4} />

        <CaptionText
          text={t.carousel.c7.headline}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        {/* Recap do arco: salto → leitura → jogada (só ícones) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {recap.map((r, i) => (
            <div
              key={i}
              style={{ display: 'flex', alignItems: 'center', gap: 18 }}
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
                  fontSize: 34,
                  color: r.color,
                }}
              >
                {r.icon}
              </div>
              {i < recap.length - 1 && (
                <span style={{ fontSize: 34, color: C.textSecondary }}>→</span>
              )}
            </div>
          ))}
        </div>

        <CaptionText
          text={t.carousel.c7.sub}
          size="body"
          delayIn={10}
          fitWidth={960}
          color={C.textSecondary}
        />

        <span
          style={{
            fontFamily: theme.font,
            fontSize: 22,
            color: C.textSecondary,
            opacity: 0.55,
          }}
        >
          {`${t.terms.match} · Maracanã`}
        </span>
      </div>
    </SceneLayout>
  );
};
