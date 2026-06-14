import React, { createContext, useContext, useMemo } from 'react';
import { DEFAULT_LOCALE, type Locale } from './locale';

/**
 * Valor interno do contexto: idioma ativo + dicionário já resolvido para esse
 * idioma. O dicionário é `unknown` aqui — cada apresentação recupera o tipo
 * concreto via o hook gerado por {@link defineStrings}.
 */
interface LocaleContextValue {
  locale: Locale;
  dict: unknown;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

interface LocaleProviderProps<T> {
  /** Idioma ativo — vem do `inputProps`/`defaultProps` da `<Composition>`. */
  locale: Locale;
  /** Dicionários da apresentação, um por idioma. */
  dictionaries: Record<Locale, T>;
  children: React.ReactNode;
}

/**
 * Embrulha as cenas e resolve o dicionário do idioma ativo (com fallback para
 * {@link DEFAULT_LOCALE} se a chave faltar). Fica no topo da composição, dentro
 * do `<AbsoluteFill>` principal.
 *
 * Use o hook tipado de {@link defineStrings} nas cenas — não consuma o contexto
 * diretamente.
 *
 * @example
 * <AbsoluteFill>
 *   <LocaleProvider locale={locale} dictionaries={dictionaries}>
 *     <SequenceBuilder scenes={SCENES} fps={30} />
 *   </LocaleProvider>
 * </AbsoluteFill>
 */
export function LocaleProvider<T>({
  locale,
  dictionaries,
  children,
}: LocaleProviderProps<T>) {
  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dict: dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE],
    }),
    [locale, dictionaries],
  );
  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

function useLocaleContext(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error(
      'Hook de i18n usado fora de <LocaleProvider>. Embrulhe a composição com <LocaleProvider locale={locale} dictionaries={dictionaries}>.',
    );
  }
  return ctx;
}

/** Idioma ativo — útil para escolher fonte, formatar números ou ramificar layout. */
export function useLocale(): Locale {
  return useLocaleContext().locale;
}

/**
 * Liga os dicionários de uma apresentação ao contexto e devolve um hook
 * `useStrings()` totalmente tipado para as cenas, sem repetir o tipo.
 *
 * @example
 * // src/presentations/db-internals/i18n.ts
 * const dictionaries = {
 *   pt: { atomicity: 'tudo ou nada' },
 *   en: { atomicity: 'all or nothing' },
 *   es: { atomicity: 'todo o nada' },
 * } as const;
 *
 * export const { dictionaries: strings, useStrings } = defineStrings(dictionaries);
 *
 * // numa cena:
 * const t = useStrings();   // t.atomicity tipado
 */
export function defineStrings<T>(dictionaries: Record<Locale, T>) {
  const useStrings = (): T => useLocaleContext().dict as T;
  return { dictionaries, useStrings };
}
