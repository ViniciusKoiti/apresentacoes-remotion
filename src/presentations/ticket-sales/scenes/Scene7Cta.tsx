import { FiArrowDown } from 'react-icons/fi';
import { CtaScene } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * Beat final: pergunta de dois lados defensáveis (ordem de chegada × sorteio)
 * pra puxar comentário. Nos últimos ~12 frames tudo apaga pro fundo puro — a
 * emenda do loop do Reel fica invisível. Layout/fade padronizados em <CtaScene>.
 */
export const Scene7Cta: React.FC = () => {
  const t = useStrings();
  return (
    <CtaScene
      question={t.cta}
      cta={t.comment}
      ctaIcon={<FiArrowDown />}
      ctaColor={theme.colors.hero}
      fadeOutAt={78}
    />
  );
};
