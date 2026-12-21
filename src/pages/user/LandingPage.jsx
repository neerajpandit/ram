import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Navbar, { NAV_ITEMS } from './components/Navbar';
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

const HERO_IMAGES = [
  {
    id: 1,
    src: '/DSC00996.JPG',
    alt: 'Rashtriya Adhikar Morcha',
  },
  {
    id: 2,
    src: '/DSC00964.JPG',
    alt: 'Rashtriya Adhikar Morcha activities',
  },
  {
    id: 3,
    src: '/DSC00917.JPG',
    alt: 'Rashtriya Adhikar Morcha leadership',
  },
];

const PILLARS = [
  {
    number: '01',
    title: 'समान अवसर एवं न्याय',
    description:
      'संवैधानिक मूल्यों के अनुरूप शिक्षा, अवसर, गरिमा और न्याय तक समान पहुँच को बढ़ावा देना।',
    icon: Scale,
  },
  {
    number: '02',
    title: 'गुणवत्तापूर्ण शिक्षा',
    description:
      'सुलभ, गुणवत्तापूर्ण और अवसर-समानता सुनिश्चित करने वाली शिक्षा के लिए प्रयास करना।',
    icon: GraduationCap,
  },
  {
    number: '03',
    title: 'रोजगार एवं उद्यमिता',
    description:
      'युवाओं, पेशेवरों और छोटे उद्यमों के लिए कौशल, रोजगार और उद्यमिता के अवसरों को प्रोत्साहित करना।',
    icon: BriefcaseBusiness,
  },
  {
    number: '04',
    title: 'किसान एवं श्रमिक कल्याण',
    description:
      'किसानों, श्रमिकों और मेहनतकश वर्गों की समस्याओं को नीतिगत विमर्श में स्थान देना।',
    icon: Sprout,
  },
  {
    number: '05',
    title: 'स्वास्थ्य एवं सामाजिक सुरक्षा',
    description:
      'सुलभ स्वास्थ्य सेवाओं और जरूरतमंदों के लिए प्रभावी सामाजिक सुरक्षा की दिशा में काम करना।',
    icon: HeartPulse,
  },
  {
    number: '06',
    title: 'पारदर्शी शासन',
    description:
      'जनभागीदारी, जवाबदेही और पारदर्शिता पर आधारित प्रशासनिक व्यवस्था को प्रोत्साहित करना।',
    icon: ShieldCheck,
  },
];

const GALLERY_ITEMS = [
  {
    image: '/alankar-journey.webp',
    title: 'राष्ट्रीय अधिकार मोर्चा',
    alt: 'राष्ट्रीय अधिकार मोर्चा',
  },
  {
    image: '/party-logo.webp',
    title: 'संस्थापक परिचय',
    alt: 'संस्थापक का परिचय',
  },
  {
    image: '/alankar-journey.webp',
    title: 'नेतृत्व की यात्रा',
    alt: 'नेतृत्व की यात्रा',
  },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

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

  return (
    <main className="ram-site min-h-screen bg-white text-slate-800">
      <Navbar />

      {/* HOME / HERO */}

      {/* HOME / HERO */}
      <section
        id="home"
        className="ram-section scroll-mt-[76px] relative flex min-h-[740px] items-center overflow-hidden pt-[76px]"
      >
        {/* Automatic Image Slider */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="flex h-full w-full transition-transform duration-1000 ease-in-out"
            style={{
              transform: `translateX(-${currentHero * 100}%)`,
            }}
          >
            {HERO_IMAGES.map((image) => (
              <div
                key={image.id}
                className="relative h-full min-h-[740px] w-full shrink-0"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061630]/65 via-[#071a38]/40 to-[#071a38]/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-24 md:px-12 lg:grid-cols-[1.05fr_.95fr] lg:px-20">
          <div className="max-w-[660px]">
            <p className="mb-4 text-sm font-bold tracking-wide text-[#e5b45c] sm:text-base">
              जनता की अपनी पार्टी
            </p>

            <h1 className="text-4xl font-black leading-[1.2] text-white sm:text-5xl md:text-6xl xl:text-[68px]">
              अधिकार हमारा,
              <span className="mt-2 block text-[#efbd62]">संकल्प हमारा।</span>
            </h1>

            <p className="mt-7 max-w-[590px] text-base leading-8 text-slate-100 sm:text-lg">
              सम्मान, समान अवसर, शिक्षा, स्वास्थ्य, रोजगार और न्याय के संकल्प के साथ एक
              सशक्त एवं समावेशी भारत की दिशा में प्रयास।
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleJoin}
                className="rounded-md bg-[#d99428] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#bd7818]"
              >
                पार्टी से जुड़ें
                <ArrowUpRight className="ml-1 inline" size={17} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('vision')}
                className="rounded-md border border-[#e3b45d] px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                हमारे उद्देश्य जानें
              </button>
            </div>
          </div>

          <div className="hidden lg:block" aria-hidden="true" />
        </div>

        {/* Slider Indicators */}
        <div className="absolute bottom-28 right-6 z-20 flex gap-2 md:right-12">
          {HERO_IMAGES.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setCurrentHero(index)}
              aria-label={`Show banner ${index + 1}`}
              aria-current={currentHero === index ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentHero === index
                  ? 'w-9 bg-[#efbd62]'
                  : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>

        {/* Bottom Pillars */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-[#79142f]/95">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-4 py-5 md:grid-cols-4 md:px-10">
            {PILLARS.slice(0, 4).map((pillar) => (
              <div
                key={pillar.number}
                className="flex items-center justify-center gap-3 border-white/20 px-2 py-2 text-center md:border-r last:border-r-0"
              >
                <span className="font-serif text-lg font-bold text-[#efbd62]">
                  {pillar.number}
                </span>

                <span className="text-xs font-semibold text-white sm:text-sm">
                  {pillar.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EventSection
        events={events}
        title="Upcoming Events"
        subtitle="कार्यक्रम एवं गतिविधियाँ"
        description="हमारे आगामी कार्यक्रमों से जुड़ें और पार्टी की गतिविधियों का हिस्सा बनें।"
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
              नेतृत्व एवं परिचय
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              श्री अलंकार अग्निहोत्री
            </h2>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              संस्थापक, राष्ट्रीय अधिकार मोर्चा (R.A.M.)
            </p>
          </div>

          <div className="grid items-center gap-10 md:grid-cols-[.85fr_1.15fr] md:gap-16">
            <div className="mx-auto w-full max-w-[430px]">
              <div className="rounded-xl bg-[#f0e5cc] p-3 shadow-[12px_12px_0_0_rgba(205,169,99,0.25)]">
                <img
                  src="/alankar-profile.webp"
                  alt="श्री अलंकार अग्निहोत्री"
                  className="aspect-[4/5] w-full rounded-lg object-cover object-top"
                />
              </div>
            </div>

            <div>
              <div className="mb-5 h-1 w-20 bg-[#d4a13f]" />
              <h3 className="text-2xl font-extrabold leading-snug text-[#172743] sm:text-3xl">
                सेवा, संकल्प और सार्वजनिक जीवन की यात्रा
              </h3>
              <p className="mt-6 text-base leading-8 text-slate-600">
                श्री अलंकार अग्निहोत्री, पूर्व सिटी मजिस्ट्रेट, बरेली, राष्ट्रीय अधिकार
                मोर्चा के संस्थापक हैं। उनकी शैक्षणिक पृष्ठभूमि में आई.आई.टी. बी.एच.यू. से
                बी.टेक. तथा एल.एल.बी. शामिल हैं।
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                राष्ट्रीय अधिकार मोर्चा के माध्यम से शिक्षा, स्वास्थ्य, रोजगार, न्याय, समान
                अवसर और नागरिक गरिमा जैसे विषयों पर जनभागीदारी को प्रोत्साहित करने का
                संकल्प है।
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {[
                  'बी.टेक. – आई.आई.टी. बी.एच.यू.',
                  'एल.एल.बी.',
                  'पूर्व सिटी मजिस्ट्रेट, बरेली',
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
                पार्टी के उद्देश्य पढ़ें <ArrowUpRight size={17} />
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
              alt="Journey of Alankar Agnihotri - Founder and President of Rashtriya Adhikar Morcha"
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
              हमारा दृष्टिकोण
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              पार्टी का गठन क्यों?
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-500">
              एक ऐसे सार्वजनिक मंच के निर्माण का प्रयास, जहाँ नागरिक अधिकारों, अवसरों और
              जवाबदेही से जुड़े मुद्दों को प्रमुखता मिले।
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
              आपकी भागीदारी महत्वपूर्ण है
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              हमारा बढ़ता परिवार,
              <span className="mt-2 block text-[#fff0c9]">मजबूत संगठन।</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              राष्ट्रीय अधिकार मोर्चा से जुड़कर संगठनात्मक और जनहित के कार्यों में अपनी
              भागीदारी दर्ज करें।
            </p>
          </div>

          {/* Membership Statistics */}
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {/* Total Members */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Users size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.totalMembers)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">कुल सदस्य</p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                Total Members
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>

            {/* Joined Today */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <UserPlus size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.joinedToday)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">आज जुड़े</p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                Joined Today
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>

            {/* Joined This Week */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <CalendarDays size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.joinedThisWeek)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">इस सप्ताह जुड़े</p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                Joined This Week
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>

            {/* Joined This Month */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 bg-white/15 p-5 text-center shadow-lg shadow-orange-950/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-white/50 hover:bg-white/25 hover:shadow-2xl sm:p-7">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-[#fff0c9] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                <TrendingUp size={23} />
              </div>

              <p className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-[42px]">
                {memberStatsLoading
                  ? '...'
                  : formatCount(memberStats.joinedThisMonth)}
              </p>

              <p className="mt-2 text-sm font-bold text-white">इस महीने जुड़े</p>
              <p className="mt-1 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
                Joined This Month
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#fff0c9] transition-all duration-500 group-hover:w-full" />
            </div>
          </div>

          {/* Join CTA */}
          <div className="mt-12 flex flex-col items-center justify-between gap-7 rounded-2xl border border-white/25 bg-[#713d0b]/20 p-6 shadow-xl backdrop-blur-lg sm:p-8 md:flex-row lg:p-9">
            <div className="max-w-xl text-center md:text-left">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#fff0c9]">
                <span className="h-px w-7 bg-[#fff0c9]" />
                Be a Part of Change
              </span>

              <h3 className="text-2xl font-black leading-tight sm:text-3xl">
                आप भी इस परिवर्तन का हिस्सा बनें।
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/80">
                संगठन से जुड़ें और जनहित के कार्यों में योगदान दें।
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[260px]">
              <button
                type="button"
                onClick={handleJoin}
                className="group flex items-center justify-center gap-2 rounded-xl bg-[#102344] px-6 py-4 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#071630] hover:shadow-xl active:translate-y-0"
              >
                सदस्यता के लिए आवेदन करें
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
                पद हेतु आवेदन करें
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
              गतिविधियाँ एवं समाचार
            </p>
            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              मीडिया गैलरी
            </h2>
            <p className="mt-4 text-base text-slate-500">
              पार्टी के कार्यक्रमों, बैठकों और जनसंपर्क गतिविधियों की झलक।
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
            यह प्रारंभिक गैलरी है। वास्तविक कार्यक्रमों की तस्वीरें यहाँ जोड़ी जा सकती हैं।
          </p>
        </div>
      </section>

      {/* ================= CONTACT & SUPPORT SECTION ================= */}

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="ram-section scroll-mt-[90px] bg-[#f5f6f8] px-5 py-20 md:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold tracking-[0.2em] text-[#c18a35]">
              हमसे संपर्क करें
            </span>

            <h2 className="mt-3 text-3xl font-black text-[#172743] sm:text-4xl">
              संपर्क एवं सुझाव
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500">
              आपके सुझाव, विचार और सहयोग हमारे लिए महत्वपूर्ण हैं। संगठन, सदस्यता या जनहित
              से जुड़े विषयों पर हमसे संपर्क करें।
            </p>
          </div>

          <div className="rounded-2xl bg-white p-7 shadow-xl sm:p-10 lg:p-12">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c18a35]">
                Get In Touch
              </span>

              <h3 className="mt-3 text-2xl font-black text-[#172743] sm:text-3xl">
                अपना संदेश भेजें
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                संगठन, सदस्यता या जनहित से जुड़े विषयों पर अपना संदेश हमें भेजें।
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Connect your contact API here.
              }}
              className="space-y-5"
            >
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  आपका नाम *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="अपना पूरा नाम लिखें"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  मोबाइल नंबर *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="10 अंकों का मोबाइल नंबर"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  ईमेल (वैकल्पिक)
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="आपका ईमेल पता"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  संपर्क का विषय *
                </label>
                <select
                  name="subject"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-600 outline-none focus:border-[#c18a35] focus:bg-white"
                >
                  <option value="" disabled>
                    विषय चुनें
                  </option>
                  <option value="membership">सदस्यता संबंधी जानकारी</option>
                  <option value="organization">संगठन से जुड़ना</option>
                  <option value="suggestion">सुझाव एवं विचार</option>
                  <option value="support">सहयोग संबंधी जानकारी</option>
                  <option value="other">अन्य विषय</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  आपका संदेश *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="अपना संदेश यहाँ लिखें..."
                  className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-[#c18a35] focus:bg-white focus:ring-2 focus:ring-[#c18a35]/10"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#d99027] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#bd7618] hover:shadow-lg"
              >
                संदेश भेजें →
              </button>

              <p className="text-center text-xs leading-5 text-slate-400">
                आपकी जानकारी का उपयोग केवल आपके अनुरोध के संबंध में संपर्क करने के लिए किया
                जाएगा।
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
              आपका सहयोग, हमारी शक्ति
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl">
              आपका सहयोग,
              <span className="block text-[#efbd62]">संगठन की शक्ति।</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
              राष्ट्रीय अधिकार मोर्चा के संगठनात्मक एवं जनहित के प्रयासों में आपकी भागीदारी
              महत्वपूर्ण है। संगठन से जुड़कर अपने सुझाव और सहयोग साझा करें।
            </p>
          </div>

          {/* Support Cards */}
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#d99027]/15 text-3xl">
                🤝
              </div>

              <h3 className="text-xl font-bold text-[#efbd62]">संगठन से जुड़ें</h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                सदस्य बनकर संगठन की गतिविधियों और जनहित के कार्यों में अपनी भागीदारी दर्ज
                करें।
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
                सदस्य बनें →
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#d99027]/15 text-3xl">
                💡
              </div>

              <h3 className="text-xl font-bold text-[#efbd62]">
                अपने सुझाव साझा करें
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                समाज, शिक्षा, रोजगार और नागरिक अधिकारों से जुड़े अपने विचार हमारे साथ
                साझा करें।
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
                सुझाव भेजें →
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#d99027]/15 text-3xl">
                🛡️
              </div>

              <h3 className="text-xl font-bold text-[#efbd62]">
                पारदर्शी सहयोग
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                संगठन को सहयोग देने संबंधी अधिकृत जानकारी और प्रक्रिया के लिए संपर्क करें।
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
                संपर्क करें →
              </button>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 rounded-2xl border border-[#efbd62]/30 bg-[#efbd62]/10 p-7 text-center sm:p-10">
            <h3 className="text-2xl font-black text-white sm:text-3xl">
              आइए, मिलकर आगे बढ़ें।
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              आपका विचार और आपकी भागीदारी समाज में सकारात्मक बदलाव की दिशा में
              महत्वपूर्ण हो सकती है।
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
              सदस्यता के लिए जुड़ें →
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
