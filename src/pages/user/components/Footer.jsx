import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useNavItems } from './Navbar';
import { useTranslation } from '../../../i18n/useTranslation';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const NAV_ITEMS = useNavItems();

  const handleNavigation = (sectionId) => {
    if (sectionId === 'join') {
      navigate('/join-as-member');
      return;
    }

    if (location.pathname !== '/landingpage') {
      navigate(`/landingpage#${sectionId}`);
      return;
    }

    const section = document.getElementById(sectionId);

    if (!section) return;

    const navbarHeight = 76;
    const sectionPosition =
      section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: sectionPosition - navbarHeight,
      behavior: 'smooth',
    });
  };

  const handleContact = () => {
    handleNavigation('contact');
  };

  return (
    <footer
      id="footer"
      className="ram-section scroll-mt-[76px] bg-[#64132a] px-5 py-14 text-white md:px-10"
    >
      <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/party-logo.webp"
              alt={t('footer.logoAlt')}
              className="h-12 w-16 rounded bg-white object-contain p-1"
            />

            <h2 className="text-xl font-black">{t('footer.brandTitle')}</h2>
          </div>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
            {t('footer.tagline')}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-extrabold text-[#efbd62]">
            {t('footer.importantLinks')}
          </h3>

          <div className="flex flex-col items-start gap-3 text-sm text-white/80">
            {NAV_ITEMS.slice(0, 5).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigation(item.id)}
                className="transition hover:text-[#efbd62]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-extrabold text-[#efbd62]">
            {t('footer.contactHeading')}
          </h3>

          <p className="text-sm leading-7 text-white/80">
            {t('footer.orgLine')}
            <br />
            {t('footer.contactPlaceholder')}
          </p>

          <button
            type="button"
            onClick={handleContact}
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#efbd62] transition hover:text-white"
          >
            {t('footer.contactCta')}
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[1200px] border-t border-white/15 pt-6 text-center text-xs text-white/55 md:text-left">
        {t('footer.copyright', { year: new Date().getFullYear() })}
      </div>
    </footer>
  );
};

export default Footer;
