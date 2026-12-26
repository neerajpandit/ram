import { useTranslation } from '../../../i18n/useTranslation';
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
  Camera,
  ImageIcon,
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
  const { t } = useTranslation();
  const user = profile?.user || {};
  const member = profile?.member || {};

  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [existingAvatarUrl, setExistingAvatarUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    setForm({
      name: member.fullName || member.name || user.fullName || '',
      fatherOrHusbandName: member.fatherOrHusbandName || '',
      phoneNumber: user.phoneNumber || member.phoneNumber || '',
      email: user.email || '',
      age: member.age ?? '',
      pinCode: member.pinCode || '',
      location: member.location || '',
      address: member.address || '',
    });

    setFormError('');
    setAvatarFile(null);
    setAvatarPreview('');

    if (member.avatarPreviewUrl) {
      setExistingAvatarUrl(member.avatarPreviewUrl);
    } else {
      setExistingAvatarUrl('');
    }
  }, [isOpen, profile]);

  useEffect(() => {
    if (!avatarFile) {
      setAvatarPreview('');
      return undefined;
    }

    const previewUrl = URL.createObjectURL(avatarFile);
    setAvatarPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [avatarFile]);

  if (!isOpen) return null;

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];

    if (!allowedTypes.includes(file.type)) {
      setFormError(t('editProfile.validation.photoType'));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setFormError(t('editProfile.validation.photoSize'));
      return;
    }

    setAvatarFile(file);
    setFormError('');
  };

  const clearNewAvatar = () => {
    setAvatarFile(null);
    const input = document.getElementById('profile-avatar-input');
    if (input) {
      input.value = '';
    }
  };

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
      setFormError(t('editProfile.validation.fullName'));
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phoneNumber.trim())) {
      setFormError(t('editProfile.validation.phone'));
      return;
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFormError(t('editProfile.validation.email'));
      return;
    }

    if (form.pinCode && !/^[1-9]\d{5}$/.test(form.pinCode.trim())) {
      setFormError(t('editProfile.validation.pin'));
      return;
    }

    if (
      form.age &&
      (!Number.isInteger(Number(form.age)) ||
        Number(form.age) < 18 ||
        Number(form.age) > 120)
    ) {
      setFormError(t('editProfile.validation.age'));
      return;
    }

    const payload = {
      member: {
        fullName: form.name.trim(),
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
      await onSubmit(payload, avatarFile);
    } catch (error) {
      setFormError(error?.message || t('editProfile.updateFailed'));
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
        <div className="flex items-center justify-between bg-gradient-to-r from-[#ff9933] to-[#e67e00] px-5 py-5 text-white sm:px-7">
          <div>
            <h2
              id="edit-profile-title"
              className="text-xl font-bold sm:text-2xl"
            >
              {t('editProfile.title')}
            </h2>

            <p className="mt-1 text-xs text-white/90 sm:text-sm">
              {t('editProfile.headerDesc')}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label={t('editProfile.closeAria')}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 transition hover:rotate-90 hover:bg-white hover:text-[#79142f]"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[65vh] space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
            <div>
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                <Camera size={19} className="text-[#ff9933]" />
                <h3 className="font-bold text-gray-800">
                  {t('editProfile.profilePhoto')}
                </h3>
              </div>

              <div className="mb-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="flex h-[100px] w-[100px] shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-orange-100 bg-orange-50">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : existingAvatarUrl ? (
                    <img
                      src={existingAvatarUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ImageIcon className="text-[#e67e00]" size={36} />
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <label
                    htmlFor="profile-avatar-input"
                    className="cursor-pointer rounded-xl bg-[#ff9933] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e67e00]"
                  >
                    {existingAvatarUrl || avatarPreview
                      ? t('editProfile.changePhoto')
                      : t('editProfile.uploadPhoto')}
                  </label>
                  <input
                    id="profile-avatar-input"
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                  {avatarFile && (
                    <button
                      type="button"
                      onClick={clearNewAvatar}
                      className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                      {t('editProfile.removeNewPhoto')}
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                <UserRound size={19} className="text-[#ff9933]" />
                <h3 className="font-bold text-gray-800">
                  {t('profile.sections.personal')}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label={t('profile.fields.fullName')}
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  icon={UserRound}
                  placeholder={t('editProfile.placeholders.fullName')}
                  required
                />

                <InputField
                  label={t('profile.fields.fatherName')}
                  name="fatherOrHusbandName"
                  value={form.fatherOrHusbandName}
                  onChange={handleChange}
                  icon={UserRound}
                  placeholder={t('editProfile.placeholders.fatherName')}
                />

                <InputField
                  label={t('profile.fields.age')}
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  icon={CalendarDays}
                  type="number"
                  placeholder={t('editProfile.placeholders.age')}
                />

                <InputField
                  label={t('profile.fields.pin')}
                  name="pinCode"
                  value={form.pinCode}
                  onChange={handleChange}
                  icon={Hash}
                  placeholder={t('editProfile.placeholders.pin')}
                  maxLength={6}
                />
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                <Phone size={19} className="text-[#ff9933]" />
                <h3 className="font-bold text-gray-800">
                  {t('profile.sections.contact')}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label={t('profile.fields.phone')}
                  name="phoneNumber"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  icon={Phone}
                  placeholder={t('editProfile.placeholders.phone')}
                  type="tel"
                  required
                  maxLength={10}
                />

                <InputField
                  label={t('profile.fields.email')}
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  icon={Mail}
                  placeholder={t('editProfile.placeholders.email')}
                  type="email"
                />

                <InputField
                  label={t('editProfile.locationLabel')}
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  icon={MapPin}
                  placeholder={t('editProfile.placeholders.location')}
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="address"
                  className="mb-1.5 block text-sm font-semibold text-gray-700"
                >
                  {t('editProfile.completeAddress')}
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
                    placeholder={t('editProfile.placeholders.address')}
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-3 text-sm text-gray-800 outline-none transition focus:border-[#ff9933] focus:ring-2 focus:ring-[#ff9933]/15"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
              <p className="text-xs leading-5 text-amber-800">
                <strong>{t('editProfile.noteLabel')}</strong>{' '}
                {t('editProfile.readonlyNote')}
              </p>
            </div>

            {formError && (
              <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {formError}
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
            >
              {t('editProfile.cancel')}
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#ff9933] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#e67e00] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  {t('editProfile.updating')}
                </>
              ) : (
                <>
                  <Save size={17} />
                  {t('editProfile.save')}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
