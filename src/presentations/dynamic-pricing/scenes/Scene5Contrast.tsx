import { FiTag, FiTrendingUp } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  BarChart,
  FocusGroup,
  Focusable,
  neonBox,
  SceneSlide,
} from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * Contraste: um preço FIXO sempre erra para um dos lados — baixo demais esgota
 * (e deixa dinheiro na mesa), alto demais deixa assento vazio. Só o ponto ótimo
 * (verde, o pico da cena anterior) rende o máximo. As barras mostram a forma do
 * contraste (sem números enganosos). O foco dirigido (Focusable roxo) fecha no
 * cambista: a sobra do preço errado vira lucro dele. Entra/sai em push.
 */
export const Scene5Contrast: React.FC = () => {
  const t = useStrings();

  return (
    <SceneSlide enter exitAt={102}>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.scalper]} />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 26,
          }}
        >
          <CaptionText
            text={t.s5.title}
            size="title"
            delayIn={4}
            fitWidth={940}
          />

          <BarChart
            width={820}
            height={300}
            showValues={false}
            delay={14}
            stagger={10}
            labelSize={24}
            bars={[
              { label: t.s5.tooLow, value: 64, color: theme.colors.supply },
              { label: t.s4.peak, value: 100, color: theme.colors.peak },
              { label: t.s5.tooHigh, value: 58, color: theme.colors.demand },
            ]}
          />

          <FocusGroup
            accent={theme.colors.scalper}
            schedule={[{ id: 'scalper', from: 64, to: 120 }]}
          >
            <Focusable id="scalper" radius={16}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '16px 26px',
                  borderRadius: 16,
                  background: theme.colors.card,
                  ...neonBox(theme.colors.scalper, 0.7),
                }}
              >
                <span
                  style={{
                    fontSize: 38,
                    display: 'inline-flex',
                    color: theme.colors.hero,
                  }}
                >
                  <FiTag />
                </span>
                <span style={{ fontSize: 34, color: theme.colors.scalper }}>
                  →
                </span>
                <span
                  style={{
                    fontSize: 38,
                    display: 'inline-flex',
                    color: theme.colors.scalper,
                  }}
                >
                  <FiTrendingUp />
                </span>
                <CaptionText
                  text={t.s5.scalper}
                  size="body"
                  delayIn={70}
                  fitWidth={520}
                  color={theme.colors.scalper}
                />
              </div>
            </Focusable>
          </FocusGroup>
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
