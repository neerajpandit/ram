import React, { useMemo, useState } from 'react';
import {
  Search,
  Play,
  X,
  Image as ImageIcon,
  Video,
  CalendarDays,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Filter,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useTranslation } from '../../i18n/useTranslation';

// Replace these sample assets with actual RAM media.
const MEDIA_ITEMS = [
  {
    id: 1,
    title: 'जनसभा एवं पार्टी कार्यक्रम',
    category: 'Rally',
    type: 'image',
    image: '/DSC00996.JPG',
    date: '2026-12-01',
    location: 'Uttar Pradesh',
  },
  {
    id: 2,
    title: 'पार्टी का विशेष संबोधन',
    category: 'Events',
    type: 'video',
    videoUrl: 'https://youtu.be/fJXCxVf8bto',
    date: '2026-11-25',
    location: 'Lucknow',
  },
  {
    id: 3,
    title: 'सामाजिक कार्यक्रम',
    category: 'Social Work',
    type: 'image',
    image: '/DSC00964.JPG',
    date: '2026-11-20',
    location: 'Uttar Pradesh',
  },
  {
    id: 4,
    title: 'कार्यकर्ता सम्मेलन',
    category: 'Meetings',
    type: 'video',
    videoUrl: 'https://www.youtube.com/watch?v=rTQYQACojW4',
    date: '2026-11-15',
    location: 'Lucknow',
  },
  {
    id: 5,
    title: 'जनसंपर्क अभियान',
    category: 'Rally',
    type: 'image',
    image: '/DSC00917.JPG',
    date: '2026-11-10',
    location: 'Uttar Pradesh',
  },
  {
    id: 6,
    title: 'संगठन की बैठक',
    category: 'Meetings',
    type: 'image',
    image: '/ram.jpg',
    date: '2026-11-05',
    location: 'Lucknow',
  },
];

const FILTERS = [
  { label: 'All Media', value: 'all' },
  { label: 'Photos', value: 'image' },
  { label: 'Videos', value: 'video' },
];

const CATEGORIES = [
  'All Categories',
  'Rally',
  'Events',
  'Meetings',
  'Social Work',
];
const getYouTubeVideoId = (url) => {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, '');

    if (hostname === 'youtu.be') {
      return parsedUrl.pathname.slice(1).split('/')[0] || null;
    }

    if (
      hostname === 'youtube.com' ||
      hostname === 'm.youtube.com' ||
      hostname === 'youtube-nocookie.com'
    ) {
      if (parsedUrl.pathname === '/watch') {
        return parsedUrl.searchParams.get('v');
      }

      const match = parsedUrl.pathname.match(
        /^\/(?:embed|shorts|live)\/([^/?]+)/
      );

      return match?.[1] || null;
    }

    return null;
  } catch {
    return null;
  }
};

const getYouTubeThumbnail = (url) => {
  const videoId = getYouTubeVideoId(url);

  return videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : '/images/video-placeholder.jpg';
};

const PAGE_SIZE = 9;

const MediaGallery = () => {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState('All Categories');

  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedMedia, setSelectedMedia] = useState(null);

  const filteredMedia = useMemo(() => {
    return MEDIA_ITEMS.filter((item) => {
      const matchesType = activeFilter === 'all' || item.type === activeFilter;

      const matchesCategory =
        activeCategory === 'All Categories' || item.category === activeCategory;

      const matchesSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesType && matchesCategory && matchesSearch;
    });
  }, [activeFilter, activeCategory, search]);

  const visibleMedia = filteredMedia.slice(0, visibleCount);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setVisibleCount(PAGE_SIZE);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
  };

  const closeModal = () => setSelectedMedia(null);

  const currentIndex = selectedMedia
    ? filteredMedia.findIndex((item) => item.id === selectedMedia.id)
    : -1;

  const navigateMedia = (direction) => {
    if (currentIndex === -1 || !filteredMedia.length) return;

    const nextIndex =
      (currentIndex + direction + filteredMedia.length) % filteredMedia.length;

    setSelectedMedia(filteredMedia[nextIndex]);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-10 pt-[76px]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#79142f] px-5 py-12 text-white md:py-8">
          <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-[1200px] text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#efbd62]">
              Rashtriya Adhikar Morcha
            </span>

            <h1 className="mt-4 text-4xl font-black md:text-6xl">
              {t('mediaGallery.title')}
            </h1>

            <h2 className="mt-4 text-xl font-bold text-[#efbd62] md:text-2xl">
              हमारी गतिविधियाँ, हमारी पहचान
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
              पार्टी के कार्यक्रमों, जनसभाओं, बैठकों और सामाजिक गतिविधियों की तस्वीरें और
              वीडियो देखें।
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 lg:px-16">
          {/* Filter Header */}
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#b77924]">
                Explore Our Collection
              </p>

              <h2 className="mt-2 text-2xl font-black text-slate-900 md:text-3xl">
                Photo & Video Gallery
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Explore moments from our activities and events.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:max-w-sm">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder={t('mediaGallery.searchPlaceholder')}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#79142f] focus:ring-2 focus:ring-[#79142f]/10"
              />
            </div>
          </div>

          {/* Type Filters */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => handleFilterChange(filter.value)}
                className={`rounded-full px-6 py-3 text-sm font-bold transition ${
                  activeFilter === filter.value
                    ? 'bg-[#79142f] text-white shadow-md'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#79142f] hover:text-[#79142f]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Category Filters */}
          <div className="mb-9 flex flex-wrap items-center gap-2">
            <Filter size={17} className="mr-1 text-slate-400" />

            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === category
                    ? 'border-[#d99428] bg-[#fff8eb] text-[#79142f]'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-[#d99428]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-700">
              {filteredMedia.length} items found
            </p>

            <span className="text-xs text-slate-400">Photos & Videos</span>
          </div>

          {/* Media Cards */}
          {visibleMedia.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleMedia.map((item) => (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Media Preview */}
                  <button
                    type="button"
                    onClick={() => setSelectedMedia(item)}
                    className="relative block aspect-[16/11] w-full overflow-hidden bg-slate-200 text-left"
                    aria-label={`View ${item.title}`}
                  >
                    {/* <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    /> */}
                    <img
                      src={
                        item.type === 'video'
                          ? getYouTubeThumbnail(item.videoUrl)
                          : item.image
                      }
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = '/images/video-placeholder.jpg';
                      }}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                    {/* Type Badge */}
                    <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-slate-800">
                      {item.type === 'video' ? (
                        <Video size={14} className="text-[#79142f]" />
                      ) : (
                        <ImageIcon size={14} className="text-[#79142f]" />
                      )}

                      {item.type === 'video' ? 'VIDEO' : 'PHOTO'}
                    </span>

                    {/* Play Button */}
                    {item.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-[#79142f]/90 text-white shadow-xl transition group-hover:scale-110">
                          <Play size={25} fill="white" />
                        </div>
                      </div>
                    )}

                    {/* Title */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-lg font-bold text-white">
                        {item.title}
                      </h3>
                    </div>
                  </button>

                  {/* Card Details */}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {item.date}
                      </span>

                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="rounded-md bg-[#fff5e7] px-3 py-1.5 text-xs font-bold text-[#79142f]">
                        {item.category}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedMedia(item)}
                        className="text-sm font-bold text-[#79142f] hover:text-[#d99428]"
                      >
                        {item.type === 'video' ? 'Watch Video' : 'View Photo'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
              <ImageIcon size={45} className="mx-auto text-slate-300" />

              <h3 className="mt-4 text-xl font-bold text-slate-800">
                No media found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try another search or filter.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setActiveFilter('all');
                  setActiveCategory('All Categories');
                }}
                className="mt-5 rounded-lg bg-[#79142f] px-5 py-3 text-sm font-bold text-white"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Load More */}
          {visibleCount < filteredMedia.length && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="rounded-xl bg-[#79142f] px-9 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-[#5e1025]"
              >
                Load More
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Media Preview Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute -right-2 -top-12 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 sm:right-0"
              aria-label="Close preview"
            >
              <X size={25} />
            </button>

            {/* Previous */}
            {filteredMedia.length > 1 && (
              <button
                type="button"
                onClick={() => navigateMedia(-1)}
                className="absolute -left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/90 sm:-left-12"
                aria-label="Previous media"
              >
                <ChevronLeft size={25} />
              </button>
            )}

            {/* Next */}
            {filteredMedia.length > 1 && (
              <button
                type="button"
                onClick={() => navigateMedia(1)}
                className="absolute -right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white hover:bg-black/90 sm:-right-12"
                aria-label="Next media"
              >
                <ChevronRight size={25} />
              </button>
            )}

            {/* Image / Video */}
            <div className="overflow-hidden rounded-xl bg-black">
              {selectedMedia.type === 'video' ? (
                (() => {
                  const videoId = getYouTubeVideoId(selectedMedia.videoUrl);

                  return videoId ? (
                    <iframe
                      key={videoId}
                      src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                      title={selectedMedia.title}
                      className="aspect-video w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                    />
                  ) : (
                    <div className="p-10 text-center text-white">
                      Invalid YouTube video URL.
                    </div>
                  );
                })()
              ) : (
                <img
                  src={selectedMedia.image}
                  alt={selectedMedia.title}
                  className="max-h-[75vh] w-full object-contain"
                />
              )}
            </div>

            <div className="mt-4 text-white">
              <h3 className="text-lg font-bold">{selectedMedia.title}</h3>

              <p className="mt-1 text-sm text-white/60">
                {selectedMedia.category} • {selectedMedia.date} •{' '}
                {selectedMedia.location}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default MediaGallery;
