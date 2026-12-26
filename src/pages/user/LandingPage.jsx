import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Navbar from './components/Navbar';
import { fetchPublicEventList } from '../../redux/apis/event';
import { fetchMemberStatistics } from '../../redux/apis/memberStatistics';
import Footer from './components/Footer';
import DonationPopup from './components/DonationPopup';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  HeartPulse,
  Scale,
  Users,
  ShieldCheck,
  Sprout,
  UserPlus,
  CalendarDays,
  TrendingUp,
} from 'lucide-react';
import { fetchStateList } from '../../redux/apis/stateDist';
import EventSection from './components/EventSection';
import EVENTS from '../../data/events';
import { addGetInTouch } from '../../redux/apis/user';
import { Send, CheckCircle2, AlertCircle, LoaderCircle } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';

const LandingPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const HERO_IMAGES = useMemo(
    () => [
      {
        id: 1,
        src: '/DSC00996.JPG',
        alt: t('landing.hero.images.alt1'),
        position: 'center 35%',
      },
      {
        id: 2,
        src: '/DSC00964.JPG',
        alt: t('landing.hero.images.alt2'),
        position: 'center 40%',
      },
      {
        id: 3,
        src: '/DSC00917.JPG',
        alt: t('landing.hero.images.alt3'),
        position: 'center 30%',
      },
    ],
    [t]
  );

  const PILLARS = useMemo(
    () => [
      {
        number: '01',
        title: t('landing.pillars.p01Title'),
        description: t('landing.pillars.p01Desc'),
        icon: Scale,
      },
      {
        number: '02',
        title: t('landing.pillars.p02Title'),
        description: t('landing.pillars.p02Desc'),
        icon: GraduationCap,
      },
      {
        number: '03',
        title: t('landing.pillars.p03Title'),
        description: t('landing.pillars.p03Desc'),
        icon: BriefcaseBusiness,
      },
      {
        number: '04',
        title: t('landing.pillars.p04Title'),
        description: t('landing.pillars.p04Desc'),
        icon: Sprout,
      },
      {
        number: '05',
        title: t('landing.pillars.p05Title'),
        description: t('landing.pillars.p05Desc'),
        icon: HeartPulse,
      },
      {
        number: '06',
        title: t('landing.pillars.p06Title'),
        description: t('landing.pillars.p06Desc'),
        icon: ShieldCheck,
      },
    ],
    [t]
  );

  const GALLERY_ITEMS = useMemo(
    () => [
      {
        image: '/alankar-journey.webp',
        title: t('landing.gallery.item1Title'),
        alt: t('landing.gallery.item1Alt'),
      },
      {
        image: '/party-logo.webp',
        title: t('landing.gallery.item2Title'),
        alt: t('landing.gallery.item2Alt'),
      },
      {
        image: '/alankar-journey.webp',
        title: t('landing.gallery.item3Title'),
        alt: t('landing.gallery.item3Alt'),
      },
    ],
    [t]
  );

  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadEvents = async () => {
      try {
        setEventsLoading(true);

        const response = await dispatch(
          fetchPublicEventList({
            status: 'UPCOMING',
            page: 1,
            limit: 3,
          })
        );

        if (!isMounted) return;

        if (response?.success) {
          const data = response.data?.data ?? response.data;

          setEvents(Array.isArray(data) ? data : data?.events || []);
        } else {
          setEvents([]);
        }
      } catch (error) {
        console.error('Landing page events error:', error);

        if (isMounted) {
          setEvents([]);
        }
      } finally {
        if (isMounted) {
          setEventsLoading(false);
        }
      }
    };

    loadEvents();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchStateList({ limit: 100 }));
  }, [dispatch]);

  const NAVBAR_HEIGHT = 76;

  // Membership Statistics
  const [memberStats, setMemberStats] = useState({
    totalMembers: 0,
    joinedToday: 0,
    joinedThisWeek: 0,
    joinedThisMonth: 0,
  });

  const [memberStatsLoading, setMemberStatsLoading] = useState(true);

  // Fetch Member Statistics API
  useEffect(() => {
    let isMounted = true;

    const loadMemberStatistics = async () => {
      try {
        const response = await dispatch(fetchMemberStatistics());

        if (isMounted && response?.success) {
          const data = response.data || {};

          setMemberStats({
            totalMembers: data.totalMembers ?? 0,
            joinedToday: data.joinedToday ?? 0,
            joinedThisWeek: data.joinedThisWeek ?? 0,
            joinedThisMonth: data.joinedThisMonth ?? 0,
          });
        }
      } catch (error) {
        console.error(
          'Landing page member statistics error:',
          error.response?.data || error.message
        );
      } finally {
        if (isMounted) {
          setMemberStatsLoading(false);
        }
      }
    };

    loadMemberStatistics();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  // Format numbers in Indian number system
  const formatCount = (value) =>
    new Intl.NumberFormat('en-IN').format(Number(value) || 0);

  // Smoothly scroll to a section while accounting for the fixed navbar.
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const sectionPosition =
      section.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: Math.max(0, sectionPosition - NAVBAR_HEIGHT),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  // Support direct links such as /landingpage#vision and browser history.
  useEffect(() => {
    if (location.pathname !== '/landingpage') return;

    const sectionId = decodeURIComponent(location.hash.slice(1));

    if (!sectionId) {
      if (!location.hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    const timeoutId = window.setTimeout(() => {
      scrollToSection(sectionId);
    }, 150);

    return () => window.clearTimeout(timeoutId);
  }, [location.pathname, location.hash, location.key]);

  // Tailwind-only scroll reveal. Each section animates once when it enters view.
  useEffect(() => {
    const sections = document.querySelectorAll('.ram-section');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!sections.length || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.remove('opacity-0', 'translate-y-8');
          entry.target.classList.add('opacity-100', 'translate-y-0');
          currentObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    sections.forEach((section) => {
      section.classList.add(
        'opacity-0',
        'translate-y-8',
        'transition-all',
        'duration-700',
        'ease-out'
      );
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((previous) => (previous + 1) % HERO_IMAGES.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleJoin = () => navigate('/join-as-member');

  const [contactForm, setContactForm] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    subject: '',
    message: '',
  });

  const [contactLoading, setContactLoading] = useState(false);

  const [contactStatus, setContactStatus] = useState({
    type: '',
    message: '',
  });

  const handleContactChange = (e) => {
    const { name, value } = e.target;

    setContactForm((prev) => ({
      ...prev,
      [name]:
        name === 'phoneNumber' ? value.replace(/\D/g, '').slice(0, 10) : value,
    }));

    setContactStatus({ type: '', message: '' });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    if (contactLoading) return;

    const fullName = contactForm.fullName.trim();
    const phoneNumber = contactForm.phoneNumber.trim();
    const email = contactForm.email.trim();
    const message = contactForm.message.trim();

    if (!fullName || !contactForm.subject || !message) {
      setContactStatus({
        type: 'error',
        message: t('landing.contact.errors.required'),
      });
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
      setContactStatus({
        type: 'error',
        message: t('landing.contact.errors.phone'),
      });
      return;
    }

    if (message.length < 10) {
      setContactStatus({
        type: 'error',
        message: t('landing.contact.errors.messageLength'),
      });
      return;
    }

    try {
      setContactLoading(true);
      setContactStatus({ type: '', message: '' });

      const response = await dispatch(
        addGetInTouch({
          fullName,
          phoneNumber,
          email: email || null,
          subject: contactForm.subject,
          message,
        })
      );

      if (!response?.success) {
        throw new Error(
          response?.message || t('landing.contact.errors.sendFailed')
        );
      }

      setContactStatus({
        type: 'success',
        message: t('landing.contact.success'),
      });

      setContactForm({
        fullName: '',
        phoneNumber: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Get In Touch API Error:', error);
      setContactStatus({
        type: 'error',
        message: error.message || t('landing.contact.errors.generic'),
      });
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <main className="ram-site min-h-screen bg-white text-slate-800">
      <Navbar />

      {/* HOME / HERO */}

      <section
        id="home"
        className="
          ram-section relative isolate flex
          min-h-[680px] sm:min-h-[720px] lg:min-h-[740px]
          scroll-mt-[76px] items-center
          overflow-hidden bg-[#071a38]
          pt-[76px] pb-[112px]
        "
      >
        {/* Background Image Slider */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className="
              absolute inset-0 flex h-full w-full
              transition-transform duration-1000 ease-in-out
              motion-reduce:transition-none
            "
            style={{
              transform: `translate3d(-${currentHero * 100}%, 0, 0)`,
            }}
          >
            {HERO_IMAGES.map((image, index) => (
              <div key={image.id} className="relative h-full w-full shrink-0">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    objectPosition: image.position || 'center center',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Responsive Dark Overlay */}
          <div
            className="
              absolute inset-0
              bg-gradient-to-b
              from-[#061630]/65
              via-[#071a38]/55
              to-[#071a38]/80
              md:bg-gradient-to-r
              md:from-[#061630]/85
              md:via-[#071a38]/55
              md:to-[#071a38]/20
            "
          />

          {/* Additional readability overlay */}
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Hero Content */}
        <div
          className="
            relative z-10 mx-auto grid w-full
            max-w-[1440px] grid-cols-1
            items-center gap-8
            px-5 pr-16 sm:px-8 sm:pr-20
            md:px-12 md:pr-20
            lg:grid-cols-[1.05fr_.95fr] lg:px-20
          "
        >
          <div className="w-full max-w-[680px]">
            {/* Eyebrow */}
            <p
              className="
                mb-4 text-sm font-bold tracking-wider
                text-[#efbd62]
                sm:text-base md:mb-5
              "
            >
              {t('landing.hero.eyebrow')}
            </p>

            {/* Main Heading */}
            <h1
              className="
                text-[clamp(2.2rem,7.5vw,4.25rem)]
                font-black leading-[1.18]
                tracking-tight text-white
                drop-shadow-lg
              "
            >
              {t('landing.hero.titleLine1')}
              <span className="mt-2 block text-[#efbd62]">
                {t('landing.hero.titleLine2')}
              </span>
            </h1>

            {/* Description */}
            <p
              className="
                mt-5 max-w-[590px]
                text-[15px] leading-[1.9]
                text-white/95
                sm:mt-7 sm:text-lg sm:leading-9
              "
            >
              {t('landing.hero.description')}
            </p>

            {/* CTA Buttons */}
            <div
              className="
                mt-7 flex w-full flex-col gap-3
                sm:mt-9 sm:w-auto sm:flex-row
              "
            >
              <button
                type="button"
                onClick={handleJoin}
                className="
                  inline-flex min-h-[54px] w-full
                  items-center justify-center gap-2
                  rounded-lg bg-[#d99428]
                  px-7 py-4 text-sm font-bold text-white
                  shadow-lg shadow-black/20
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:bg-[#bd7818]
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-white
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-[#79142f]
                  sm:w-auto sm:min-w-[190px]
                "
              >
                {t('landing.hero.ctaJoin')}
                <ArrowUpRight size={18} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('vision')}
                className="
                  inline-flex min-h-[54px] w-full
                  items-center justify-center
                  rounded-lg border border-white/70
                  bg-white/5 px-7 py-4
                  text-sm font-bold text-white
                  backdrop-blur-sm
                  transition-all duration-300
                  hover:bg-white/15
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-white
                  sm:w-auto sm:min-w-[190px]
                "
              >
                {t('landing.hero.ctaVision')}
              </button>
            </div>
          </div>

          {/* Desktop visual space */}
          <div className="hidden lg:block" aria-hidden="true" />
        </div>

        {/* Slider Indicators */}
        <div
          className="
            absolute bottom-[124px] right-5 z-20
            flex items-center gap-2
            sm:right-10 md:bottom-[130px] md:right-12
          "
          aria-label={t('landing.hero.sliderAria')}
        >
          {HERO_IMAGES.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setCurrentHero(index)}
              aria-label={t('landing.hero.showBanner', { n: index + 1 })}
              aria-current={currentHero === index ? 'true' : undefined}
              className={`
                h-2.5 rounded-full
                transition-all duration-300
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-white
                ${
                  currentHero === index
                    ? 'w-9 bg-[#efbd62]'
                    : 'w-2.5 bg-white/65 hover:bg-white'
                }
              `}
            />
          ))}
        </div>

        {/* Bottom Pillars */}
        <div
          className="
            absolute bottom-0 left-0 right-0 z-20
            border-t border-white/10
            bg-[#79142f]/95 backdrop-blur-md
          "
        >
          <div
            className="
              mx-auto grid max-w-[1440px]
              grid-cols-2 px-3 py-3
              sm:px-6 sm:py-4
              md:grid-cols-4 md:px-10
            "
          >
            {PILLARS.slice(0, 4).map((pillar, index) => (
              <div
                key={pillar.number}
                className={`
                  flex min-h-[43px] items-center
                  justify-center gap-2 px-1 py-2
                  text-center
                  ${
                    index % 2 === 0
                      ? 'border-r border-white/20 md:border-r'
                      : 'md:border-r md:border-white/20'
                  }
                  ${index === 3 ? 'md:border-r-0' : ''}
                `}
              >
                <span
                  className="
                    shrink-0 font-serif text-base
                    font-bold text-[#efbd62]
                    sm:text-lg
                  "
                >
                  {pillar.number}
                </span>

                <span
                  className="
                    text-[11px] font-semibold leading-tight
                    text-white sm:text-sm
                  "
                >
                  {pillar.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EventSection
        events={events}
        title={t('events.upcomingEvents')}
        subtitle={t('events.eventsAndActivities')}
        description={t('events.landingDescription')}
        showFilters={false}
        limit={3}
        showViewAll={true}
        onViewAll={() => navigate('/events')}
        loading={eventsLoading}
      />
      {/* ABOUT / FOUNDER */}
      <section
        id="about"
        className="ram-section scroll-mt-[76px] bg-white px-5 py-20 md:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-14 text-center">
            <p className="text-sm font-bold tracking-widest text-[#c18a35]">
              {t('landing.about.eyebrow')}
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              {t('landing.about.founderName')}
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              {t('landing.about.founderRole')}
            </p>
          </div>

          <div className="grid items-center gap-10 md:grid-cols-[.85fr_1.15fr] md:gap-16">
            <div className="mx-auto w-full max-w-[430px]">
              <div className="rounded-xl bg-[#f0e5cc] p-3 shadow-[12px_12px_0_0_rgba(205,169,99,0.25)]">
                <img
                  src="/alankar-profile.webp"
                  alt={t('landing.about.founderImageAlt')}
                  className="aspect-[4/5] w-full rounded-lg object-cover object-top"
                />
              </div>
            </div>

            <div>
              <div className="mb-5 h-1 w-20 bg-[#d4a13f]" />
              <h3 className="text-2xl font-extrabold leading-snug text-[#172743] sm:text-3xl">
                {t('landing.about.journeyTitle')}
              </h3>
              <p className="mt-6 text-base leading-8 text-slate-600">
                {t('landing.about.bio1')}
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                {t('landing.about.bio2')}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {[
                  t('landing.about.credentialBtech'),
                  t('landing.about.credentialLlb'),
                  t('landing.about.credentialMagistrate'),
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-sm bg-[#f8f3e9] px-4 py-2 text-xs font-semibold text-[#94703b] sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('vision')}
                className="mt-7 inline-flex items-center gap-2 font-bold text-[#9b6b20] hover:text-[#79142f]"
              >
                {t('landing.about.readObjectives')} <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* --- FOUNDER JOURNEY SECTION --- */}
      <section className="w-full bg-[#071d3b] py-20 md:py-14  md:px-8">
        <div className="max-w-[1100px] mx-auto">
          <div className="overflow-hidden rounded-md shadow-2xl">
            <img
              src="/alankar-journey.webp"
              alt={t('landing.about.journeyImageAlt')}
              className="w-full h-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* VISION */}
      <section
        id="vision"
        className="ram-section scroll-mt-[76px] bg-[#f5f6f8] px-5 py-20 md:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold tracking-widest text-[#c18a35]">
              {t('landing.vision.eyebrow')}
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              {t('landing.vision.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-500">
              {t('landing.vision.subtitle')}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.number}
                  className="group flex min-h-[220px] flex-col rounded-md border border-slate-200 border-b-[3px] border-b-[#d4a13f] bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#f8f0e2] text-[#a7782e]">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#172743]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOIN CTA */}

      {/* MEMBERSHIP STATISTICS + JOIN CTA */}
      <section
        id="join"
        className="ram-section relative isolate scroll-mt-[76px] overflow-hidden bg-gradient-to-br from-[#a95e0b] via-[#d78a20] to-[#efbd62] px-5 py-20 text-white md:px-10 lg:py-24"
      >
        {/* Background Decorations */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-yellow-200/20 blur-[100px]" />
          <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-orange-950/20 blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        <div className="mx-auto max-w-[1200px]">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-white shadow-sm backdrop-blur-md sm:text-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-300" />
              {t('landing.joinSection.badge')}
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {t('landing.joinSection.titleLine1')}
              <span className="mt-2 block text-[#fff0c9]">
                {t('landing.joinSection.titleLine2')}
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              {t('landing.joinSection.description')}
            </p>
          </div>

          {/* Membership Statistics */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {/* {t('landing.joinSection.statTotalEn')} */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Users size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.totalMembers)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">
                {t('landing.joinSection.statTotal')}
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                {t('landing.joinSection.statTotalEn')}
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>

            {/* {t('landing.joinSection.statTodayEn')} */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <UserPlus size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.joinedToday)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">
                {t('landing.joinSection.statToday')}
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                {t('landing.joinSection.statTodayEn')}
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>

            {/* {t('landing.joinSection.statWeekEn')} */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <CalendarDays size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.joinedThisWeek)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">
                {t('landing.joinSection.statWeek')}
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                {t('landing.joinSection.statWeekEn')}
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>

            {/* {t('landing.joinSection.statMonthEn')} */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <TrendingUp size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.joinedThisMonth)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">
                {t('landing.joinSection.statMonth')}
              </p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                {t('landing.joinSection.statMonthEn')}
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>
          </div>

          {/* Join CTA */}
          <div className="mt-12 flex flex-col items-center justify-between gap-7 rounded-2xl border border-white/25 bg-[#713d0b]/20 p-6 shadow-xl backdrop-blur-lg sm:p-8 md:flex-row lg:p-9">
            <div className="max-w-xl text-center md:text-left">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fff0c9]">
                <span className="h-px w-7 bg-[#fff0c9]" />
                {t('landing.joinSection.ctaEyebrow')}
              </span>

              <h3 className="text-2xl font-black leading-tight sm:text-3xl">
                {t('landing.joinSection.ctaTitle')}
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/80">
                {t('landing.joinSection.ctaDesc')}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[260px]">
              <button
                type="button"
                onClick={handleJoin}
                className="group flex items-center justify-center gap-2 rounded-xl bg-[#102344] px-6 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#071630] hover:shadow-xl active:translate-y-0"
              >
                {t('landing.joinSection.applyMembership')}
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={() => navigate('/join-as-member?type=position')}
                className="group flex items-center justify-center gap-2 rounded-xl border border-white/70 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/15 active:translate-y-0"
              >
                {t('landing.joinSection.applyPost')}
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MEDIA GALLERY */}
      <section
        id="gallery"
        className="ram-section scroll-mt-[76px] bg-white px-5 py-20 md:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold tracking-widest text-[#c18a35]">
              {t('landing.gallery.eyebrow')}
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              {t('landing.gallery.title')}
            </h2>
            <p className="mt-4 text-base text-slate-500">
              {t('landing.gallery.description')}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {GALLERY_ITEMS.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-md bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-[230px] w-full object-cover"
                  loading="lazy"
                />
                <h3 className="px-5 py-4 text-base font-bold text-[#172743]">
                  {item.title}
                </h3>
              </article>
            ))}
          </div>
          <p className="mt-7 text-center text-sm text-slate-400">
            {t('landing.gallery.footnote')}
          </p>
        </div>
      </section>

      {/* ================= CONTACT & SUPPORT SECTION ================= */}

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="ram-section scroll-mt-[90px] bg-[#f5f6f8] px-4 py-14 sm:px-6 sm:py-20 md:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center sm:mb-12">
            <span className="text-sm font-bold tracking-[0.2em] text-[#c18a35]">
              {t('landing.contact.eyebrow')}
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              {t('landing.contact.title')}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              आपके सुझाव, विचार और सहयोग हमारे लिए महत्वपूर्ण हैं। संगठन, सदस्यता या जनहित
              से जुड़े विषयों पर {t('landing.contact.eyebrow')}।
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-8 lg:p-12">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c18a35]">
                {t('landing.contact.formEyebrow')}
              </span>

              <h3 className="mt-3 text-2xl font-black text-[#172743] sm:text-3xl">
                {t('landing.contact.formTitle')}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                {t('landing.contact.formSubtitle')}
              </p>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contactFullName"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  {t('landing.contact.nameLabel')}
                </label>
                <input
                  id="contactFullName"
                  type="text"
                  name="fullName"
                  value={contactForm.fullName}
                  onBeforeInput={(e) => {
                    if (e.data && !/^[a-zA-Z ]+$/.test(e.data)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleContactChange}
                  required
                  maxLength={150}
                  pattern="[A-Za-z ]+"
                  title={t('landing.contact.namePatternTitle')}
                  autoComplete="name"
                  placeholder={t('landing.contact.namePlaceholder')}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contactPhone"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  {t('landing.contact.phoneLabel')}
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  name="phoneNumber"
                  value={contactForm.phoneNumber}
                  onChange={handleContactChange}
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  pattern="[6-9][0-9]{9}"
                  maxLength={10}
                  placeholder={t('landing.contact.phonePlaceholder')}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contactEmail"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  {t('landing.contact.emailLabel')}
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  name="email"
                  value={contactForm.email}
                  onBeforeInput={(e) => {
                    // Notice '-' is at the very end so it is NOT treated as a range
                    if (e.data && !/^[a-zA-Z0-9._%+@-]+$/.test(e.data)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleContactChange}
                  required
                  maxLength={254}
                  pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                  title={t('landing.contact.emailTitle')}
                  autoComplete="email"
                  placeholder={t('landing.contact.emailPlaceholder')}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="contactSubject"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  {t('landing.contact.subjectLabel')}
                </label>
                <select
                  id="contactSubject"
                  name="subject"
                  value={contactForm.subject}
                  onChange={handleContactChange}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-600 outline-none transition focus:border-[#c18a35] focus:bg-white"
                >
                  <option value="" disabled>
                    {t('landing.contact.subjectPlaceholder')}
                  </option>
                  <option value="membership">
                    {t('landing.contact.subjects.membership')}
                  </option>
                  <option value="organization">
                    {t('landing.contact.subjects.organization')}
                  </option>
                  <option value="suggestion">
                    {t('landing.contact.subjects.suggestion')}
                  </option>
                  <option value="support">
                    {t('landing.contact.subjects.support')}
                  </option>
                  <option value="other">
                    {t('landing.contact.subjects.other')}
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contactMessage"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  {t('landing.contact.messageLabel')}
                </label>
                <textarea
                  id="contactMessage"
                  name="message"
                  value={contactForm.message}
                  onBeforeInput={(e) => {
                    // Block < and > to prevent HTML/script tags
                    if (e.data && /[<>]/.test(e.data)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleContactChange}
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={5}
                  placeholder={t('landing.contact.messagePlaceholder')}
                  className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {contactForm.message.length}/3000
                </p>
              </div>

              {contactStatus.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-lg border p-4 text-sm leading-6 ${
                    contactStatus.type === 'success'
                      ? 'border-green-200 bg-green-50 text-green-700'
                      : 'border-red-200 bg-red-50 text-red-700'
                  }`}
                >
                  {contactStatus.type === 'success' ? (
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />
                  )}
                  <p>{contactStatus.message}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={contactLoading}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[#d99027] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#bd7618] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
              >
                {contactLoading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    {t('landing.contact.sending')}
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    {t('landing.contact.send')}
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                {t('landing.contact.privacy')}
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* ================= SUPPORT SECTION ================= */}

      <section
        id="support"
        className="ram-section scroll-mt-[90px] relative overflow-hidden bg-[#102442] px-5 py-20 text-white md:px-10 lg:py-24"
      >
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-60 w-60 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#d99027]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Heading */}
          <div className="mb-14 text-center">
            <span className="text-sm font-bold tracking-[0.2em] text-[#efbd62]">
              {t('landing.support.eyebrow')}
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
              {t('landing.support.titleLine1')}
              <span className="block text-[#efbd62]">
                {t('landing.support.titleLine2')}
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
              {t('landing.support.description')}
            </p>
          </div>

          {/* Support Cards */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#d99027]/15 text-3xl">
                🤝
              </div>

              <h3 className="text-xl font-bold text-[#efbd62]">
                {t('landing.support.cardJoinTitle')}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {t('landing.support.cardJoinDesc')}
              </p>

              <button
                type="button"
                onClick={() => {
                  document.getElementById('join')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="mt-6 font-bold text-[#efbd62] hover:text-white"
              >
                {t('landing.support.cardJoinCta')}
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#d99027]/15 text-3xl">
                💡
              </div>

              <h3 className="text-xl font-bold text-[#efbd62]">
                {t('landing.support.cardSuggestTitle')}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {t('landing.support.cardSuggestDesc')}
              </p>

              <button
                type="button"
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="mt-6 font-bold text-[#efbd62] hover:text-white"
              >
                {t('landing.support.cardSuggestCta')}
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#d99027]/15 text-3xl">
                🛡️
              </div>

              <h3 className="text-xl font-bold text-[#efbd62]">
                {t('landing.support.cardTransparentTitle')}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                {t('landing.support.cardTransparentDesc')}
              </p>

              <button
                type="button"
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="mt-6 font-bold text-[#efbd62] hover:text-white"
              >
                {t('landing.support.cardTransparentCta')}
              </button>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 rounded-2xl border border-[#efbd62]/30 bg-[#efbd62]/10 p-7 text-center sm:p-10">
            <h3 className="text-2xl font-black text-white sm:text-3xl">
              {t('landing.support.bottomTitle')}
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              {t('landing.support.bottomDesc')}
            </p>

            <button
              type="button"
              onClick={() => {
                document.getElementById('join')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
              className="mt-7 rounded-lg bg-[#d99027] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#bd7618]"
            >
              {t('landing.support.bottomCta')}
            </button>
          </div>
        </div>
      </section>

      {/* ================= END CONTACT & SUPPORT ================= */}
      <DonationPopup />
      {/* CONTACT / FOOTER */}
      <Footer />
    </main>
  );
};

export default LandingPage;
