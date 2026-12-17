"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, translations } from "@/lib/i18n";
import { getActiveProjectConfig } from "@/lib/project-config";

interface LangContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations["ru"]) => string;
}

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LangProvider({ children }: { children: React.ReactNode }) {
  // Default UI language: English (international audience); saved preference wins.
  const [lang, setLangState] = useState<Language>("en");

  // Spec 006 FR-009: keep <html lang> in sync with the active UI locale
  // (client-side; no [lang] routing — rejected in the 004 review).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    // Spec 005 FR-011: single storage key — legacy "undrlla_lang" removed.
    const saved = localStorage.getItem("app_lang") as Language | null;
    const allowed = getActiveProjectConfig().supportedLocales ?? ["ru", "en"];
    if (saved && allowed.includes(saved)) {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("app_lang", newLang);
  };

  const t = (key: keyof typeof translations["ru"]): string => {
    return (
      translations[lang]?.[key] ||
      translations["en"]?.[key] ||
      translations["ru"]?.[key] ||
      key
    );
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const context = useContext(LangContext);
  if (!context) {
    // Fallback if rendered outside provider
    return {
      lang: "en" as Language,
      setLang: () => {},
      t: (key: keyof typeof translations["ru"]) =>
        translations["en"]?.[key] || translations["ru"]?.[key] || key,
    };
  }
  return context;
}
