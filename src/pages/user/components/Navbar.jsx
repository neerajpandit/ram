import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const NAV_ITEMS = [
  { id: 'home', label: 'होम' },
  { id: 'about', label: 'परिचय' },
  { id: 'vision', label: 'पार्टी क्यों?' },
  { id: 'join', label: 'जुड़ें' },
  { id: 'gallery', label: 'मीडिया गैलरी' },
  { id: 'events', label: 'कार्यक्रम' },
  { id: 'contact', label: 'संपर्क' },
  { id: 'support', label: 'सहयोग' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Active section detection
  useEffect(() => {
    // Do not observe landing page sections on other routes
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
  }, [location.pathname]);

  // Navigation handler
  const handleNavigation = (sectionId) => {
    setIsMenuOpen(false);

    // Support Us page
    if (sectionId === 'support') {
      setActiveSection('support');
      navigate('/support-us');
      return;
    }

    // Join as member page
    if (sectionId === 'join') {
      setActiveSection('join');
      navigate('/join-as-member');
      return;
    }
    // Media Gallery page
    if (sectionId === 'gallery') {
      setActiveSection('gallery');
      navigate('/media-gallery');
      return;
    }

    // Events page
    if (sectionId === 'events') {
      setActiveSection('events');
      navigate('/events');
      return;
    }

    // Navigate to landing page if currently on another page
    if (location.pathname !== '/landingpage') {
      navigate(`/landingpage#${sectionId}`);
      setActiveSection(sectionId);
      return;
    }

    // Scroll to landing page section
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

  // Login navigation
  const handleLogin = () => {
    setIsMenuOpen(false);
    navigate('/login');
  };

  return (
    <header className="ram-header fixed inset-x-0 top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-10 xl:px-16">
        {/* Logo and Brand */}
        <button
          type="button"
          onClick={() => handleNavigation('home')}
          className="flex min-w-0 items-center gap-3 text-left"
          aria-label="राष्ट्रीय अधिकार मोर्चा - होम"
        >
          <img
            src="/party-logo.webp"
            alt="राष्ट्रीय अधिकार मोर्चा लोगो"
            className="h-12 w-[76px] rounded-md object-contain"
          />

          <span className="min-w-0">
            <span className="block text-base font-extrabold leading-tight text-[#172743] sm:text-xl">
              राष्ट्रीय अधिकार मोर्चा
            </span>

            <span className="mt-1 block text-[9px] font-medium tracking-wide text-[#9b7b45] sm:text-[11px]">
              Rashtriya Adhikar Morcha (R.A.M.)
            </span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-7"
          aria-label="मुख्य नेविगेशन"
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

          {/* Login Button */}
          <button
            type="button"
            onClick={handleLogin}
            className="rounded-md bg-[#79142f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5e1025]"
          >
            लॉगिन
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="rounded-md p-2 text-[#79142f] lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? 'मेन्यू बंद करें' : 'मेन्यू खोलें'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile Navigation */}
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

            {/* Mobile Login Button */}
            <button
              type="button"
              onClick={handleLogin}
              className="mt-2 rounded-md bg-[#79142f] px-4 py-3 text-left text-sm font-bold text-white"
            >
              लॉगिन
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
