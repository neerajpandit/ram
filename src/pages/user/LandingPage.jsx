import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Navbar, { NAV_ITEMS } from './components/Navbar';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  HeartPulse,
  Scale,
  ShieldCheck,
  Sprout,
} from 'lucide-react';
import { fetchStateList } from '../../redux/apis/stateDist';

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

  useEffect(() => {
    dispatch(fetchStateList({ limit: 100 }));
  }, [dispatch]);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };
  // Handle section navigation when Landing Page is opened from another route.
  // Example: /join-as-member -> /#vision
  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionId = location.hash.replace('#', '');

    if (!sectionId) {
      window.scrollTo({
        top: 0,
        behavior: 'instant',
      });
      return;
    }

    let timeoutId;

    const scrollToTarget = () => {
      const section = document.getElementById(sectionId);

      if (!section) {
        console.warn(`Section not found: ${sectionId}`);
        return;
      }

      const navbarHeight = 76;

      const sectionPosition =
        section.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: sectionPosition - navbarHeight,
        behavior: 'smooth',
      });
    };

    // Wait until the page has rendered
    timeoutId = setTimeout(scrollToTarget, 300);

    return () => clearTimeout(timeoutId);
  }, [location.pathname, location.hash, location.key]);

  const handleJoin = () => navigate('/join-as-member');

  return (
    <main className="ram-site min-h-screen bg-white text-slate-800">
      <Navbar />

      {/* HOME / HERO */}
      {/* <section id="home" className="ram-section scroll-mt-[76px] relative flex min-h-[700px] items-center overflow-hidden bg-[#071a38] pt-[76px]">
        <div className="absolute inset-0">
          <img
            src="/alankar-journey.webp"
            alt=""
            className="h-[500px] w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061630] via-[#071a38]/95 to-[#071a38]/35" />
          <div className="absolute inset-0 bg-[#071a38]/15" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-6 py-20 md:px-12 lg:grid-cols-[1.05fr_.95fr] lg:px-20 lg:py-24">
          <div className="max-w-[660px]">
            <p className="mb-4 text-sm font-bold tracking-wide text-[#e5b45c] sm:text-base">
              जनता की अपनी पार्टी
            </p>
            <h1 className="text-4xl font-black leading-[1.2] text-white sm:text-5xl md:text-6xl xl:text-[68px]">
              अधिकार हमारा,
              <span className="mt-2 block text-[#efbd62]">संकल्प हमारा।</span>
            </h1>
            <p className="mt-7 max-w-[590px] text-base leading-8 text-slate-200 sm:text-lg">
              सम्मान, समान अवसर, शिक्षा, स्वास्थ्य, रोजगार और न्याय के संकल्प के साथ
              एक सशक्त एवं समावेशी भारत की दिशा में प्रयास।
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleJoin}
                className="rounded-md bg-[#d99428] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#bd7818]"
              >
                पार्टी से जुड़ें <ArrowUpRight className="ml-1 inline" size={17} />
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

        <div className="absolute bottom-0 left-0 right-0 z-10 bg-[#79142f]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-4 py-5 md:grid-cols-4 md:px-10">
            {PILLARS.slice(0, 4).map((pillar) => (
              <div
                key={pillar.number}
                className="flex items-center justify-center gap-3 border-white/20 px-2 py-2 text-center md:border-r last:border-r-0"
              >
                <span className="font-serif text-lg font-bold text-[#efbd62]">{pillar.number}</span>
                <span className="text-xs font-semibold text-white sm:text-sm">{pillar.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <section
        id="home"
        className="ram-section scroll-mt-[76px] relative flex min-h-[740px] items-center overflow-hidden bg-[#071a38] pt-[76px]"
      >
        {/* Full Background Image */}
        <div className="absolute inset-0">
          <img
            src="/alankar-journey.webp"
            alt="Journey of Alankar Agnihotri"
            className="mt-20 h-[950px] w-full object-cover object-center"
          />

          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061630]/75 via-[#071a38]/45 to-[#071a38]/15" />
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
      <section
        id="join"
        className="ram-section scroll-mt-[76px] bg-gradient-to-r from-[#d78a20] to-[#efbd62] px-5 py-16 text-white md:px-10 lg:py-20"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-white/90">
              आपकी भागीदारी महत्वपूर्ण है
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              आइए, बदलाव की इस यात्रा से जुड़ें।
            </h2>
            <p className="mt-4 text-base leading-7 text-white/90">
              राष्ट्रीय अधिकार मोर्चा से जुड़कर संगठनात्मक और जनहित के कार्यों में अपनी
              भागीदारी दर्ज करें।
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[250px]">
            <button
              type="button"
              onClick={handleJoin}
              className="rounded-md bg-[#102344] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#071630]"
            >
              सदस्यता के लिए आवेदन करें{' '}
              <ArrowUpRight className="ml-1 inline" size={16} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/join-as-member?type=position')}
              className="rounded-md border border-white/80 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              पद हेतु आवेदन करें <ArrowUpRight className="ml-1 inline" size={16} />
            </button>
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

      {/* CONTACT / FOOTER */}
      <footer
        id="footer"
        className="ram-section scroll-mt-[76px] bg-[#64132a] px-5 py-14 text-white md:px-10"
      >
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/party-logo.webp"
                alt="R.A.M. लोगो"
                className="h-12 w-16 rounded bg-white object-contain p-1"
              />
              <h2 className="text-xl font-black">
                राष्ट्रीय अधिकार मोर्चा (R.A.M.)
              </h2>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
              सम्मान, अधिकार, न्याय और समान अवसर पर आधारित समाज के निर्माण के संकल्प के
              साथ।
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold text-[#efbd62]">
              महत्वपूर्ण लिंक
            </h3>
            <div className="flex flex-col items-start gap-3 text-sm text-white/80">
              {NAV_ITEMS.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-[#efbd62]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold text-[#efbd62]">संपर्क</h3>
            <p className="text-sm leading-7 text-white/80">
              राष्ट्रीय अधिकार मोर्चा
              <br />
              संपर्क विवरण यहाँ जोड़ें।
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#efbd62] hover:text-white"
            >
              संपर्क करें <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-[1200px] border-t border-white/15 pt-6 text-center text-xs text-white/55 md:text-left">
          © {new Date().getFullYear()} राष्ट्रीय अधिकार मोर्चा (R.A.M.). सर्वाधिकार
          सुरक्षित।
        </div>
      </footer>
    </main>
  );
};

export default LandingPage;
