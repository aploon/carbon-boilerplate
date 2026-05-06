import i18n from "./index";

/**
 * _e(key, fallback)
 * - key: translation key
 * - fallback: default text if missing
 */
export function _e(key: string, fallback?: string): string {
  if (!key) return fallback ?? "";

  const translated = i18n.t(key);

  // Si la clé n'existe pas encore dans le JSON
  if (translated === key) {
    return fallback ?? key;
  }

  return translated;
}
