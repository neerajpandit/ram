import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import en from '../locales/en.json';
import hi from '../locales/hi.json';
import { translate } from './translate';

const STORAGE_KEY = 'ram_app_language';

const MESSAGES = { en, hi };

const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
});

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'hi' ? 'hi' : 'en';
  });

  const setLanguage = useCallback((nextLang) => {
    const lang = nextLang === 'hi' ? 'hi' : 'en';
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
  }, [language]);

  const messages = MESSAGES[language] || MESSAGES.en;

  const t = useCallback(
    (key, params) => translate(messages, key, params),
    [messages]
  );

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
