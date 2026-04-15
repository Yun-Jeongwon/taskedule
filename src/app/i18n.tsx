import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "ko" | "en";
export type Localized<T> = {
  ko: T;
  en: T;
};

const STORAGE_KEY = "appLocale";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (ko: string, en: string) => string;
  pick: <T>(value: Localized<T>) => T;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "ko";
  }

  const savedLocale = window.localStorage.getItem(STORAGE_KEY);
  return savedLocale === "en" ? "en" : "ko";
}

export function localized<T>(ko: T, en: T): Localized<T> {
  return { ko, en };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale === "ko" ? "ko-KR" : "en";
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: (ko, en) => (locale === "ko" ? ko : en),
      pick: <T,>(value: Localized<T>) => (locale === "ko" ? value.ko : value.en),
    }),
    [locale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
