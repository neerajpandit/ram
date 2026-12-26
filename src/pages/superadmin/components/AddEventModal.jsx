// import { useState } from "react";
// import { X, CalendarDays } from "lucide-react";

// const initialForm = {
//   title: { en: "", hi: "" },
//   description: { en: "", hi: "" },
//   category: "MEETING",
//   eventDate: "",
//   startTime: "",
//   endTime: "",
//   location: {
//     venue: "",
//     city: "",
//     district: "",
//     state: "",
//     address: "",
//     mapUrl: "",
//   },
//   status: "UPCOMING",
//   isPublished: false,
//   coverImage: "",
// };

// const CATEGORIES = [
//   { value: "MEETING", label: "Meeting" },
//   { value: "SOCIAL_WORK", label: "Social Work" },
//   { value: "CONFERENCE", label: "Conference" },
//   { value: "RALLY", label: "Rally" },
//   { value: "CAMPAIGN", label: "Campaign" },
//   { value: "TRAINING", label: "Training" },
//   { value: "OTHER", label: "Other" },
// ];

// const inputClass =
//   "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

// const labelClass =
//   "mb-1.5 block text-xs font-semibold text-gray-600";

// const AddEventModal = ({ isOpen, onClose, onSubmit }) => {
//   const [form, setForm] = useState(initialForm);
//   const [submitting, setSubmitting] = useState(false);

//   if (!isOpen) return null;

//   const updateField = (field, value) => {
//     setForm((prev) => ({ ...prev, [field]: value }));
//   };

//   const updateNestedField = (section, field, value) => {
//     setForm((prev) => ({
//       ...prev,
//       [section]: {
//         ...prev[section],
//         [field]: value,
//       },
//     }));
//   };

//   const handleClose = () => {
//     if (submitting) return;
//     setForm(initialForm);
//     onClose();
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.title.en.trim()) {
//       return;
//     }

//     if (!form.location.city.trim() || !form.location.state.trim()) {
//       return;
//     }

//     setSubmitting(true);

//     try {
//       const success = await onSubmit({
//         ...form,
//         title: {
//           en: form.title.en.trim(),
//           hi: form.title.hi.trim(),
//         },
//         description: {
//           en: form.description.en.trim(),
//           hi: form.description.hi.trim(),
//         },
//         location: {
//           ...form.location,
//           venue: form.location.venue.trim(),
//           city: form.location.city.trim(),
//           district: form.location.district.trim(),
//           state: form.location.state.trim(),
//           address: form.location.address.trim(),
//           mapUrl: form.location.mapUrl.trim(),
//         },
//         endTime: form.endTime || null,
//         coverImage: form.coverImage.trim() || "",
//       });

//       if (success) {
//         setForm(initialForm);
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <div
//       className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 sm:p-5"
//       onMouseDown={(e) => {
//         if (e.target === e.currentTarget) handleClose();
//       }}
//     >
//       <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
//         {/* Header */}
//         <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
//           <div>
//             <h2 className="text-lg font-bold text-gray-800">
//               Add New Event
//             </h2>
//             <p className="mt-1 text-xs text-gray-500">
//               Enter event details in Hindi and English.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleClose}
//             className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         {/* Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="space-y-5 overflow-y-auto p-5"
//         >
//           {/* Event Title */}
//           <section>
//             <h3 className="mb-3 text-sm font-bold text-gray-800">
//               Event Information
//             </h3>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div>
//                 <label className={labelClass}>
//                   Event Title (English) *
//                 </label>
//                 <input
//                   className={inputClass}
//                   value={form.title.en}
//                   onChange={(e) =>
//                     updateNestedField("title", "en", e.target.value)
//                   }
//                   placeholder="District Level Workers Meeting"
//                   required
//                   maxLength={200}
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Event Title (Hindi)
//                 </label>
//                 <input
//                   className={inputClass}
//                   value={form.title.hi}
//                   onChange={(e) =>
//                     updateNestedField("title", "hi", e.target.value)
//                   }
//                   placeholder="जिला स्तरीय कार्यकर्ता बैठक"
//                   maxLength={200}
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>Category *</label>
//                 <select
//                   className={inputClass}
//                   value={form.category}
//                   onChange={(e) =>
//                     updateField("category", e.target.value)
//                   }
//                   required
//                 >
//                   {CATEGORIES.map((category) => (
//                     <option
//                       key={category.value}
//                       value={category.value}
//                     >
//                       {category.label}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className={labelClass}>Event Status</label>
//                 <select
//                   className={inputClass}
//                   value={form.status}
//                   onChange={(e) =>
//                     updateField("status", e.target.value)
//                   }
//                 >
//                   <option value="UPCOMING">Upcoming</option>
//                   <option value="COMPLETED">Completed</option>
//                   <option value="CANCELLED">Cancelled</option>
//                 </select>
//               </div>
//             </div>
//           </section>

//           {/* Description */}
//           <section>
//             <h3 className="mb-3 text-sm font-bold text-gray-800">
//               Event Description
//             </h3>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div>
//                 <label className={labelClass}>
//                   Description (English)
//                 </label>
//                 <textarea
//                   rows={3}
//                   maxLength={2000}
//                   className={inputClass}
//                   value={form.description.en}
//                   onChange={(e) =>
//                     updateNestedField(
//                       "description",
//                       "en",
//                       e.target.value
//                     )
//                   }
//                   placeholder="Describe the event..."
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>
//                   Description (Hindi)
//                 </label>
//                 <textarea
//                   rows={3}
//                   maxLength={2000}
//                   className={inputClass}
//                   value={form.description.hi}
//                   onChange={(e) =>
//                     updateNestedField(
//                       "description",
//                       "hi",
//                       e.target.value
//                     )
//                   }
//                   placeholder="कार्यक्रम का विवरण..."
//                 />
//               </div>
//             </div>
//           </section>

//           {/* Date and Time */}
//           <section>
//             <h3 className="mb-3 text-sm font-bold text-gray-800">
//               <span className="inline-flex items-center gap-2">
//                 <CalendarDays size={16} />
//                 Date & Time
//               </span>
//             </h3>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//               <div>
//                 <label className={labelClass}>Event Date *</label>
//                 <input
//                   type="date"
//                   className={inputClass}
//                   value={form.eventDate}
//                   onChange={(e) =>
//                     updateField("eventDate", e.target.value)
//                   }
//                   required
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>Start Time *</label>
//                 <input
//                   type="time"
//                   className={inputClass}
//                   value={form.startTime}
//                   onChange={(e) =>
//                     updateField("startTime", e.target.value)
//                   }
//                   required
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>End Time</label>
//                 <input
//                   type="time"
//                   className={inputClass}
//                   value={form.endTime}
//                   min={form.startTime || undefined}
//                   onChange={(e) =>
//                     updateField("endTime", e.target.value)
//                   }
//                 />
//               </div>
//             </div>
//           </section>

//           {/* Location */}
//           <section>
//             <h3 className="mb-3 text-sm font-bold text-gray-800">
//               Event Location
//             </h3>

//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div>
//                 <label className={labelClass}>Venue</label>
//                 <input
//                   className={inputClass}
//                   value={form.location.venue}
//                   onChange={(e) =>
//                     updateNestedField("location", "venue", e.target.value)
//                   }
//                   placeholder="Community Hall"
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>City *</label>
//                 <input
//                   className={inputClass}
//                   value={form.location.city}
//                   onChange={(e) =>
//                     updateNestedField("location", "city", e.target.value)
//                   }
//                   placeholder="Lucknow"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>District</label>
//                 <input
//                   className={inputClass}
//                   value={form.location.district}
//                   onChange={(e) =>
//                     updateNestedField(
//                       "location",
//                       "district",
//                       e.target.value
//                     )
//                   }
//                   placeholder="Lucknow"
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>State *</label>
//                 <input
//                   className={inputClass}
//                   value={form.location.state}
//                   onChange={(e) =>
//                     updateNestedField("location", "state", e.target.value)
//                   }
//                   placeholder="Uttar Pradesh"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>Full Address</label>
//                 <input
//                   className={inputClass}
//                   value={form.location.address}
//                   onChange={(e) =>
//                     updateNestedField(
//                       "location",
//                       "address",
//                       e.target.value
//                     )
//                   }
//                   placeholder="Enter complete address"
//                 />
//               </div>

//               <div>
//                 <label className={labelClass}>Google Maps URL</label>
//                 <input
//                   type="url"
//                   className={inputClass}
//                   value={form.location.mapUrl}
//                   onChange={(e) =>
//                     updateNestedField("location", "mapUrl", e.target.value)
//                   }
//                   placeholder="https://maps.google.com/..."
//                 />
//               </div>
//             </div>
//           </section>

//           {/* Image */}
//           <section>
//             <label className={labelClass}>Cover Image URL</label>
//             <input
//               type="url"
//               className={inputClass}
//               value={form.coverImage}
//               onChange={(e) =>
//                 updateField("coverImage", e.target.value)
//               }
//               placeholder="https://example.com/event-image.jpg"
//             />
//           </section>

//           {/* Publishing */}
//           <section className="rounded-lg border border-gray-200 bg-gray-50 p-4">
//             <label className="flex cursor-pointer items-start gap-3">
//               <input
//                 type="checkbox"
//                 checked={form.isPublished}
//                 onChange={(e) =>
//                   updateField("isPublished", e.target.checked)
//                 }
//                 className="mt-1 h-4 w-4 accent-orange-600"
//               />

//               <span>
//                 <span className="block text-sm font-semibold text-gray-800">
//                   Publish this event
//                 </span>
//                 <span className="mt-1 block text-xs text-gray-500">
//                   Published events will be visible on the public website.
//                 </span>
//               </span>
//             </label>
//           </section>

//           {/* Footer */}
//           <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
//             <button
//               type="button"
//               onClick={handleClose}
//               disabled={submitting}
//               className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={submitting}
//               className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {submitting ? "Saving..." : "Create Event"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddEventModal;

import { useEffect, useState } from 'react';
import { X, CalendarDays } from 'lucide-react';
import { useTranslation } from '../../../i18n/useTranslation';

const initialForm = {
  title: {
    en: '',
    hi: '',
  },
  description: {
    en: '',
    hi: '',
  },
  category: 'MEETING',
  eventDate: '',
  startTime: '',
  endTime: '',
  location: {
    venue: '',
    city: '',
    district: '',
    state: '',
    address: '',
    mapUrl: '',
  },
  status: 'UPCOMING',
  isPublished: false,
  coverImage: '',
};

const CATEGORIES = [
  { value: 'MEETING', label: 'Meeting' },
  { value: 'SOCIAL_WORK', label: 'Social Work' },
  { value: 'CONFERENCE', label: 'Conference' },
  { value: 'RALLY', label: 'Rally' },
  { value: 'CAMPAIGN', label: 'Campaign' },
  { value: 'TRAINING', label: 'Training' },
  { value: 'OTHER', label: 'Other' },
];

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100';

const labelClass = 'mb-1.5 block text-xs font-semibold text-gray-600';

const getDateInputValue = (date) => {
  if (!date) return '';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return '';

  return parsedDate.toISOString().slice(0, 10);
};

const AddEventModal = ({ isOpen, onClose, onSubmit, event = null }) => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const isEditMode = Boolean(event?._id);

  // Populate form when editing an event.
  // Reset form when opening Add Event.
  useEffect(() => {
    if (!isOpen) return;

    if (event) {
      setForm({
        title: {
          en: event.title?.en || '',
          hi: event.title?.hi || '',
        },

        description: {
          en: event.description?.en || '',
          hi: event.description?.hi || '',
        },

        category: event.category || 'MEETING',

        eventDate: getDateInputValue(event.eventDate),

        startTime: event.startTime || '',
        endTime: event.endTime || '',

        location: {
          venue: event.location?.venue || '',
          city: event.location?.city || '',
          district: event.location?.district || '',
          state: event.location?.state || '',
          address: event.location?.address || '',
          mapUrl: event.location?.mapUrl || '',
        },

        status: event.status || 'UPCOMING',
        isPublished: Boolean(event.isPublished),
        coverImage: event.coverImage || '',
      });
    } else {
      setForm(initialForm);
    }
  }, [isOpen, event]);

  if (!isOpen) return null;

  // Update normal fields
  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Update nested fields
  const updateNestedField = (section, field, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  // Close modal
  const handleClose = () => {
    if (submitting) return;

    setForm(initialForm);
    onClose();
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.en.trim()) {
      return;
    }

    if (!form.eventDate) {
      return;
    }

    if (!form.startTime) {
      return;
    }

    if (form.endTime && form.endTime <= form.startTime) {
      return;
    }

    if (!form.location.city.trim() || !form.location.state.trim()) {
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        title: {
          en: form.title.en.trim(),
          hi: form.title.hi.trim(),
        },

        description: {
          en: form.description.en.trim(),
          hi: form.description.hi.trim(),
        },

        category: form.category,

        eventDate: form.eventDate,

        startTime: form.startTime,

        endTime: form.endTime || null,

        location: {
          venue: form.location.venue.trim(),
          city: form.location.city.trim(),
          district: form.location.district.trim(),
          state: form.location.state.trim(),
          address: form.location.address.trim(),
          mapUrl: form.location.mapUrl.trim(),
        },

        status: form.status,

        isPublished: form.isPublished,

        coverImage: form.coverImage.trim() || null,
      };

      const success = await onSubmit(payload);

      if (success) {
        setForm(initialForm);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-white shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              {isEditMode ? 'Update Event' : 'Add New Event'}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {isEditMode
                ? 'Update the event information.'
                : 'Enter event details in Hindi and English.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={submitting}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 overflow-y-auto p-5">
          {/* Event Information */}
          <section>
            <h3 className="mb-3 text-sm font-bold text-gray-800">
              Event Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Event Title (English) *</label>

                <input
                  className={inputClass}
                  value={form.title.en}
                  onChange={(e) =>
                    updateNestedField('title', 'en', e.target.value)
                  }
                  placeholder="District Level Workers Meeting"
                  maxLength={200}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Event Title (Hindi)</label>

                <input
                  className={inputClass}
                  value={form.title.hi}
                  onChange={(e) =>
                    updateNestedField('title', 'hi', e.target.value)
                  }
                  placeholder="जिला स्तरीय कार्यकर्ता बैठक"
                  maxLength={200}
                />
              </div>

              <div>
                <label className={labelClass}>Category *</label>

                <select
                  className={inputClass}
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  required
                >
                  {CATEGORIES.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Event Status</label>

                <select
                  className={inputClass}
                  value={form.status}
                  onChange={(e) => updateField('status', e.target.value)}
                >
                  <option value="UPCOMING">Upcoming</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>
          </section>

          {/* Description */}
          <section>
            <h3 className="mb-3 text-sm font-bold text-gray-800">
              Event Description
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Description (English)</label>

                <textarea
                  rows={3}
                  maxLength={2000}
                  className={inputClass}
                  value={form.description.en}
                  onChange={(e) =>
                    updateNestedField('description', 'en', e.target.value)
                  }
                  placeholder="Describe the event..."
                />
              </div>

              <div>
                <label className={labelClass}>Description (Hindi)</label>

                <textarea
                  rows={3}
                  maxLength={2000}
                  className={inputClass}
                  value={form.description.hi}
                  onChange={(e) =>
                    updateNestedField('description', 'hi', e.target.value)
                  }
                  placeholder="कार्यक्रम का विवरण..."
                />
              </div>
            </div>
          </section>

          {/* Date and Time */}
          <section>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-800">
              <CalendarDays size={16} />
              Date & Time
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Event Date *</label>

                <input
                  type="date"
                  className={inputClass}
                  value={form.eventDate}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Start Time *</label>

                <input
                  type="time"
                  className={inputClass}
                  value={form.startTime}
                  onChange={(e) => updateField('startTime', e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>End Time</label>

                <input
                  type="time"
                  className={inputClass}
                  value={form.endTime}
                  min={form.startTime || undefined}
                  onChange={(e) => updateField('endTime', e.target.value)}
                />
              </div>
            </div>
          </section>

          {/* Location */}
          <section>
            <h3 className="mb-3 text-sm font-bold text-gray-800">
              Event Location
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Venue</label>

                <input
                  className={inputClass}
                  value={form.location.venue}
                  onChange={(e) =>
                    updateNestedField('location', 'venue', e.target.value)
                  }
                  placeholder="Community Hall"
                />
              </div>

              <div>
                <label className={labelClass}>City *</label>

                <input
                  className={inputClass}
                  value={form.location.city}
                  onChange={(e) =>
                    updateNestedField('location', 'city', e.target.value)
                  }
                  placeholder="Lucknow"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>District</label>

                <input
                  className={inputClass}
                  value={form.location.district}
                  onChange={(e) =>
                    updateNestedField('location', 'district', e.target.value)
                  }
                  placeholder="Lucknow"
                />
              </div>

              <div>
                <label className={labelClass}>State *</label>

                <input
                  className={inputClass}
                  value={form.location.state}
                  onChange={(e) =>
                    updateNestedField('location', 'state', e.target.value)
                  }
                  placeholder="Uttar Pradesh"
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Full Address</label>

                <input
                  className={inputClass}
                  value={form.location.address}
                  onChange={(e) =>
                    updateNestedField('location', 'address', e.target.value)
                  }
                  placeholder="Enter complete address"
                />
              </div>

              <div>
                <label className={labelClass}>Google Maps URL</label>

                <input
                  type="url"
                  className={inputClass}
                  value={form.location.mapUrl}
                  onChange={(e) =>
                    updateNestedField('location', 'mapUrl', e.target.value)
                  }
                  placeholder="https://maps.google.com/..."
                />
              </div>
            </div>
          </section>

          {/* Cover Image */}
          <section>
            <label className={labelClass}>Cover Image URL</label>

            <input
              type="url"
              className={inputClass}
              value={form.coverImage}
              onChange={(e) => updateField('coverImage', e.target.value)}
              placeholder="https://example.com/event-image.jpg"
            />

            {form.coverImage && (
              <div className="mt-3">
                <img
                  src={form.coverImage}
                  alt="Event cover preview"
                  className="h-32 w-full rounded-lg border border-gray-200 object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
          </section>

          {/* Publication */}
          <section className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => updateField('isPublished', e.target.checked)}
                className="mt-1 h-4 w-4 accent-orange-600"
              />

              <span>
                <span className="block text-sm font-semibold text-gray-800">
                  Publish this event
                </span>

                <span className="mt-1 block text-xs text-gray-500">
                  Published events will be visible on the public website.
                </span>
              </span>
            </label>
          </section>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={submitting}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? isEditMode
                  ? 'Updating...'
                  : t('common.saving')
                : isEditMode
                  ? 'Update Event'
                  : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventModal;
