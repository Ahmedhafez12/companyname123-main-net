import React, { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LocaleContext, type Dir, type Locale, type LocaleContextValue } from './useLocale';
import { loadTranslations, localeFromPath } from './useTranslation';

function stripLocalePrefix(pathname: string): string {
  if (pathname === '/ar' || pathname.startsWith('/ar/')) {
    return pathname.replace(/^\/ar/, '') || '/';
  }
  return pathname;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const locale: Locale = localeFromPath(location.pathname);
  const dir: Dir = locale === 'ar' ? 'rtl' : 'ltr';
  const isRTL = locale === 'ar';
  const basePath = stripLocalePrefix(location.pathname);

  const value = useMemo<LocaleContextValue>(() => ({
    locale,
    dir,
    isRTL,
    basePath,
    localePath: (path: string) => locale === 'ar' ? `/ar${path === '/' ? '' : path}` : path,
    switchLocale: () => {
      const newPath = locale === 'ar'
        ? basePath
        : `/ar${basePath === '/' ? '' : basePath}`;
      // Fetch the other language first so the switch doesn't flash a loader.
      const go = () => navigate(newPath);
      loadTranslations(locale === 'ar' ? 'en' : 'ar').then(go, go);
    },
  }), [locale, dir, isRTL, basePath, navigate]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
