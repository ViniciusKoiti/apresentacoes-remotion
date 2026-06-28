import { FiArrowDown } from 'react-icons/fi';
import { CtaScene } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * Beat final: pergunta de dois lados defensáveis (mercado justo × exploração)
 * pra puxar comentário. Nos últimos ~12 frames tudo apaga pro fundo puro — a
 * emenda do loop do Reel fica invisível. Layout/fade padronizados em <CtaScene>.
 */
export const Scene6Cta: React.FC = () => {
  const t = useStrings();
  return (
    <CtaScene
      question={t.s6.cta}
      cta={t.s6.comment}
      ctaIcon={<FiArrowDown />}
      ctaColor={theme.colors.hero}
      fadeOutAt={108}
    />
  );
};
