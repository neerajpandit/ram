import { useLanguage } from './LanguageContext';

export const useTranslation = () => {
  const { language, setLanguage, t } = useLanguage();
  return { language, setLanguage, t };
};
