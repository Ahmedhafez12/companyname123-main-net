import { createContext, useContext } from 'react';

export type Locale = 'en' | 'ar';
export type Dir = 'ltr' | 'rtl';

export interface LocaleContextValue {
  locale: Locale;
  dir: Dir;
  isRTL: boolean;
  basePath: string;
  localePath: (path: string) => string;
  switchLocale: () => void;
}

export const LocaleContext = createContext<LocaleContextValue | null>(null);

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within a LocaleProvider');
  return ctx;
}
