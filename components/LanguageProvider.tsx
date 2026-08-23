"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALES,
  t as dictionary,
  type Locale,
} from "@/lib/i18n/translations";

const STORAGE_KEY = "contagem:idioma";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof dictionary)[Locale];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Troca o idioma da interface no cliente (não muda a URL). O conteúdo
 * indexado pelo Google continua em português nas rotas, essa troca é
 * pensada pra visitantes internacionais que já estão no site.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved && LOCALES.includes(saved)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocaleState(saved);
        document.documentElement.lang =
          saved === "pt" ? "pt-BR" : saved === "en" ? "en" : "es";
      }
    } catch {
      // localStorage indisponível (ex: modo privado), mantém o padrão pt
    }
  }, []);

  function setLocale(next: Locale) {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignora falha de storage
    }
    document.documentElement.lang =
      next === "pt" ? "pt-BR" : next === "en" ? "en" : "es";
  }

  return (
    <LanguageContext.Provider
      value={{ locale, setLocale, t: dictionary[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage precisa estar dentro de <LanguageProvider>");
  }
  return ctx;
}
