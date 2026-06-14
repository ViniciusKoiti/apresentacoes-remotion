import { z } from 'zod';

/**
 * Idiomas suportados pelas apresentações.
 *
 * Ordem = prioridade de produção (PT é a fonte canônica; EN e ES são traduções
 * revisadas). Para adicionar um idioma, inclua o código aqui e estenda os
 * dicionários `i18n.ts` de cada apresentação — o TypeScript aponta o que falta.
 */
export const LOCALES = ['pt', 'en', 'es'] as const;

export type Locale = (typeof LOCALES)[number];

/** Idioma canônico — fonte da verdade do roteiro, fallback quando uma chave falta. */
export const DEFAULT_LOCALE: Locale = 'pt';

/**
 * Schema Zod do `locale` para `<Composition schema>`. Expõe um dropdown de
 * idioma no painel de props do Remotion Studio — troca ao vivo, sem recompilar.
 *
 * @example
 * <Composition
 *   schema={localeSchema}
 *   defaultProps={{ locale: DEFAULT_LOCALE }}
 *   // ...
 * />
 */
export const localeSchema = z.object({
  locale: z.enum(LOCALES),
});

export type LocaleProps = z.infer<typeof localeSchema>;

/** Nome legível de cada idioma — para UIs, logs e nomes de arquivo. */
export const LOCALE_LABEL: Record<Locale, string> = {
  pt: 'Português',
  en: 'English',
  es: 'Español',
};

/**
 * Tag BCP-47 de cada idioma — para `Intl`/`toLocaleString` (formatação de
 * números muda por região: `1.000.000` em PT/ES vs `1,000,000` em EN).
 */
export const INTL_LOCALE: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
};
