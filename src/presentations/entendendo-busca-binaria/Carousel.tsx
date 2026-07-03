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
import { Slide2Twist } from './slides/Slide2Twist';
import { Slide3Mechanic } from './slides/Slide3Mechanic';
import { Slide4Invariant } from './slides/Slide4Invariant';
import { Slide5Math } from './slides/Slide5Math';
import { Slide6Heart } from './slides/Slide6Heart';
import { Slide7Outro } from './slides/Slide7Outro';

/**
 * Carrossel-PDF irmão do Cap 1 (Busca Binária) — peça de LinkedIn (4:5). MESMO
 * ator (`root`) e dado (a playlist, agora ORDENADA), ângulo deslocado para a
 * ENGENHARIA (o "como funciona por dentro" + gotchas de implementação — slide 6
 * = coração). UMA composição dirigida por prop `slide` (0–6) + `locale`; cada
 * slide é estático (still capturado num frame assentado). i18n COMPARTILHADO com
 * o Reel (mesmo `i18n.ts`, bloco `carousel` — sem fork).
 *
 * Render (pt en es):
 *   npm run render:carousel -- EntendendoBuscaBinariaCarousel carrossel-cap01-busca-binaria 7 pt en es
 */
export const SLIDES = [
  Slide1Hook,
  Slide2Twist,
  Slide3Mechanic,
  Slide4Invariant,
  Slide5Math,
  Slide6Heart,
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

export const EntendendoBuscaBinariaCarousel: React.FC<Props> = ({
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
