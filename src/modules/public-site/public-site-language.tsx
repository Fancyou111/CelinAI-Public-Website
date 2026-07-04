"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translate } from "@/i18n";
import type { AppLanguage } from "@/i18n";

type PublicLanguage = Extract<AppLanguage, "en-US" | "zh-CN">;
type TranslationValues = Record<string, string | number | boolean | null | undefined>;

type PublicSiteLanguageContextValue = {
  language: PublicLanguage;
  setLanguage: (language: PublicLanguage) => void;
  t: (key: string, values?: TranslationValues) => string;
};

const publicLanguageStorageKey = "celinai.public.language";
const defaultPublicLanguage: PublicLanguage = "en-US";
const publicLanguages: PublicLanguage[] = ["en-US", "zh-CN"];

const PublicSiteLanguageContext = createContext<PublicSiteLanguageContextValue>({
  language: defaultPublicLanguage,
  setLanguage: () => undefined,
  t: (key, values) => translate(key, values, defaultPublicLanguage),
});

function isPublicLanguage(value: string | null | undefined): value is PublicLanguage {
  return Boolean(value && publicLanguages.includes(value as PublicLanguage));
}

function getStoredPublicLanguage(): PublicLanguage {
  if (typeof window === "undefined") return defaultPublicLanguage;
  const stored = window.localStorage.getItem(publicLanguageStorageKey);
  return isPublicLanguage(stored) ? stored : defaultPublicLanguage;
}

function setStoredPublicLanguage(language: PublicLanguage) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(publicLanguageStorageKey, language);
}

export function PublicSiteLanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<PublicLanguage>(defaultPublicLanguage);

  useEffect(() => {
    setLanguageState(getStoredPublicLanguage());
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: PublicLanguage) => {
    setStoredPublicLanguage(nextLanguage);
    setLanguageState(nextLanguage);
  }, []);

  const t = useCallback((key: string, values?: TranslationValues) => translate(key, values, language), [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return <PublicSiteLanguageContext.Provider value={value}>{children}</PublicSiteLanguageContext.Provider>;
}

export function usePublicSiteTranslation() {
  return useContext(PublicSiteLanguageContext);
}

