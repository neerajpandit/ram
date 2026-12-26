import React, { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from '../../../i18n/useTranslation';
import LanguageSwitcher from '../../../i18n/LanguageSwitcher';

export const useNavItems = () => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      { id: 'home', label: t('nav.home') },
      { id: 'about', label: t('nav.about') },
      { id: 'vision', label: t('nav.vision') },
      { id: 'join', label: t('nav.join') },
      { id: 'gallery', label: t('nav.gallery') },
      { id: 'events', label: t('nav.events') },
      { id: 'contact', label: t('nav.contact') },
      { id: 'support', label: t('nav.support') },
    ],
    [t]
  );
};

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const NAV_ITEMS = useNavItems();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (location.pathname !== '/landingpage') {
      return;
    }

    const sections = NAV_ITEMS.filter(
      ({ id }) => !['join', 'support'].includes(id)
    )
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.15, 0.3, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname, NAV_ITEMS]);

  const handleNavigation = (sectionId) => {
    setIsMenuOpen(false);

    if (sectionId === 'support') {
      setActiveSection('support');
      navigate('/support-us');
      return;
    }

    if (sectionId === 'join') {
      setActiveSection('join');
      navigate('/join-as-member');
      return;
    }

    if (sectionId === 'gallery') {
      setActiveSection('gallery');
      navigate('/media-gallery');
      return;
    }

    if (sectionId === 'events') {
      setActiveSection('events');
      navigate('/events');
      return;
    }

    if (location.pathname !== '/landingpage') {
      navigate(`/landingpage#${sectionId}`);
      setActiveSection(sectionId);
      return;
    }

    const section = document.getElementById(sectionId);

    if (!section) return;

    setActiveSection(sectionId);

    const navbarHeight = 16;
    const sectionPosition =
      section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: sectionPosition - navbarHeight,
      behavior: 'smooth',
    });
  };

  const handleLogin = () => {
    setIsMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="ram-header fixed inset-x-0 top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10 xl:px-16">
        <button
          type="button"
          onClick={() => handleNavigation('home')}
          className="flex min-w-0 items-center gap-3 text-left"
          aria-label={t('navbar.brandAria')}
        >
          <img
            src="/party-logo.webp"
            alt={t('navbar.logoAlt')}
            className="h-12 w-[76px] rounded-md object-contain"
          />

          <span className="min-w-0">
            <span className="block text-base font-extrabold leading-tight text-[#172743] sm:text-xl">
              {t('constants.projectName')}
            </span>

            <span className="mt-1 block text-[9px] font-medium tracking-wide text-[#9b7b45] sm:text-[11px]">
              {t('navbar.brandSubtitle')}
            </span>
          </span>
        </button>

        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-7"
          aria-label={t('navbar.mainNavAria')}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigation(item.id)}
              className={`whitespace-nowrap text-sm font-semibold transition-colors ${
                activeSection === item.id
                  ? 'text-[#7b142e]'
                  : 'text-slate-700 hover:text-[#b77924]'
              }`}
              aria-current={activeSection === item.id ? 'location' : undefined}
            >
              {item.label}
            </button>
          ))}

          <LanguageSwitcher />

          <button
            type="button"
            onClick={handleLogin}
            className="rounded-md bg-[#79142f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5e1025]"
          >
            {t('navbar.login')}
          </button>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-[#79142f] lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? t('navbar.closeMenu') : t('navbar.openMenu')}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigation(item.id)}
                className={`rounded-md px-3 py-3 text-left text-sm font-semibold ${
                  activeSection === item.id
                    ? 'bg-[#fbf3e7] text-[#79142f]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
                aria-current={
                  activeSection === item.id ? 'location' : undefined
                }
              >
                {item.label}
              </button>
            ))}

            <div className="mt-2 px-3">
              <LanguageSwitcher className="w-full justify-center" />
            </div>

            <button
              type="button"
              onClick={handleLogin}
              className="mt-2 rounded-md bg-[#79142f] px-4 py-3 text-left text-sm font-bold text-white"
            >
              {t('navbar.login')}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
