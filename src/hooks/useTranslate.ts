import { useTranslation } from 'react-i18next';

export function useTranslate() {
  const { t } = useTranslation();

  const translate = (key: string, defaultValue: string | null = null) => {
    const translation = t(key);
    if (translation === key && defaultValue) {
      return defaultValue;
    }
    return translation;
  };

  return translate;
}