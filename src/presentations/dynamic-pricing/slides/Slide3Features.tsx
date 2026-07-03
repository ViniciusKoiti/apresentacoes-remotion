import {
  FiUsers,
  FiPackage,
  FiZap,
  FiClock,
  FiDollarSign,
} from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  HeroToken,
  neonBox,
  useLocale,
  INTL_LOCALE,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

const C = theme.colors;
const SEATS = 78_838;

/**
 * Slide 3 (estático) — Ideia 1: os sinais de demanda viram um VETOR DE FEATURES,
 * calculado numa janela deslizante a cada request. Os rótulos-base reusam os
 * sinais do vídeo (`s2.sig*`); a razão `vendidos/78.838` entra como feature mono
 * crua. As features fluem da janela (tracejada) para o motor roxo (pricing
 * service) que computa o token âmbar.
 */
export const Slide3Features: React.FC = () => {
  const t = useStrings();
  const locale = useLocale();
  const n = (v: number) => v.toLocaleString(INTL_LOCALE[locale]);

  const features = [
    { icon: <FiUsers />, label: t.s2.sigQueue, mono: false },
    { icon: <FiPackage />, label: `vendidos/${n(SEATS)}`, mono: true },
    { icon: <FiZap />, label: t.s2.sigPace, mono: false },
    { icon: <FiClock />, label: t.s2.sigStock, mono: false },
  ];

  return (
    <SceneLayout bg="transparent" justify="center">
      <SceneBackground variant="grid" accents={[C.supply]} />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 38,
        }}
      >
        <CaptionText
          text={t.carousel.c3.title}
          size="title"
          delayIn={2}
          fitWidth={980}
          color={C.textPrimary}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
          {/* Janela deslizante = o vetor de features */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              padding: 24,
              borderRadius: 18,
              border: `2px dashed ${C.supply}77`,
              background: `${C.supply}0d`,
            }}
          >
            {features.map((f, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 20px',
                  borderRadius: 12,
                  background: C.card,
                  border: `1.5px solid ${C.supply}55`,
                }}
              >
                <span
                  style={{ fontSize: 28, color: C.supply, display: 'flex' }}
                >
                  {f.icon}
                </span>
                <span
                  style={{
                    fontFamily: f.mono ? theme.mono : theme.font,
                    fontSize: 24,
                    fontWeight: 600,
                    color: C.supply,
                  }}
                >
                  {f.label}
                </span>
              </div>
            ))}
          </div>

          <span style={{ fontSize: 44, color: C.indigo }}>→</span>

          {/* Pricing service: computa o token âmbar */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              padding: 30,
              borderRadius: 22,
              background: C.card,
              ...neonBox(C.indigo, 0.8),
            }}
          >
            <HeroToken size={84} glyph={<FiDollarSign />} delay={10} />
            <span
              style={{
                fontFamily: theme.font,
                fontSize: 24,
                fontWeight: 700,
                color: C.indigo,
                textAlign: 'center',
              }}
            >
              {t.terms.engine}
            </span>
          </div>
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
