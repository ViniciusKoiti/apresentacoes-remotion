import { CtaScene } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * Fecho de série + engajamento (diretrizes 4 e 5): pergunta de dois lados
 * (autovacuum × fillfactor na mão) e fade pro fundo pro loop do Reel ficar
 * invisível. O gancho pro "próximo andar" (como o banco ACHA) vai na legenda.
 */
export const Scene7Cta: React.FC = () => {
  const t = useStrings();
  return (
    <CtaScene
      question={t.cta.question}
      cta={t.cta.cta}
      ctaColor={theme.colors.hit}
      fitWidth={940}
      fadeOutAt={70}
    />
  );
};
