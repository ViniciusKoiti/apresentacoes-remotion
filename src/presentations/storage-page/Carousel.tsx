import { z } from 'zod';
import { AbsoluteFill } from 'remotion';
import {
  LocaleProvider,
  DEFAULT_LOCALE,
  LOCALES,
  type Locale,
} from '../../lib';
import { strings } from './i18n';
import { theme } from './theme';
import { Slide1Hook } from './slides/Slide1Hook';
import { Slide2ReadBlock } from './slides/Slide2ReadBlock';
import { Slide3Anatomy } from './slides/Slide3Anatomy';
import { Slide4Heap } from './slides/Slide4Heap';
import { Slide5Ctid } from './slides/Slide5Ctid';
import { Slide6Index } from './slides/Slide6Index';
import { Slide7Outro } from './slides/Slide7Outro';

/**
 * Carrossel-PDF do Dia 1 — "Seu dado mora numa página de 8 KB".
 *
 * UMA composição dirigida por prop: `slide` (0–6) escolhe qual slide desenhar,
 * `locale` o idioma. Cada slide é estático (o still é capturado num frame já
 * assentado). Exportar 1 PNG por slide × idioma:
 *
 *   npx remotion still src/index.ts StoragePageCarousel \
 *     out/<locale>/carrossel-dia-01/slide-<N>.png \
 *     --frame=60 --props='{"slide":<N-1>,"locale":"<locale>"}' \
 *     --browser-executable=/usr/bin/chromium-browser
 *
 * (Loop por slide×idioma + montagem do PDF: scripts/render-carousel.sh.)
 * Reusa o MESMO dicionário e o MESMO ator (<StoragePage>) do Reel D2 — um
 * conceito, várias peças, sem fork de strings.
 */
export const SLIDES = [
  Slide1Hook,
  Slide2ReadBlock,
  Slide3Anatomy,
  Slide4Heap,
  Slide5Ctid,
  Slide6Index,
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

export const StoragePageCarousel: React.FC<Props> = ({
  slide = 0,
  locale = DEFAULT_LOCALE,
}) => {
  const Slide = SLIDES[slide] ?? SLIDES[0];
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      <LocaleProvider locale={locale} dictionaries={strings}>
        <Slide />
      </LocaleProvider>
    </AbsoluteFill>
  );
};
