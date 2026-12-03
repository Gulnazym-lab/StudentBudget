import { useCallback, useMemo } from 'react';
import type { Language } from '../types';
import en, { type TranslationKey } from './en';
import ru from './ru';
import kk from './kk';

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'kk', label: 'Қазақша' },
];

const dictionaries: Record<Language, Record<TranslationKey, string>> = {
  en,
  ru: ru as Record<TranslationKey, string>,
  kk: kk as Record<TranslationKey, string>,
};

const HTML_LANG: Record<Language, string> = { en: 'en', ru: 'ru', kk: 'kk' };

export function setDocumentLanguage(language: Language) {
  document.documentElement.lang = HTML_LANG[language];
}

export function useI18n(language: Language) {
  const setLanguage = useCallback((next: Language) => {
    setDocumentLanguage(next);
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => {
      const dict = dictionaries[language] ?? dictionaries.en;
      let text: string = dict[key] ?? (en as Record<TranslationKey, string>)[key] ?? key;
      if (params) {
        for (const [name, value] of Object.entries(params)) {
          text = text.split(`{${name}}`).join(String(value));
        }
      }
      return text;
    },
    [language]
  );

  return useMemo(() => ({ t, setLanguage, language }), [t, setLanguage, language]);
}

export type { TranslationKey };
