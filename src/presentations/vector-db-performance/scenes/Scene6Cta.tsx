import { CtaScene } from '../../../lib';
import { useStrings } from '../i18n';
import { theme } from '../theme';

/**
 * Beat final de engajamento: pergunta de dois lados pra puxar comentário.
 * Nos últimos frames tudo apaga para o fundo puro — quando o Reel loopa,
 * a emenda com o frame 0 (badge surgindo no escuro) fica invisível.
 * Layout/fade padronizados em <CtaScene> (lib).
 */
export const Scene6Cta: React.FC = () => {
  const t = useStrings();
  return (
    <CtaScene
      question={t.scene6.question}
      cta={t.scene6.cta}
      ctaColor={theme.colors.recall}
    />
  );
};
