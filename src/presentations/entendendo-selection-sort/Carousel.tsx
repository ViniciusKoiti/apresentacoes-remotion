import { z } from 'zod';
import { AbsoluteFill } from 'remotion';
import { LOCALES, type Locale } from '../../lib';
import { theme } from './theme';
import { Slide1Hook } from './slides/Slide1Hook';
import { Slide2Thesis } from './slides/Slide2Thesis';
import { Slide3Mechanic } from './slides/Slide3Mechanic';
import { Slide4Cost } from './slides/Slide4Cost';
import { Slide5Heart } from './slides/Slide5Heart';
import { Slide6Question } from './slides/Slide6Question';
import { Slide7Outro } from './slides/Slide7Outro';

/**
 * Carrossel-PDF irmão do Cap 2 (Selection Sort) — peça de LinkedIn (4:5). MESMO
 * ator (`root`, `<Unit>`) e dado (o array-playlist), ângulo deslocado para a
 * ENGENHARIA (os gotchas de implementação — slide 5 = coração). UMA composição
 * dirigida por prop `slide` (0–6); cada slide é estático e o still é capturado
 * num frame já assentado (~60).
 *
 * PT-only (série LinkedIn-first PT-BR, sem i18n — como o `output-vs-input`). O
 * `locale` existe no schema só por compatibilidade com scripts/render-carousel.sh
 * (que sempre injeta locale); as strings são estáticas (`CAROUSEL_STRINGS`), logo
 * o locale não altera a renderização — por isso renderizamos apenas `pt`.
 *
 * Render:
 *   npm run render:carousel -- EntendendoSelectionSortCarousel carrossel-cap02-selection-sort 7 pt
 */
export const SLIDES = [
  Slide1Hook,
  Slide2Thesis,
  Slide3Mechanic,
  Slide4Cost,
  Slide5Heart,
  Slide6Question,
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

export const EntendendoSelectionSortCarousel: React.FC<Props> = ({
  slide = 0,
}) => {
  const Slide = SLIDES[slide] ?? SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <Slide />
    </AbsoluteFill>
  );
};
