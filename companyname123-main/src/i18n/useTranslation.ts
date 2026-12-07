import { useLocale } from './useLocale';
import type { Locale } from './useLocale';
import type { Translations } from './translations/types';

// Each language is its own chunk, so visitors only download the one they use.
const loaders: Record<Locale, () => Promise<{ default: Translations }>> = {
  en: () => import('./translations/en'),
  ar: () => import('./translations/ar'),
};

const loaded: Partial<Record<Locale, Translations>> = {};
const pending: Partial<Record<Locale, Promise<Translations>>> = {};

/** Start (or reuse) the download of a language's strings. */
export function loadTranslations(locale: Locale): Promise<Translations> {
  if (!pending[locale]) {
    pending[locale] = loaders[locale]().then(
      (m) => (loaded[locale] = m.default),
      (err) => {
        delete pending[locale]; // let the next render retry
        throw err;
      },
    );
  }
  return pending[locale]!;
}

/** The locale implied by a URL path (`/ar` and `/ar/...` are Arabic). */
export function localeFromPath(pathname: string): Locale {
  return pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';
}

export function useTranslation() {
  const { locale, isRTL, dir } = useLocale();
  const t = loaded[locale];
  // Suspend until this language's strings arrive (nearest <Suspense> shows its fallback).
  if (!t) throw loadTranslations(locale);
  return { t, locale, isRTL, dir };
}
