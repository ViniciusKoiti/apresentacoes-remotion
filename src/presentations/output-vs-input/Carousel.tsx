import { z } from 'zod';
import { AbsoluteFill } from 'remotion';
import { LOCALES, type Locale } from '../../lib';
import { theme } from './theme';
import { Slide1Hook } from './slides/Slide1Hook';
import { Slide2Twist } from './slides/Slide2Twist';
import { Slide3Input } from './slides/Slide3Input';
import { Slide4Output } from './slides/Slide4Output';
import { Slide5Table } from './slides/Slide5Table';
import { Slide6Cut } from './slides/Slide6Cut';
import { Slide7Outro } from './slides/Slide7Outro';

/**
 * Carrossel-PDF do Dia 1 — peça irmã do OutputVsInputVideo. MESMO conceito
 * (output custa ~5× input), ângulo deslocado para o prático/salvável (slide 6 =
 * coração). UMA composição dirigida por prop `slide` (0–6); cada slide é
 * estático e o still é capturado num frame já assentado (~60).
 *
 * Render (PT-only — a série é LinkedIn-first PT-BR, sem i18n):
 *   npm run render:carousel -- OutputVsInputCarousel carrossel-output-vs-input 7 pt
 *
 * `locale` existe no schema só por compatibilidade com scripts/render-carousel.sh
 * (que sempre injeta locale). As strings são estáticas (STRINGS), então o locale
 * não altera a renderização — por isso renderizamos apenas `pt`.
 */
export const SLIDES = [
  Slide1Hook,
  Slide2Twist,
  Slide3Input,
  Slide4Output,
  Slide5Table,
  Slide6Cut,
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

export const OutputVsInputCarousel: React.FC<Props> = ({ slide = 0 }) => {
  const Slide = SLIDES[slide] ?? SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <Slide />
    </AbsoluteFill>
  );
};
