import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EventSection from './components/EventSection';

import { fetchPublicEventList } from '../../redux/apis/event';
import { useTranslation } from '../../i18n/useTranslation';

export default function EventPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadEvents = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await dispatch(
          fetchPublicEventList({
            status: 'ALL',
            page: 1,
            limit: 50,
          })
        );

        if (!isMounted) return;

        if (response?.success) {
          const data = response.data?.data ?? response.data;

          setEvents(Array.isArray(data) ? data : data?.events || []);
        } else {
          setEvents([]);
          setError(response?.message || t('events.loadError'));
        }
      } catch (err) {
        if (!isMounted) return;

        console.error('Public event loading error:', err);

        setEvents([]);
        setError(
          err?.response?.data?.message ||
            err?.message ||
            t('events.loadErrorRetry')
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadEvents();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 pt-[76px]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#79142f] px-5 py-16 text-white md:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#efbd62]/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#efbd62]">
              Rashtriya Adhikar Morcha
            </span>

            <h1 className="mt-5 text-4xl font-black md:text-6xl">
              {t('events.title')}
            </h1>

            <h2 className="mt-4 text-xl font-bold text-[#efbd62] md:text-2xl">
              {t('events.subtitleHi')}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
              {t('events.description')}
            </p>
          </div>
        </section>

        {/* Events Listing */}
        <EventSection
          events={events}
          loading={loading}
          error={error}
          title={t('eventPage.listTitle')}
          subtitle={t('eventPage.listSubtitle')}
          description={t('eventPage.listDescription')}
          showFilters={true}
          limit={null}
        />
      </main>

      <Footer />
    </>
  );
}
