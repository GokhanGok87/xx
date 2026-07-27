"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Locale, translations } from "@/lib/i18n/translations";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyTranslation = Record<string, any>;

interface LanguageContextType {
  locale: Locale;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: AnyTranslation;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  const value = {
    locale,
    t: translations[locale] as AnyTranslation,
    setLocale,
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}