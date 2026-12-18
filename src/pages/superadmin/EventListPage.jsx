// import { useCallback, useEffect, useState } from "react";
// import { useDispatch } from "react-redux";
// import { useSearchParams } from "react-router-dom";
// import toast from "react-hot-toast";

// import {
//   Plus,
//   RotateCcw,
//   Search,
//   CalendarDays,
//   MapPin,
//   Clock3,
//   RefreshCw,
// } from "lucide-react";

// import Pagination from "../../components/Pagination";

// import { fetchEventList, createEvent } from "../../redux/apis/event";
// import AddEventModal from "./components/AddEventModal";

// const CATEGORIES = [
//   { value: "MEETING", label: "Meeting" },
//   { value: "SOCIAL_WORK", label: "Social Work" },
//   { value: "CONFERENCE", label: "Conference" },
//   { value: "RALLY", label: "Rally" },
//   { value: "CAMPAIGN", label: "Campaign" },
//   { value: "TRAINING", label: "Training" },
//   { value: "OTHER", label: "Other" },
// ];

// const getResponseData = (response) =>
//   response?.data?.data ?? response?.data ?? {};

// const formatDate = (date) => {
//   if (!date) return "N/A";

//   return new Date(date).toLocaleDateString("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   });
// };

// const formatTime = (time) => {
//   if (!time) return "N/A";

//   const [hours, minutes] = time.split(":");
//   const date = new Date();
//   date.setHours(Number(hours), Number(minutes), 0, 0);

//   return date.toLocaleTimeString("en-IN", {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// };

// const getCategoryLabel = (category) =>
//   CATEGORIES.find((item) => item.value === category)?.label || category;

// const getStatusBadge = (status) => {
//   const styles = {
//     UPCOMING: "bg-green-100 text-green-700",
//     COMPLETED: "bg-gray-100 text-gray-700",
//     CANCELLED: "bg-red-100 text-red-700",
//   };

//   return (
//     <span
//       className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
//         styles[status] || "bg-gray-100 text-gray-600"
//       }`}
//     >
//       {status || "N/A"}
//     </span>
//   );
// };

// const EventListPage = () => {
//   const dispatch = useDispatch();
//   const [searchParams, setSearchParams] = useSearchParams();

//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [recallApi, setRecallApi] = useState(false);

//   const [searchInput, setSearchInput] = useState(
//     searchParams.get("eSearch") || ""
//   );

//   const [selectedCategory, setSelectedCategory] = useState(
//     searchParams.get("eCategory") || ""
//   );

//   const [selectedStatus, setSelectedStatus] = useState(
//     searchParams.get("eStatus") || "all"
//   );

//   const [selectedPublished, setSelectedPublished] = useState(
//     searchParams.get("ePublished") || "all"
//   );

//   const [pagination, setPagination] = useState({
//     currentPage: Math.max(1, Number(searchParams.get("ePage")) || 1),
//     totalPages: 1,
//     totalCount: 0,
//     limit: Math.min(
//       100,
//       Math.max(1, Number(searchParams.get("eLimit")) || 10)
//     ),
//   });

//   // --------------------------------------------------
//   // URL Parameters
//   // --------------------------------------------------

//   const updateUrlParams = useCallback(
//     (updates) => {
//       const params = new URLSearchParams(searchParams);

//       Object.entries(updates).forEach(([key, value]) => {
//         if (value !== undefined && value !== null && value !== "") {
//           params.set(key, String(value));
//         } else {
//           params.delete(key);
//         }
//       });

//       setSearchParams(params);
//     },
//     [searchParams, setSearchParams]
//   );

//   // --------------------------------------------------
//   // Fetch Events
//   // --------------------------------------------------

//   useEffect(() => {
//     let active = true;

//     const loadEvents = async () => {
//       try {
//         setLoading(true);

//         const params = {
//           search: searchInput.trim(),
//           category: selectedCategory,
//           page: pagination.currentPage,
//           limit: pagination.limit,
//           sortOrder: "1",
//         };

//         if (selectedStatus !== "all") {
//           params.status = selectedStatus;
//         }

//         if (selectedPublished !== "all") {
//           params.isPublished = selectedPublished;
//         }

//         const response = await dispatch(fetchEventList(params));

//         if (!active) return;

//         if (response?.success) {
//           const data = getResponseData(response);
//           const list = Array.isArray(data) ? data : data.events || [];

//           setEvents(list);

//           setPagination((prev) => ({
//             ...prev,
//             currentPage: Number(data.page) || prev.currentPage,
//             totalPages: Number(data.totalPages) || 1,
//             totalCount: Number(data.total) || 0,
//             limit: Number(data.limit) || prev.limit,
//           }));
//         } else {
//           setEvents([]);
//           setPagination((prev) => ({
//             ...prev,
//             totalCount: 0,
//             totalPages: 1,
//           }));

//           toast.error(response?.message || "Unable to fetch events");
//         }
//       } catch (error) {
//         if (!active) return;

//         console.error("Event loading error:", error);
//         setEvents([]);
//         toast.error(
//           error?.response?.data?.message ||
//             error?.message ||
//             "Unable to fetch events"
//         );
//       } finally {
//         if (active) setLoading(false);
//       }
//     };

//     loadEvents();

//     return () => {
//       active = false;
//     };
//   }, [
//     dispatch,
//     recallApi,
//     searchInput,
//     selectedCategory,
//     selectedStatus,
//     selectedPublished,
//     pagination.currentPage,
//     pagination.limit,
//   ]);

//   // --------------------------------------------------
//   // Search
//   // --------------------------------------------------

//   const handleSearch = (value) => {
//     setSearchInput(value);

//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//     }));

//     updateUrlParams({
//       eSearch: value,
//       ePage: 1,
//     });
//   };

//   // --------------------------------------------------
//   // Filters
//   // --------------------------------------------------

//   const handleCategoryChange = (value) => {
//     setSelectedCategory(value);

//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//     }));

//     updateUrlParams({
//       eCategory: value,
//       ePage: 1,
//     });
//   };

//   const handleStatusChange = (value) => {
//     setSelectedStatus(value);

//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//     }));

//     updateUrlParams({
//       eStatus: value === "all" ? "" : value,
//       ePage: 1,
//     });
//   };

//   const handlePublishedChange = (value) => {
//     setSelectedPublished(value);

//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//     }));

//     updateUrlParams({
//       ePublished: value === "all" ? "" : value,
//       ePage: 1,
//     });
//   };

//   // --------------------------------------------------
//   // Clear Filters
//   // --------------------------------------------------

//   const handleClearFilters = () => {
//     setSearchInput("");
//     setSelectedCategory("");
//     setSelectedStatus("all");
//     setSelectedPublished("all");

//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//     }));

//     updateUrlParams({
//       eSearch: "",
//       eCategory: "",
//       eStatus: "",
//       ePublished: "",
//       ePage: 1,
//     });
//   };

//   // --------------------------------------------------
//   // Pagination
//   // --------------------------------------------------

//   const handlePageChange = (page) => {
//     const nextPage = Number(page);

//     if (
//       Number.isInteger(nextPage) &&
//       nextPage >= 1 &&
//       nextPage <= pagination.totalPages
//     ) {
//       setPagination((prev) => ({
//         ...prev,
//         currentPage: nextPage,
//       }));

//       updateUrlParams({ ePage: nextPage });
//     }
//   };

//   const handleLimitChange = (value) => {
//     const limit = Number(value);

//     if (![10, 20, 50, 100].includes(limit)) return;

//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//       limit,
//     }));

//     updateUrlParams({
//       eLimit: limit,
//       ePage: 1,
//     });
//   };

//   // --------------------------------------------------
//   // Create Event
//   // --------------------------------------------------

//   const handleCreateEvent = async (payload) => {
//     try {
//       const response = await dispatch(createEvent(payload));

//       if (!response?.success) {
//         toast.error(response?.message || "Unable to create event");
//         return false;
//       }

//       toast.success("Event created successfully");
//       setShowAddModal(false);

//       setPagination((prev) => ({
//         ...prev,
//         currentPage: 1,
//       }));

//       updateUrlParams({ ePage: 1 });
//       setRecallApi((prev) => !prev);

//       return true;
//     } catch (error) {
//       console.error("Create event error:", error);

//       toast.error(
//         error?.response?.data?.message ||
//           error?.message ||
//           "Unable to create event"
//       );

//       return false;
//     }
//   };

//   // --------------------------------------------------
//   // UI
//   // --------------------------------------------------

//   return (
//     <div className="space-y-5 p-4">
//       {/* Page Heading */}
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">
//             <span className="text-primary">Event</span> Management
//           </h1>

//           <p className="mt-1 text-sm text-gray-500">
//             Manage upcoming events, meetings, conferences and activities.
//           </p>
//         </div>

//         <div className="flex flex-wrap items-center gap-3">
//           <div className="text-sm text-gray-500">
//             Total Events:{" "}
//             <span className="font-bold text-gray-800">
//               {pagination.totalCount}
//             </span>
//           </div>

//           <button
//             type="button"
//             onClick={() => setRecallApi((prev) => !prev)}
//             className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
//           >
//             <RefreshCw size={16} />
//             Refresh
//           </button>

//           <button
//             type="button"
//             onClick={() => setShowAddModal(true)}
//             className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
//           >
//             <Plus size={17} />
//             Add Event
//           </button>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
//         <div className="mb-3 flex items-center justify-between gap-3">
//           <div>
//             <h2 className="font-semibold text-gray-800">
//               Event Filters
//             </h2>
//             <p className="mt-1 text-xs text-gray-500">
//               Search and filter events by category, status and publication.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleClearFilters}
//             className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
//           >
//             <RotateCcw size={15} />
//             Clear
//           </button>
//         </div>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
//           {/* Search */}
//           <div>
//             <label className="mb-1.5 block text-xs font-medium text-gray-600">
//               Search Event
//             </label>

//             <div className="relative">
//               <Search
//                 size={16}
//                 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//               />

//               <input
//                 type="search"
//                 value={searchInput}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Title, description or location"
//                 className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
//               />
//             </div>
//           </div>

//           {/* Category */}
//           <div>
//             <label className="mb-1.5 block text-xs font-medium text-gray-600">
//               Event Category
//             </label>

//             <select
//               value={selectedCategory}
//               onChange={(e) => handleCategoryChange(e.target.value)}
//               className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
//             >
//               <option value="">All Categories</option>
//               {CATEGORIES.map((category) => (
//                 <option key={category.value} value={category.value}>
//                   {category.label}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Status */}
//           <div>
//             <label className="mb-1.5 block text-xs font-medium text-gray-600">
//               Event Status
//             </label>

//             <select
//               value={selectedStatus}
//               onChange={(e) => handleStatusChange(e.target.value)}
//               className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
//             >
//               <option value="all">All Statuses</option>
//               <option value="UPCOMING">Upcoming</option>
//               <option value="COMPLETED">Completed</option>
//               <option value="CANCELLED">Cancelled</option>
//             </select>
//           </div>

//           {/* Published */}
//           <div>
//             <label className="mb-1.5 block text-xs font-medium text-gray-600">
//               Publication
//             </label>

//             <select
//               value={selectedPublished}
//               onChange={(e) => handlePublishedChange(e.target.value)}
//               className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
//             >
//               <option value="all">All Events</option>
//               <option value="true">Published</option>
//               <option value="false">Draft</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Event Table */}
//       <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm custom-scrollbar">
//         <table className="min-w-full table-auto">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
//                 #
//               </th>
//               <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
//                 Event
//               </th>
//               <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
//                 Category
//               </th>
//               <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
//                 Date & Time
//               </th>
//               <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
//                 Location
//               </th>
//               <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
//                 Status
//               </th>
//               <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
//                 Published
//               </th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-200">
//             {loading ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="py-10 text-center text-sm text-gray-500"
//                 >
//                   Loading events...
//                 </td>
//               </tr>
//             ) : events.length === 0 ? (
//               <tr>
//                 <td
//                   colSpan={7}
//                   className="py-10 text-center text-sm font-medium text-gray-500"
//                 >
//                   No events found.
//                 </td>
//               </tr>
//             ) : (
//               events.map((event, index) => (
//                 <tr
//                   key={event._id}
//                   className="transition hover:bg-orange-50/40"
//                 >
//                   <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500">
//                     {(pagination.currentPage - 1) * pagination.limit +
//                       index +
//                       1}
//                   </td>

//                   <td className="min-w-[240px] px-5 py-4">
//                     <div className="flex items-start gap-3">
//                       {event.coverImage ? (
//                         <img
//                           src={event.coverImage}
//                           alt={event.title?.en || "Event"}
//                           className="h-14 w-16 rounded-lg border border-gray-200 object-cover"
//                         />
//                       ) : (
//                         <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-primary">
//                           <CalendarDays size={22} />
//                         </div>
//                       )}

//                       <div>
//                         <p className="font-semibold text-gray-800">
//                           {event.title?.en || "Untitled Event"}
//                         </p>

//                         {event.title?.hi && (
//                           <p className="mt-1 text-xs text-gray-500">
//                             {event.title.hi}
//                           </p>
//                         )}

//                         <p className="mt-1 line-clamp-2 max-w-xs text-xs text-gray-500">
//                           {event.description?.en || ""}
//                         </p>
//                       </div>
//                     </div>
//                   </td>

//                   <td className="whitespace-nowrap px-5 py-4">
//                     <span className="rounded-md bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700">
//                       {getCategoryLabel(event.category)}
//                     </span>
//                   </td>

//                   <td className="whitespace-nowrap px-5 py-4">
//                     <div className="flex items-center gap-2 text-sm text-gray-700">
//                       <CalendarDays size={15} className="text-gray-400" />
//                       {formatDate(event.eventDate)}
//                     </div>

//                     <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
//                       <Clock3 size={14} />
//                       {formatTime(event.startTime)}
//                     </div>
//                   </td>

//                   <td className="min-w-[160px] px-5 py-4">
//                     <div className="flex items-start gap-2 text-sm text-gray-700">
//                       <MapPin size={15} className="mt-0.5 shrink-0 text-gray-400" />
//                       <div>
//                         <p>{event.location?.city || "N/A"}</p>
//                         <p className="mt-1 text-xs text-gray-500">
//                           {event.location?.state || ""}
//                         </p>
//                       </div>
//                     </div>
//                   </td>

//                   <td className="whitespace-nowrap px-5 py-4">
//                     {getStatusBadge(event.status)}
//                   </td>

//                   <td className="whitespace-nowrap px-5 py-4">
//                     {event.isPublished ? (
//                       <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
//                         Published
//                       </span>
//                     ) : (
//                       <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
//                         Draft
//                       </span>
//                     )}
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <Pagination
//         pagination={pagination}
//         onPageChange={handlePageChange}
//         onLimitChange={handleLimitChange}
//       />

//       {/* Add Event Modal */}
//       <AddEventModal
//         isOpen={showAddModal}
//         onClose={() => setShowAddModal(false)}
//         onSubmit={handleCreateEvent}
//       />
//     </div>
//   );
// };

// export default EventListPage;

import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';

import {
  Plus,
  RotateCcw,
  Search,
  CalendarDays,
  MapPin,
  Clock3,
  RefreshCw,
  Pencil,
} from 'lucide-react';

import Pagination from '../../components/Pagination';

import {
  fetchEventList,
  createEvent,
  updateEvent,
} from '../../redux/apis/event';

import AddEventModal from './components/AddEventModal';

const CATEGORIES = [
  { value: 'MEETING', label: 'Meeting' },
  { value: 'SOCIAL_WORK', label: 'Social Work' },
  { value: 'CONFERENCE', label: 'Conference' },
  { value: 'RALLY', label: 'Rally' },
  { value: 'CAMPAIGN', label: 'Campaign' },
  { value: 'TRAINING', label: 'Training' },
  { value: 'OTHER', label: 'Other' },
];

const getResponseData = (response) =>
  response?.data?.data ?? response?.data ?? {};

const formatDate = (date) => {
  if (!date) return 'N/A';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return 'N/A';

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatTime = (time) => {
  if (!time) return 'N/A';

  const [hours, minutes] = time.split(':');
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const getCategoryLabel = (category) =>
  CATEGORIES.find((item) => item.value === category)?.label ||
  category ||
  'N/A';

const getStatusBadge = (status) => {
  const styles = {
    UPCOMING: 'bg-green-100 text-green-700',
    COMPLETED: 'bg-gray-100 text-gray-700',
    CANCELLED: 'bg-red-100 text-red-700',
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status || 'N/A'}
    </span>
  );
};

const EventListPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  // Listing
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recallApi, setRecallApi] = useState(false);

  // Add modal
  const [showAddModal, setShowAddModal] = useState(false);

  // Edit modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Search
  const [searchInput, setSearchInput] = useState(
    searchParams.get('eSearch') || ''
  );

  // Category
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('eCategory') || ''
  );

  // Event status
  const [selectedStatus, setSelectedStatus] = useState(
    searchParams.get('eStatus') || 'all'
  );

  // Publication status
  const [selectedPublished, setSelectedPublished] = useState(
    searchParams.get('ePublished') || 'all'
  );

  // Pagination
  const [pagination, setPagination] = useState({
    currentPage: Math.max(1, Number(searchParams.get('ePage')) || 1),
    totalPages: 1,
    totalCount: 0,
    limit: Math.min(100, Math.max(1, Number(searchParams.get('eLimit')) || 10)),
  });

  // --------------------------------------------------
  // URL Parameters
  // --------------------------------------------------

  const updateUrlParams = useCallback(
    (updates) => {
      const params = new URLSearchParams(searchParams);

      Object.entries(updates).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.set(key, String(value));
        } else {
          params.delete(key);
        }
      });

      setSearchParams(params);
    },
    [searchParams, setSearchParams]
  );

  // --------------------------------------------------
  // Fetch Events
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadEvents = async () => {
      try {
        setLoading(true);

        const params = {
          search: searchInput.trim(),
          page: pagination.currentPage,
          limit: pagination.limit,
          sortOrder: '1',
        };

        if (selectedCategory) {
          params.category = selectedCategory;
        }

        if (selectedStatus !== 'all') {
          params.status = selectedStatus;
        }

        if (selectedPublished !== 'all') {
          params.isPublished = selectedPublished;
        }

        const response = await dispatch(fetchEventList(params));

        if (!active) return;

        if (response?.success) {
          const data = getResponseData(response);

          const list = Array.isArray(data) ? data : data.events || [];

          const total = Number(data.total) || 0;
          const limit = Number(data.limit) || pagination.limit;

          setEvents(list);

          setPagination((prev) => ({
            ...prev,
            currentPage: Number(data.page) || prev.currentPage,
            totalPages:
              Number(data.totalPages) || Math.max(1, Math.ceil(total / limit)),
            totalCount: total,
            limit,
          }));
        } else {
          setEvents([]);

          setPagination((prev) => ({
            ...prev,
            totalCount: 0,
            totalPages: 1,
          }));

          toast.error(response?.message || 'Unable to fetch events');
        }
      } catch (error) {
        if (!active) return;

        console.error('Event loading error:', error);

        setEvents([]);

        toast.error(
          error?.response?.data?.message ||
            error?.message ||
            'Unable to fetch events'
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadEvents();

    return () => {
      active = false;
    };
  }, [
    dispatch,
    recallApi,
    searchInput,
    selectedCategory,
    selectedStatus,
    selectedPublished,
    pagination.currentPage,
    pagination.limit,
  ]);

  // --------------------------------------------------
  // Search
  // --------------------------------------------------

  const handleSearch = (value) => {
    setSearchInput(value);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      eSearch: value,
      ePage: 1,
    });
  };

  // --------------------------------------------------
  // Category Filter
  // --------------------------------------------------

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      eCategory: value,
      ePage: 1,
    });
  };

  // --------------------------------------------------
  // Status Filter
  // --------------------------------------------------

  const handleStatusChange = (value) => {
    setSelectedStatus(value);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      eStatus: value === 'all' ? '' : value,
      ePage: 1,
    });
  };

  // --------------------------------------------------
  // Publication Filter
  // --------------------------------------------------

  const handlePublishedChange = (value) => {
    setSelectedPublished(value);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      ePublished: value === 'all' ? '' : value,
      ePage: 1,
    });
  };

  // --------------------------------------------------
  // Clear Filters
  // --------------------------------------------------

  const handleClearFilters = () => {
    setSearchInput('');
    setSelectedCategory('');
    setSelectedStatus('all');
    setSelectedPublished('all');

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      eSearch: '',
      eCategory: '',
      eStatus: '',
      ePublished: '',
      ePage: 1,
    });
  };

  // --------------------------------------------------
  // Pagination
  // --------------------------------------------------

  const handlePageChange = (page) => {
    const nextPage = Number(page);

    if (
      Number.isInteger(nextPage) &&
      nextPage >= 1 &&
      nextPage <= pagination.totalPages
    ) {
      setPagination((prev) => ({
        ...prev,
        currentPage: nextPage,
      }));

      updateUrlParams({
        ePage: nextPage,
      });
    }
  };

  // --------------------------------------------------
  // Create Event
  // --------------------------------------------------

  const handleCreateEvent = async (payload) => {
    try {
      const response = await dispatch(createEvent(payload));

      if (!response?.success) {
        toast.error(response?.message || 'Unable to create event');

        return false;
      }

      toast.success('Event created successfully');

      setShowAddModal(false);

      setPagination((prev) => ({
        ...prev,
        currentPage: 1,
      }));

      updateUrlParams({
        ePage: 1,
      });

      setRecallApi((prev) => !prev);

      return true;
    } catch (error) {
      console.error('Create event error:', error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Unable to create event'
      );

      return false;
    }
  };

  // --------------------------------------------------
  // Open Edit Modal
  // --------------------------------------------------

  const handleOpenEditModal = (event) => {
    setSelectedEvent(event);
    setShowEditModal(true);
  };

  // --------------------------------------------------
  // Close Edit Modal
  // --------------------------------------------------

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setSelectedEvent(null);
  };

  // --------------------------------------------------
  // Update Event
  // --------------------------------------------------

  const handleUpdateEvent = async (payload) => {
    if (!selectedEvent?._id) {
      toast.error('Please select an event');
      return false;
    }

    try {
      const response = await dispatch(updateEvent(selectedEvent._id, payload));

      if (!response?.success) {
        toast.error(response?.message || 'Unable to update event');

        return false;
      }

      toast.success('Event updated successfully');

      handleCloseEditModal();

      setRecallApi((prev) => !prev);

      return true;
    } catch (error) {
      console.error('Update event error:', error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Unable to update event'
      );

      return false;
    }
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="space-y-5 p-4">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            <span className="text-primary">Event</span> Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage upcoming events, meetings, conferences and organizational
            activities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="text-sm text-gray-500">
            Total Events:{' '}
            <span className="font-bold text-gray-800">
              {pagination.totalCount}
            </span>
          </div>

          {/* Refresh */}
          <button
            type="button"
            onClick={() => setRecallApi((prev) => !prev)}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>

          {/* Add Event */}
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            <Plus size={17} />
            Add Event
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-gray-800">Event Filters</h2>

            <p className="mt-1 text-xs text-gray-500">
              Search and filter events by category, status and publication.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClearFilters}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
          >
            <RotateCcw size={15} />
            Clear
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {/* Search */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Search Event
            </label>

            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={searchInput}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Title, description or location"
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Event Category
            </label>

            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="">All Categories</option>

              {CATEGORIES.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Event Status */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Event Status
            </label>

            <select
              value={selectedStatus}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="all">All Statuses</option>
              <option value="UPCOMING">Upcoming</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          {/* Publication */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Publication
            </label>

            <select
              value={selectedPublished}
              onChange={(e) => handlePublishedChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="all">All Events</option>
              <option value="true">Published</option>
              <option value="false">Draft</option>
            </select>
          </div>
        </div>
      </div>

      {/* Event Listing Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm custom-scrollbar">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                #
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Event
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Category
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Date & Time
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Location
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Status
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Published
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-sm text-gray-500"
                >
                  Loading events...
                </td>
              </tr>
            ) : events.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-sm font-medium text-gray-500"
                >
                  No events found.
                </td>
              </tr>
            ) : (
              events.map((event, index) => (
                <tr
                  key={event._id}
                  className="transition hover:bg-orange-50/40"
                >
                  {/* Index */}
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500">
                    {(pagination.currentPage - 1) * pagination.limit +
                      index +
                      1}
                  </td>

                  {/* Event */}
                  <td className="min-w-[240px] px-5 py-4">
                    <div className="flex items-start gap-3">
                      {event.coverImage ? (
                        <img
                          src={event.coverImage}
                          alt={event.title?.en || 'Event'}
                          className="h-14 w-16 shrink-0 rounded-lg border border-gray-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-primary">
                          <CalendarDays size={22} />
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-gray-800">
                          {event.title?.en || 'Untitled Event'}
                        </p>

                        {event.title?.hi && (
                          <p className="mt-1 text-xs text-gray-500">
                            {event.title.hi}
                          </p>
                        )}

                        <p className="mt-1 line-clamp-2 max-w-xs text-xs text-gray-500">
                          {event.description?.en || ''}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className="rounded-md bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700">
                      {getCategoryLabel(event.category)}
                    </span>
                  </td>

                  {/* Date and Time */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <CalendarDays size={15} className="text-gray-400" />
                      {formatDate(event.eventDate)}
                    </div>

                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <Clock3 size={14} />
                      {formatTime(event.startTime)}
                    </div>

                    {event.endTime && (
                      <div className="mt-1 pl-5 text-xs text-gray-400">
                        Until {formatTime(event.endTime)}
                      </div>
                    )}
                  </td>

                  {/* Location */}
                  <td className="min-w-[160px] px-5 py-4">
                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <MapPin
                        size={15}
                        className="mt-0.5 shrink-0 text-gray-400"
                      />

                      <div>
                        <p>{event.location?.city || 'N/A'}</p>

                        <p className="mt-1 text-xs text-gray-500">
                          {event.location?.state || ''}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="whitespace-nowrap px-5 py-4">
                    {getStatusBadge(event.status)}
                  </td>

                  {/* Published */}
                  <td className="whitespace-nowrap px-5 py-4">
                    {event.isPublished ? (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        Published
                      </span>
                    ) : (
                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                        Draft
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(event)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination pagination={pagination} onPageChange={handlePageChange} />

      {/* Add Event Modal */}
      <AddEventModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleCreateEvent}
      />

      {/* Edit Event Modal */}
      <AddEventModal
        isOpen={showEditModal}
        event={selectedEvent}
        onClose={handleCloseEditModal}
        onSubmit={handleUpdateEvent}
      />
    </div>
  );
};

export default EventListPage;
