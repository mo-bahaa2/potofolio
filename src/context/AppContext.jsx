"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { translations } from "../data/translations";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Best UX defaults: Arabic (RTL) + Dark Mode
  const [lang, setLangState] = useState("ar");
  const [theme, setThemeState] = useState("dark");
  const [hydrated, setHydrated] = useState(false);

  const applyPreferences = useCallback((nextLang, nextTheme) => {
    const root = document.documentElement;
    root.lang = nextLang;
    root.dir = nextLang === "ar" ? "rtl" : "ltr";

    if (nextTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, []);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("portfolio_lang");
      const savedTheme = localStorage.getItem("portfolio_theme");

      const initialLang = savedLang === "en" || savedLang === "ar" ? savedLang : "ar";
      const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

      setLangState(initialLang);
      setThemeState(initialTheme);
      applyPreferences(initialLang, initialTheme);
    } catch {
      applyPreferences("ar", "dark");
    }
    setHydrated(true);
  }, [applyPreferences]);

  const setLang = useCallback(
    (nextLang) => {
      setLangState(nextLang);
      applyPreferences(nextLang, theme);
      try {
        localStorage.setItem("portfolio_lang", nextLang);
      } catch {}
    },
    [applyPreferences, theme]
  );

  const toggleLang = useCallback(() => {
    setLang(lang === "ar" ? "en" : "ar");
  }, [lang, setLang]);

  const setTheme = useCallback(
    (nextTheme) => {
      setThemeState(nextTheme);
      applyPreferences(lang, nextTheme);
      try {
        localStorage.setItem("portfolio_theme", nextTheme);
      } catch {}
    },
    [applyPreferences, lang]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const value = {
    lang,
    isAr: lang === "ar",
    setLang,
    toggleLang,
    theme,
    isDark: theme === "dark",
    setTheme,
    toggleTheme,
    hydrated,
    t: translations[lang] || translations.ar,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
