import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem("edusmart_lang") || "en";
  });

  const setLanguage = (newLang) => {
    const lang = newLang === "Français" || newLang === "fr" ? "fr" : "en";
    setLanguageState(lang);
    localStorage.setItem("edusmart_lang", lang);
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Deep getter helper: t('landing.ctaPrimary')
  const t = (path, params = {}) => {
    const keys = path.split(".");
    let current = translations[language];

    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        // Fallback to English if key missing
        let fallback = translations["en"];
        for (const fKey of keys) {
          if (fallback && fallback[fKey] !== undefined) {
            fallback = fallback[fKey];
          } else {
            return path;
          }
        }
        current = fallback;
        break;
      }
    }

    if (typeof current === "string") {
      let text = current;
      for (const [pKey, pVal] of Object.entries(params)) {
        text = text.replace(new RegExp(`{${pKey}}`, "g"), pVal);
      }
      return text;
    }

    return current || path;
  };

  const isFrench = language === "fr";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isFrench }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
