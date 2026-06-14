import { CtaScene } from '../../../lib';
import { theme } from '../theme';

/**
 * Beat final de engajamento (diretriz 5): pergunta de dois lados defensáveis
 * pra puxar comentário. Nos últimos frames tudo apaga pro fundo puro — quando
 * o Reel loopa, a emenda com o frame 0 fica invisível.
 * Layout/fade padronizados em <CtaScene> (lib).
 */
export const Scene6Conclusion: React.FC = () => (
  <CtaScene
    question="Comece no pgvector ou já vai de dedicado?"
    cta="Comenta seu caso 👇"
    ctaColor={theme.colors.warn}
    size="headline"
    fitWidth={940}
    fadeOutAt={104}
    fadeDuration={14}
  />
);
