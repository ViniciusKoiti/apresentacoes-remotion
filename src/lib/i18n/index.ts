// i18n kit — infra compartilhada para gerar apresentações em vários idiomas.
//
// Padrão de uso numa apresentação:
//   1. `i18n.ts`     → define os dicionários e exporta `useStrings` (defineStrings)
//   2. `Composition` → recebe `locale` via schema/defaultProps e embrulha as
//                      cenas em <LocaleProvider locale dictionaries>
//   3. cenas         → `const t = useStrings()` e usam <FitText> nos textos
//                      de largura fixa para caber em qualquer idioma.

export {
  LOCALES,
  DEFAULT_LOCALE,
  localeSchema,
  LOCALE_LABEL,
  INTL_LOCALE,
} from './locale';
export type { Locale, LocaleProps } from './locale';

export { LocaleProvider, useLocale, defineStrings } from './LocaleProvider';

export { FitText } from './FitText';
