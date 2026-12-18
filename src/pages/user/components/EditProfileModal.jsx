import { useEffect, useState } from 'react';
import {
  X,
  UserRound,
  Phone,
  Mail,
  MapPin,
  Save,
  LoaderCircle,
  Map,
  Hash,
  CalendarDays,
} from 'lucide-react';

const initialForm = {
  name: '',
  fatherOrHusbandName: '',
  phoneNumber: '',
  email: '',
  age: '',
  pinCode: '',
  location: '',
  address: '',
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  icon: Icon,
  placeholder,
  type = 'text',
  required = false,
  maxLength,
}) => (
  <div>
    <label
      htmlFor={name}
      className="mb-1.5 block text-sm font-semibold text-gray-700"
    >
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>

    <div className="relative">
      <Icon
        size={17}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#ff9933] focus:ring-2 focus:ring-[#ff9933]/15"
      />
    </div>
  </div>
);

export default function EditProfileModal({
  isOpen,
  profile,
  onClose,
  onSubmit,
  saving = false,
}) {
  const user = profile?.user || {};
  const member = profile?.member || {};

  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    setForm({
      name: member.name || user.fullName || '',
      fatherOrHusbandName: member.fatherOrHusbandName || '',
      phoneNumber: user.phoneNumber || member.phoneNumber || '',
      email: user.email || '',
      age: member.age ?? '',
      pinCode: member.pinCode || '',
      location: member.location || '',
      address: member.address || '',
    });

    setFormError('');
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setFormError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phoneNumber.trim())) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (form.pinCode && !/^[1-9]\d{5}$/.test(form.pinCode.trim())) {
      setFormError('Please enter a valid 6-digit PIN code.');
      return;
    }

    if (
      form.age &&
      (!Number.isInteger(Number(form.age)) ||
        Number(form.age) < 18 ||
        Number(form.age) > 120)
    ) {
      setFormError('Please enter a valid age.');
      return;
    }

    const payload = {
      member: {
        name: form.name.trim(),
        fatherOrHusbandName: form.fatherOrHusbandName.trim(),
        age: form.age ? Number(form.age) : undefined,
        pinCode: form.pinCode.trim(),
        location: form.location.trim(),
        address: form.address.trim(),
      },
      user: {
        phoneNumber: form.phoneNumber.trim(),
        email: form.email.trim(),
      },
    };

    try {
      await onSubmit(payload);
    } catch (error) {
      setFormError(error?.message || 'Unable to update profile.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/50 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-profile-title"
        className="my-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#ff9933] to-[#e67e00] px-5 py-5 text-white sm:px-7">
          <div>
            <h2
              id="edit-profile-title"
              className="text-xl font-bold sm:text-2xl"
            >
              Edit Profile
            </h2>

            <p className="mt-1 text-xs text-white/90 sm:text-sm">
              Update your personal and contact information.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 transition hover:rotate-90 hover:bg-white hover:text-[#79142f]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="max-h-[65vh] space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
            {/* Personal Information */}
            <div>
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                <UserRound size={19} className="text-[#ff9933]" />
                <h3 className="font-bold text-gray-800">
                  Personal Information
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  icon={UserRound}
                  placeholder="Enter your full name"
                  required
                />

                <InputField
                  label="Father / Husband Name"
                  name="fatherOrHusbandName"
                  value={form.fatherOrHusbandName}
                  onChange={handleChange}
                  icon={UserRound}
                  placeholder="Enter name"
                />

                <InputField
                  label="Age"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  icon={CalendarDays}
                  type="number"
                  placeholder="Enter your age"
                />

                <InputField
                  label="PIN Code"
                  name="pinCode"
                  value={form.pinCode}
                  onChange={handleChange}
                  icon={Hash}
                  placeholder="6-digit PIN code"
                  maxLength={6}
                />
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                <Phone size={19} className="text-[#ff9933]" />
                <h3 className="font-bold text-gray-800">Contact Information</h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Phone Number"
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  icon={Phone}
                  placeholder="10-digit mobile number"
                  type="tel"
                  required
                  maxLength={10}
                />

                <InputField
                  label="Email Address"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  icon={Mail}
                  placeholder="Enter email address"
                  type="email"
                />

                <InputField
                  label="Location / Village"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  icon={MapPin}
                  placeholder="Village / Town / City"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="address"
                  className="mb-1.5 block text-sm font-semibold text-gray-700"
                >
                  Complete Address
                </label>

                <div className="relative">
                  <Map
                    size={17}
                    className="absolute left-3 top-3 text-gray-400"
                  />

                  <textarea
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Enter your complete address"
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#ff9933] focus:ring-2 focus:ring-[#ff9933]/15"
                  />
                </div>
              </div>
            </div>

            {/* Read-only information */}
            <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
              <p className="text-xs leading-5 text-amber-800">
                <strong>Note:</strong> Your application number, membership
                status, state, district and organizational details cannot be
                changed from this profile form. Please contact your
                administrator if these details need correction.
              </p>
            </div>

            {formError && (
              <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {formError}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#ff9933] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#e67e00] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
