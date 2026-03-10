import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type Locale = 'br' | 'en' | 'es';

type Translations = Record<string, Record<string, string>>;

// Importa todos os idiomas
import pt from './pt';
import en from './en';
import es from './es';

const all: Record<Locale, Translations> = { br: pt, en, es };

interface I18nCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (ns: string, key: string) => string;
}

const Ctx = createContext<I18nCtx | undefined>(undefined);

const KEY = 'oriento_lang';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const p = new URLSearchParams(window.location.search).get('lang') as Locale;
    if (p && ['br', 'en', 'es'].includes(p)) return p;
    const s = localStorage.getItem(KEY) as Locale;
    if (s && ['br', 'en', 'es'].includes(s)) return s;
    return 'br';
  });

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem(KEY, l);
    const url = new URL(window.location.href);
    if (l === 'br') url.searchParams.delete('lang');
    else url.searchParams.set('lang', l);
    window.history.replaceState({}, '', url.toString());
  }, []);

  const t = useCallback(
    (ns: string, key: string): string => {
      return all[locale]?.[ns]?.[key] ?? all['br']?.[ns]?.[key] ?? `[${ns}.${key}]`;
    },
    [locale],
  );

  return <Ctx.Provider value={{ locale, setLocale, t }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useI18n fora de I18nProvider');
  return ctx;
}

export function useT(ns: string) {
  const { t, locale } = useI18n();
  const boundT = useCallback((key: string) => t(ns, key), [t, ns]);
  return { t: boundT, locale };
}
