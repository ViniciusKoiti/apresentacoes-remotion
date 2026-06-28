import { z } from 'zod';
import { AbsoluteFill } from 'remotion';
import {
  LocaleProvider,
  DEFAULT_LOCALE,
  LOCALES,
  type Locale,
} from '../../lib';
import { dictionaries } from './i18n';
import { theme } from './theme';
import { Slide1Hook } from './slides/Slide1Hook';
import { Slide2Edge } from './slides/Slide2Edge';
import { Slide3Queue } from './slides/Slide3Queue';
import { Slide4Draw } from './slides/Slide4Draw';
import { Slide5Lock } from './slides/Slide5Lock';
import { Slide6Pipeline } from './slides/Slide6Pipeline';
import { Slide7Outro } from './slides/Slide7Outro';

/**
 * Carrossel-PDF irmão do TicketSalesVideo (série Copa). MESMO domínio (venda de
 * ingresso de alta demanda), mesmo ator (o token-pedido <HeroToken> âmbar→verde)
 * e mesmas âncoras BR — mas o ângulo VIRA a câmera para o ENGENHEIRO: "como se
 * CONSTRÓI o sistema de alta demanda" (build sheet), deslocado do vídeo que conta
 * o fluxo. O slide 6 (coração) é o pipeline ponta a ponta com idempotência no
 * pagamento — artefato salvável pro dev, com gancho de lock+TTL no vídeo.
 *
 * UMA composição dirigida por prop: `slide` (0–6) escolhe o slide, `locale` o
 * idioma (i18n real PT/EN/ES — reusa o dicionário do vídeo, sem fork). Cada slide
 * é estático; o still é capturado num frame já assentado (~60).
 *
 *   npm run render:carousel -- TicketSalesCarousel carrossel-ticket-sales 7 pt en es
 */
export const SLIDES = [
  Slide1Hook,
  Slide2Edge,
  Slide3Queue,
  Slide4Draw,
  Slide5Lock,
  Slide6Pipeline,
  Slide7Outro,
] as const;

export const carouselSchema = z.object({
  slide: z
    .number()
    .int()
    .min(0)
    .max(SLIDES.length - 1),
  locale: z.enum(LOCALES),
});

interface Props {
  slide?: number;
  locale?: Locale;
}

export const TicketSalesCarousel: React.FC<Props> = ({
  slide = 0,
  locale = DEFAULT_LOCALE,
}) => {
  const Slide = SLIDES[slide] ?? SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <LocaleProvider locale={locale} dictionaries={dictionaries}>
        <Slide />
      </LocaleProvider>
    </AbsoluteFill>
  );
};
