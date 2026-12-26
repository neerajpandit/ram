import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
  UserRound,
  Phone,
  Mail,
  MapPin,
  Building2,
  CalendarDays,
  Hash,
  ShieldCheck,
  CreditCard,
  Map,
  Landmark,
  User,
  FileText,
  RefreshCw,
} from 'lucide-react';
import { Pencil } from 'lucide-react';
import EditProfileModal from './components/EditProfileModal';
import { currentUsers } from '../../redux/apis/user';
import { updateCurrentUser } from '../../redux/apis/user';
import { useTranslation } from '../../i18n/useTranslation';
import apiClient from '../../utils/axois';

const formatDate = (date) => {
  if (!date) return 'N/A';

  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const getInitials = (name) => {
  if (!name) return 'U';

  return name
    .trim()
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
};

const InfoItem = ({ icon: Icon, label, value, emptyLabel }) => (
  <div className="flex items-start gap-3 py-3">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
      <Icon size={18} />
    </div>

    <div className="min-w-0">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value || emptyLabel}
      </p>
    </div>
  </div>
);

const SectionCard = ({ title, icon: Icon, children }) => (
  <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
    <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <Icon size={18} />
      </div>
      <h2 className="text-base font-bold text-gray-800">{title}</h2>
    </div>

    <div className="grid grid-cols-1 gap-x-8 px-5 py-2 sm:grid-cols-2">
      {children}
    </div>
  </section>
);
// const handleUpdateProfile = async (payload) => {
//   try {
//     setSavingProfile(true);

//     const response = await dispatch(updateCurrentUser(payload));

//     if (!response?.success) {
//       throw new Error(response?.message || "Failed to update profile");
//     }

//     toast.success(response.message || "Profile updated successfully!");

//     await fetchProfile();

//     setEditModalOpen(false);
//   } catch (error) {
//     console.error("Update profile error:", error);

//     toast.error(
//       error?.message || "Unable to update profile. Please try again."
//     );

//     throw error;
//   } finally {
//     setSavingProfile(false);
//   }
// };

const ProfilePage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [headerAvatarUrl, setHeaderAvatarUrl] = useState('');

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError('');

      const res = await dispatch(currentUsers());

      if (!res?.success) {
        throw new Error(res?.message || t('profile.fetchFailed'));
      }

      setProfile({
        user: res.data?.user,
        member: res.data?.member,
      });
    } catch (err) {
      setError(err.message || 'Something went wrong');
      toast.error(err.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (payload, avatarFile) => {
    if (!profile?.member?._id) {
      toast.error(t('profile.memberNotFound'));
      return;
    }

    try {
      setSavingProfile(true);

      const response = await dispatch(
        updateCurrentUser(profile.member._id, payload, avatarFile)
      );

      if (!response?.success) {
        throw new Error(response?.message || 'Failed to update profile');
      }

      toast.success(response.message || 'Profile updated successfully!');

      await fetchProfile();

      setEditModalOpen(false);
    } catch (error) {
      console.error('Update profile error:', error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Unable to update profile.'
      );

      throw error;
    } finally {
      setSavingProfile(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    let objectUrl = null;
    let cancelled = false;

    const loadAvatar = async () => {
      setHeaderAvatarUrl('');

      if (!profile?.member?.avatar) {
        return;
      }

      try {
        const baseUrl = import.meta.env.VITE_BASE_URL?.replace(/\/+$/, '');

        if (!baseUrl) {
          return;
        }

        const imageUrl = `${baseUrl}/files/${encodeURIComponent(profile.member.avatar)}`;
        const response = await apiClient.get(imageUrl, {
          responseType: 'blob',
        });

        if (cancelled) {
          return;
        }

        objectUrl = URL.createObjectURL(response.data);
        setHeaderAvatarUrl(objectUrl);
      } catch (error) {
        if (!cancelled) {
          console.error('Profile avatar load failed:', error);
        }
      }
    };

    loadAvatar();

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [profile?.member?.avatar]);

  // Initial fetch: global Loader (HomePage / Redux) handles UI; avoid duplicate spinners.
  if (loading) {
    return null;
  }

  if (error || !profile?.user) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-8">
        <UserRound size={42} className="text-gray-300" />
        <p className="text-center text-gray-600">
          {error || 'Profile information not found.'}
        </p>
        <button
          onClick={fetchProfile}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  const { user, member } = profile;
  const name = member?.fullName || user.fullName || 'User';
  const status = member?.membershipStatus || user.status;
  const isApproved = status === 'APPROVED';

  return (
    <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t('profile.title')}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View your personal and membership information.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setEditModalOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-[#ff9933] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e67e00]"
          >
            <Pencil size={15} />
            Edit Profile
          </button>

          <button
            onClick={fetchProfile}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
          >
            <RefreshCw size={15} />
            {t('common.refresh')}
          </button>
        </div>
      </div>

      {/* Profile header */}
      {/* <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 text-white shadow-md sm:p-8"> */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#ff9933] via-[#ff9933] to-[#e67e00] p-6 text-white shadow-md sm:p-8">
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="absolute -bottom-24 right-40 h-52 w-52 rounded-full bg-white/5" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-white/30 bg-white/20 text-3xl font-bold shadow-lg">
            {headerAvatarUrl ? (
              <img
                src={headerAvatarUrl}
                alt={name}
                className="h-full w-full object-cover"
              />
            ) : (
              getInitials(name)
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-bold sm:text-3xl">{name}</h2>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isApproved
                    ? 'bg-green-100 text-green-700'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {status || 'Pending'}
              </span>
            </div>

            <p className="mt-2 text-sm text-blue-100">
              {member?.prakoshth?.nameEn || t('profile.partyMember')}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-blue-100">
              <span className="flex items-center gap-2">
                <Hash size={15} />
                {member?.applicationNo || t('profile.applicationNoUnavailable')}
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={15} />
                {member?.location ||
                  member?.address ||
                  t('profile.locationUnavailable')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick information */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <CreditCard size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">
                {t('profile.fields.applicationNo')}
              </p>
              <p className="mt-1 text-sm font-bold text-gray-800">
                {member?.applicationNo || 'N/A'}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <ShieldCheck size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">
                {t('profile.fields.membershipStatus')}
              </p>
              <p className="mt-1 text-sm font-bold capitalize text-gray-800">
                {status || 'Pending'}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
              <CalendarDays size={21} />
            </div>
            <div>
              <p className="text-xs text-gray-500">
                {t('profile.fields.registrationDate')}
              </p>
              <p className="mt-1 text-sm font-bold text-gray-800">
                {formatDate(member?.createdAt || user.createdAt)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile details */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SectionCard title={t('profile.sections.personal')} icon={UserRound}>
          <InfoItem
            icon={User}
            label={t('profile.fields.fullName')}
            value={member?.name || user.fullName}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={User}
            label={t('profile.fields.fatherName')}
            value={member?.fatherOrHusbandName}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={CalendarDays}
            label={t('profile.fields.dateOfForm')}
            value={formatDate(member?.formDate)}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={Hash}
            label={t('profile.fields.pin')}
            value={member?.pinCode}
            emptyLabel={t('common.notProvided')}
          />
        </SectionCard>

        <SectionCard title={t('profile.sections.contact')} icon={Phone}>
          <InfoItem
            icon={Phone}
            label={t('profile.fields.phone')}
            value={user.phoneNumber || member?.phoneNumber}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={Mail}
            label={t('profile.fields.email')}
            value={user.email}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={MapPin}
            label={t('profile.fields.location')}
            value={member?.location}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={Map}
            label={t('profile.fields.address')}
            value={member?.address}
            emptyLabel={t('common.notProvided')}
          />
        </SectionCard>

        <SectionCard
          title={t('profile.sections.organization')}
          icon={Building2}
        >
          <InfoItem
            icon={CreditCard}
            label={t('profile.fields.applicationNo')}
            value={member?.applicationNo}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={Building2}
            label={t('profile.fields.prakoshth')}
            value={member?.prakoshth?.nameEn}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={Landmark}
            label={t('profile.fields.state')}
            value={member?.state?.nameEn}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={MapPin}
            label={t('profile.fields.district')}
            value={member?.district?.nameEn}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={Hash}
            label={t('join.labels.refCode')}
            value={member?.ref_code}
            emptyLabel={t('common.notProvided')}
          />
        </SectionCard>

        <SectionCard title={t('profile.sections.account')} icon={ShieldCheck}>
          <InfoItem
            icon={User}
            label={t('profile.fields.accountName')}
            value={user.fullName}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={Mail}
            label={t('profile.fields.registeredEmail')}
            value={user.email}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={ShieldCheck}
            label={t('profile.fields.accountRole')}
            value={user.role}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={CalendarDays}
            label={t('profile.fields.accountCreated')}
            value={formatDate(user.createdAt)}
            emptyLabel={t('common.notProvided')}
          />
          <InfoItem
            icon={ShieldCheck}
            label={t('profile.fields.accountStatus')}
            value={user.status === '0' ? t('admin.common.active') : user.status}
            emptyLabel={t('common.notProvided')}
          />
        </SectionCard>
      </div>

      {/* Declaration */}
      {member?.declarence && (
        <SectionCard title={t('join.declarationSection')} icon={FileText}>
          <div className="col-span-full py-3">
            <p className="text-sm leading-7 text-gray-600">
              {member.declarence}
            </p>
          </div>
        </SectionCard>
      )}
      <EditProfileModal
        isOpen={editModalOpen}
        profile={
          profile
            ? {
                ...profile,
                member: {
                  ...profile.member,
                  avatarPreviewUrl: headerAvatarUrl,
                },
              }
            : null
        }
        saving={savingProfile}
        onClose={() => setEditModalOpen(false)}
        onSubmit={handleUpdateProfile}
      />
    </div>
  );
};

export default ProfilePage;
