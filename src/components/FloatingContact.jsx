import React from 'react';
import { Phone } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';

const CONTACT_PHONE = '+91 8679280439';
const WHATSAPP_NO = '+91 9044629110';

const FloatingContact = () => {
  const { t } = useTranslation();
  const phoneNumber = CONTACT_PHONE.replace(/\D/g, '');
  const whatsappNumber = WHATSAPP_NO.replace(/\D/g, '');

  const handleWhatsApp = () => {
    const message = encodeURIComponent(t('floatingContact.whatsappMessage'));

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="fixed bottom-6 right-5 z-[9999] flex flex-col gap-3">
      <a
        href={`tel:+${phoneNumber}`}
        aria-label={t('floatingContact.callAria')}
        title={t('floatingContact.callTitle')}
        className="flex h-14 w-14 items-center justify-center rounded-full
        bg-blue-600 text-white shadow-lg transition-all duration-300
        hover:scale-110 hover:bg-blue-700"
      >
        <Phone size={25} />
      </a>

      <button
        type="button"
        onClick={handleWhatsApp}
        aria-label={t('floatingContact.whatsappAria')}
        title={t('floatingContact.whatsappTitle')}
        className="flex h-14 w-14 items-center justify-center rounded-full
        bg-[#25D366] text-white shadow-lg transition-all duration-300
        hover:scale-110 hover:bg-[#1ebe5d]"
      >
        <svg
          viewBox="0 0 32 32"
          width="29"
          height="29"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.04 2.67A13.26 13.26 0 0 0 4.6 22.64L2.67 29.33l6.85-1.8a13.28 13.28 0 1 0 6.52-24.86Zm0 24.14a10.95 10.95 0 0 1-5.58-1.53l-.4-.24-4.07 1.07 1.09-3.97-.26-.41a10.94 10.94 0 1 1 9.22 5.08Zm6.01-8.2c-.33-.17-1.94-.96-2.24-1.07-.3-.11-.52-.17-.74.17-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.17-1.4-.52-2.66-1.65-.98-.87-1.64-1.94-1.83-2.27-.19-.33-.02-.51.14-.68.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.06-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.12-1.14 2.73s1.17 3.17 1.33 3.39c.16.22 2.3 3.52 5.58 4.94.78.34 1.39.55 1.86.7.78.25 1.49.22 2.05.13.63-.09 1.94-.79 2.21-1.56.27-.77.27-1.43.19-1.56-.08-.14-.3-.22-.63-.38Z" />
        </svg>
      </button>
    </div>
  );
};

export default FloatingContact;
