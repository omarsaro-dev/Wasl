"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { Language, TranslationContent, translations } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Language;
  dir: "ltr" | "rtl";
  t: TranslationContent;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  selectedService: string;
  setSelectedService: (service: string) => void;
  scrollToContactWithService: (serviceName: string) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const LANG_STORAGE_KEY = "wasl-lang";
const LANG_EVENT_NAME = "wasl-lang-change";

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT_NAME, callback);
  };
}

function getLangSnapshot(): Language {
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  return saved === "ar" ? "ar" : "en";
}

function getLangServerSnapshot(): Language {
  return "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );
  const [selectedService, setSelectedService] = useState<string>("");

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((nextLang: Language) => {
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    window.dispatchEvent(new Event(LANG_EVENT_NAME));
    setSelectedService("");
  }, []);

  const toggleLang = useCallback(() => {
    const nextLang: Language = getLangSnapshot() === "en" ? "ar" : "en";
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    window.dispatchEvent(new Event(LANG_EVENT_NAME));
    setSelectedService("");
  }, []);

  const scrollToContactWithService = useCallback((serviceName: string) => {
    setSelectedService(serviceName);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      t: translations[lang],
      setLang,
      toggleLang,
      selectedService,
      setSelectedService,
      scrollToContactWithService,
    }),
    [
      lang,
      dir,
      setLang,
      toggleLang,
      selectedService,
      scrollToContactWithService,
    ]
  );

  return (
    <LanguageContext.Provider value={value}>
      <div
        dir={dir}
        className={
          lang === "ar"
            ? "font-arabic selection:bg-[#19C3B1]/20 selection:text-[#0B1F3A]"
            : "font-sans selection:bg-[#19C3B1]/20 selection:text-[#0B1F3A]"
        }
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
