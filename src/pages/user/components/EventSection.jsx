import { useMemo, useState } from 'react';

import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowUpRight,
  RefreshCw,
} from 'lucide-react';

const FILTERS = [
  { label: 'All Events', value: 'all' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Past Events', value: 'past' },
];

const CATEGORY_LABELS = {
  MEETING: 'Meeting',
  SOCIAL_WORK: 'Social Work',
  CONFERENCE: 'Conference',
  RALLY: 'Rally',
  CAMPAIGN: 'Campaign',
  TRAINING: 'Training',
  OTHER: 'Other',
};

const parseEventDate = (value) => {
  if (!value) return null;

  const dateString = String(value).slice(0, 10);
  const [year, month, day] = dateString.split('-').map(Number);

  if (!year || !month || !day) return null;

  const date = new Date(year, month - 1, day);

  return Number.isNaN(date.getTime()) ? null : date;
};

const getToday = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

const isPastEvent = (event) => {
  if (event.status === 'COMPLETED') return true;

  const eventDate = parseEventDate(event.eventDate);

  if (!eventDate) return false;

  return eventDate < getToday();
};

const isUpcomingEvent = (event) => {
  if (event.status !== 'UPCOMING') return false;

  const eventDate = parseEventDate(event.eventDate);

  if (!eventDate) return false;

  return eventDate >= getToday();
};

const formatDate = (date) => {
  const parsedDate = parseEventDate(date);

  if (!parsedDate) return 'Date not available';

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatTime = (time) => {
  if (!time) return '';

  const [hours, minutes] = time.split(':').map(Number);

  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return time;
  }

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const getCategoryLabel = (category) => {
  return CATEGORY_LABELS[category] || category || 'Event';
};

const getEventStatus = (event) => {
  if (event.status === 'CANCELLED') {
    return {
      label: 'CANCELLED',
      className: 'bg-red-50 text-red-700',
    };
  }

  if (isPastEvent(event)) {
    return {
      label: 'COMPLETED',
      className: 'bg-slate-100 text-slate-600',
    };
  }

  return {
    label: 'UPCOMING',
    className: 'bg-emerald-50 text-emerald-700',
  };
};

export default function EventSection({
  events = [],
  title = 'Our Events',
  subtitle = 'Events & Activities',
  description = 'Explore our upcoming events and previous activities.',
  showFilters = true,
  limit = null,
  showViewAll = false,
  onViewAll,
  loading = false,
  error = '',
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredEvents = useMemo(() => {
    const filtered = events.filter((event) => {
      if (activeFilter === 'upcoming') {
        return isUpcomingEvent(event);
      }

      if (activeFilter === 'past') {
        return isPastEvent(event);
      }

      return true;
    });

    return filtered.sort((a, b) => {
      const dateA = parseEventDate(a.eventDate)?.getTime() || 0;
      const dateB = parseEventDate(b.eventDate)?.getTime() || 0;

      if (activeFilter === 'past') {
        return dateB - dateA;
      }

      return dateA - dateB;
    });
  }, [events, activeFilter]);

  const displayedEvents = limit
    ? filteredEvents.slice(0, limit)
    : filteredEvents;

  return (
    <section className="relative overflow-hidden bg-slate-50 px-4 py-10 sm:py-14 md:px-8 md:py-16">
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute -left-24 top-20 h-64 w-64 rounded-full bg-[#79142f]/[0.035] blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-[#d99428]/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-7xl max-sm:pr-12">
        {/* Heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 sm:gap-5 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.5px] text-[#b77924] sm:text-sm sm:tracking-[2px]">
              <span className="h-1 w-7 rounded-full bg-[#b77924]" />
              {subtitle}
            </p>

            <h2 className="mt-2 text-[30px] font-black leading-tight text-slate-900 sm:text-3xl md:text-4xl">
              {title}
            </h2>

            <div className="mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#79142f] to-[#d99428]" />

            <p className="mt-3 max-w-2xl text-[14px] leading-7 text-slate-500 sm:text-sm sm:leading-6">
              {description}
            </p>
          </div>

          {showViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="group flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-[#79142f] transition-all duration-300 hover:bg-[#79142f] hover:text-white hover:shadow-lg hover:shadow-[#79142f]/20"
            >
              View All Events
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>
          )}
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mb-7 flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  activeFilter === filter.value
                    ? 'bg-[#79142f] text-white shadow-md shadow-[#79142f]/20'
                    : 'border border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-[#79142f] hover:text-[#79142f]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
            <RefreshCw
              size={30}
              className="mx-auto animate-spin text-[#79142f]"
            />

            <p className="mt-4 text-sm font-medium text-slate-500">
              Loading events...
            </p>
          </div>
        ) : error ? (
          /* Error State */
          <div className="rounded-xl border border-red-100 bg-white py-14 text-center">
            <CalendarDays size={36} className="mx-auto text-red-300" />

            <h3 className="mt-3 font-bold text-slate-800">
              Unable to Load Events
            </h3>

            <p className="mt-2 text-sm text-slate-500">{error}</p>
          </div>
        ) : displayedEvents.length > 0 ? (
          /* Event Cards */
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {displayedEvents.map((event, index) => {
              const status = getEventStatus(event);

              const titleText =
                event.title?.en || event.title?.hi || 'Untitled Event';

              const descriptionText =
                event.description?.en ||
                event.description?.hi ||
                'More details about this event will be available soon.';

              const locationText = [event.location?.city, event.location?.state]
                .filter(Boolean)
                .join(', ');

              return (
                <article
                  key={event._id}
                  className="
                    group relative min-w-0 overflow-hidden rounded-2xl
                    border border-slate-200 bg-white
                    transition-all duration-500 ease-out
                    hover:-translate-y-2
                    hover:border-[#d99428]
                    hover:shadow-[0_20px_45px_rgba(80,20,30,0.16)]
                  "
                  style={{
                    animation: 'eventFadeUp 0.6s ease both',
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Gold top highlight */}
                  <div className="absolute left-0 right-0 top-0 z-20 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#79142f] via-[#d99428] to-[#f4d27c] transition-transform duration-500 group-hover:scale-x-100" />

                  {/* Cover Image */}
                  {event.coverImage && (
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={event.coverImage}
                        alt={titleText}
                        loading="lazy"
                        className="
                          h-full w-full object-cover
                          transition-transform duration-700 ease-out
                          group-hover:scale-110
                        "
                        onError={(e) => {
                          e.currentTarget.parentElement.style.display = 'none';
                        }}
                      />

                      {/* Image overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#300a17]/40 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

                      {/* Category badge */}
                      <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-[#79142f]/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:bg-[#b77924]">
                        {getCategoryLabel(event.category)}
                      </span>
                    </div>
                  )}

                  {/* Card Content */}
                  <div className="relative p-4 sm:p-5">
                    {/* Date and Status */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
                      <span className="flex min-w-0 items-center gap-2 text-[13px] font-semibold text-[#79142f] sm:text-sm">
                        <CalendarDays
                          size={17}
                          className="shrink-0 transition-transform duration-300 group-hover:rotate-12"
                        />
                        <span>{formatDate(event.eventDate)}</span>
                      </span>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-[9px] font-bold sm:text-[10px] ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </div>

                    {/* Category (when no image) */}
                    {!event.coverImage && (
                      <span className="text-xs font-bold uppercase tracking-wider text-[#b77924]">
                        {getCategoryLabel(event.category)}
                      </span>
                    )}

                    {/* Title */}
                    <h3 className="mt-2 break-words text-base font-bold leading-7 text-slate-900 transition-colors duration-300 group-hover:text-[#79142f] sm:text-lg">
                      {titleText}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 line-clamp-2 break-words text-[13px] leading-6 text-slate-500 sm:text-sm">
                      {descriptionText}
                    </p>

                    {/* Event Details */}
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 sm:mt-5">
                      {event.location?.venue && (
                        <div className="flex min-w-0 items-start gap-2 text-xs leading-5 text-slate-500">
                          <MapPin
                            size={15}
                            className="shrink-0 text-[#b77924] transition-transform duration-300 group-hover:scale-125"
                          />
                          <span className="min-w-0 break-words">
                            {event.location.venue}
                          </span>
                        </div>
                      )}

                      {event.startTime && (
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <Clock3
                            size={15}
                            className="shrink-0 text-[#b77924]"
                          />
                          {formatTime(event.startTime)}

                          {event.endTime && ` - ${formatTime(event.endTime)}`}
                        </div>
                      )}

                      {locationText && (
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <MapPin
                            size={15}
                            className="shrink-0 text-[#b77924]"
                          />
                          <span className="min-w-0 break-words">
                            {locationText}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Map Link */}
                    {event.location?.mapUrl && (
                      <a
                        href={event.location.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#79142f] transition-all duration-300 hover:gap-3 hover:text-[#b77924]"
                      >
                        View Location
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>
                    )}

                    {/* Bottom gold accent */}
                    <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#79142f] to-[#d99428] transition-all duration-500 group-hover:w-full" />
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="rounded-xl border border-dashed border-slate-300 bg-white py-14 text-center">
            <CalendarDays size={36} className="mx-auto text-slate-300" />

            <h3 className="mt-3 font-bold text-slate-800">No Events Found</h3>

            <p className="mt-1 text-sm text-slate-500">
              No events available in this category.
            </p>
          </div>
        )}
      </div>

      {/* Entry animation */}
      <style>{`
        @keyframes eventFadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .group,
          .group * {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
