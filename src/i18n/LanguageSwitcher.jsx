import { useTranslation } from './useTranslation';

const LanguageSwitcher = ({ className = '' }) => {
  const { language, setLanguage } = useTranslation();

  return (
    <div
      className={`inline-flex items-center rounded-md border border-gray-200 bg-white p-0.5 text-xs font-semibold shadow-sm ${className}`}
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`rounded px-2.5 py-1.5 transition ${
          language === 'en'
            ? 'bg-primary text-white'
            : 'text-gray-600 hover:bg-gray-50'
        }`}
        aria-pressed={language === 'en'}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => setLanguage('hi')}
        className={`rounded px-2.5 py-1.5 transition ${
          language === 'hi'
            ? 'bg-primary text-white'
            : 'text-gray-600 hover:bg-gray-50'
        }`}
        aria-pressed={language === 'hi'}
      >
        हिंदी
      </button>
    </div>
  );
};

export default LanguageSwitcher;
