import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import detectBrowserLanguage from "detect-browser-language";

/**
 * Available languages (EN / FR only)
 */
export const availableLangs = [
  { code: "en", name: "English" },
  { code: "fr", name: "Français" },
  { code: "es", name: "Español" },
] as const;

export type LangCode = typeof availableLangs[number]["code"];

/**
 * Load translations dynamically (Vite)
 */
const messages: Record<LangCode, any> = {} as Record<LangCode, any>;

const modules = import.meta.glob("../../locales/*.json", {
  eager: true,
}) as Record<string, { default: any }>;

/**
 * Attach translation files
 */
for (const lang of availableLangs) {
  const path = `../../locales/${lang.code}.json`;

  if (modules[path]) {
    messages[lang.code] = modules[path].default;
  } else {
    console.warn(`Missing translation file: ${lang.code}.json`);
  }
}

/**
 * Detect initial language
 * Priority:
 * 1. localStorage
 * 2. browser language
 * 3. default = EN
 */
const savedLocale = localStorage.getItem("lang") as LangCode | null;

let detected: LangCode | null = null;

try {
  const raw = detectBrowserLanguage();
  if (typeof raw === "string") {
    const normalized = raw.toLowerCase().split("-")[0];
    if (availableLangs.some(lang => lang.code === normalized)) {
      detected = normalized as LangCode;
    }
  }
} catch {
  detected = null;
}

const initialLocale: LangCode =
  savedLocale !== null && availableLangs.some(lang => lang.code === savedLocale)
    ? savedLocale
    : detected || "en";

/**
 * Init i18next
 */
i18n
  .use(initReactI18next)
  .init({
    resources: {
      ...availableLangs.reduce((acc, lang) => {
        acc[lang.code] = { translation: messages[lang.code] };
        return acc;
      }, {} as Record<string, { translation: any }>),
    },
    lng: initialLocale,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

/**
 * Helpers
 */
export const setLocale = (locale: LangCode) => {
  if (i18n.language !== locale) {
    i18n.changeLanguage(locale);
    localStorage.setItem("lang", locale);
  }
};

export const getCurrentLocale = (): LangCode => {
  return (i18n.language as LangCode) || "en";
};

export default i18n;
