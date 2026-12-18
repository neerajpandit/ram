import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EventSection from './components/EventSection';

import { fetchPublicEventList } from '../../redux/apis/event';

export default function EventPage() {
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
          setError(response?.message || 'Unable to load events.');
        }
      } catch (err) {
        if (!isMounted) return;

        console.error('Public event loading error:', err);

        setEvents([]);
        setError(
          err?.response?.data?.message ||
            err?.message ||
            'Unable to load events. Please try again.'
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
              Events & Programs
            </h1>

            <h2 className="mt-4 text-xl font-bold text-[#efbd62] md:text-2xl">
              कार्यक्रम एवं गतिविधियां
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
              Explore our upcoming programs, public meetings, conferences and
              previous events organized by Rashtriya Adhikar Morcha.
            </p>
          </div>
        </section>

        {/* Events Listing */}
        <EventSection
          events={events}
          loading={loading}
          error={error}
          title="Explore All Events"
          subtitle="Our Events"
          description="Stay connected with our upcoming programs and explore our previous activities."
          showFilters={true}
          limit={null}
        />
      </main>

      <Footer />
    </>
  );
}
