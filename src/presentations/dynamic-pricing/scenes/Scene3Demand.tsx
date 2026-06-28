import { FiDollarSign } from 'react-icons/fi';
import {
  SceneLayout,
  SceneBackground,
  CaptionText,
  HeroToken,
  SceneSlide,
} from '../../../lib';
import { RevenueCurve } from '../components/RevenueCurve';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * A primeira lei do preço dinâmico: a curva de DEMANDA é decrescente — quanto
 * mais alto o preço (eixo X), menos compradores (eixo Y). O marcador âmbar (o
 * ator, o preço) varre a curva pra baixo: subir o preço expulsa compradores.
 * Mostra a FORMA, sem escala/números (risco 1). Entra em push (2→3); 3→4 é
 * corte seco (sem exit aqui).
 */
export const Scene3Demand: React.FC = () => {
  const t = useStrings();

  return (
    <SceneSlide enter>
      <SceneLayout bg="transparent" justify="center">
        <SceneBackground variant="grid" accents={[theme.colors.demand]} />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <HeroToken size={44} glyph={<FiDollarSign />} delay={6} />
            <CaptionText
              text={t.s3.title}
              size="title"
              delayIn={6}
              fitWidth={880}
            />
          </div>

          <RevenueCurve
            mode="demand"
            accent={theme.colors.demand}
            axisX={t.s3.axisPrice}
            axisY={t.s3.axisBuyers}
            delay={10}
            width={880}
            height={520}
            marker={{
              sweep: true,
              settleX: 0.72,
              color: theme.colors.hero,
              sweepStart: 60,
              settleAt: 130,
            }}
          />
        </div>
      </SceneLayout>
    </SceneSlide>
  );
};
