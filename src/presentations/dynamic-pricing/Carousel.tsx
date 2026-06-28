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
import { Slide2Function } from './slides/Slide2Function';
import { Slide3Features } from './slides/Slide3Features';
import { Slide4Loop } from './slides/Slide4Loop';
import { Slide5Guardrails } from './slides/Slide5Guardrails';
import { Slide6Architecture } from './slides/Slide6Architecture';
import { Slide7Outro } from './slides/Slide7Outro';

/**
 * Carrossel-PDF irmão do DynamicPricingVideo (série Copa). MESMO conceito (preço
 * dinâmico), mesmo ator (o preço-herói <HeroToken> âmbar→verde) e mesmas âncoras
 * BR — mas o ângulo VIRA a câmera para o ENGENHEIRO: "como se CONSTRÓI o motor de
 * precificação dinâmica" (arquitetura + algoritmo), deslocado do vídeo que dá a
 * intuição. O slide 6 (coração) é o pipeline de arquitetura ponta a ponta —
 * artefato salvável pro dev, com gancho de lock+TTL no TicketSalesVideo.
 *
 * UMA composição dirigida por prop: `slide` (0–6) escolhe o slide, `locale` o
 * idioma (i18n real PT/EN/ES — reusa o dicionário do vídeo, sem fork). Cada slide
 * é estático; o still é capturado num frame já assentado (~60).
 *
 *   npm run render:carousel -- DynamicPricingCarousel carrossel-dynamic-pricing 7 pt en es
 */
export const SLIDES = [
  Slide1Hook,
  Slide2Function,
  Slide3Features,
  Slide4Loop,
  Slide5Guardrails,
  Slide6Architecture,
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

export const DynamicPricingCarousel: React.FC<Props> = ({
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
