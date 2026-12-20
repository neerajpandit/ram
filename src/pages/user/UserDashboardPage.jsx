import React, { useEffect, useState } from 'react';
import {
  UserRound,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  BadgeCheck,
  CalendarDays,
  CreditCard,
  Building2,
  HeartHandshake,
  GraduationCap,
  ArrowUpRight,
  User,
  Clock,
  CheckCircle2,
  AtSign,
  RefreshCw,
} from 'lucide-react';

import { useDispatch } from 'react-redux';
import { fetchDashboard } from '../../redux/apis/dashboard';

// Safely read populated MongoDB objects.
const getDisplayValue = (value, fallback = 'Not available') => {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  if (typeof value === 'string' || typeof value === 'number') {
    return String(value);
  }

  if (typeof value === 'object') {
    return value.nameEn || value.name || value.title || value.label || fallback;
  }

  return fallback;
};

const getInitials = (name = '') =>
  String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('') || 'U';

const formatDate = (date) => {
  if (!date) return 'Not available';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Not available';
  }

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const getPhoneLink = (phone) => {
  const digits = String(phone || '').replace(/\D/g, '');

  if (!digits) return '';

  return digits.length === 10 ? `91${digits}` : digits;
};

const getAvatarUrl = (avatar) => {
  if (!avatar) return '';

  // Use the avatar directly if the API returns a complete URL.
  if (/^https?:\/\//i.test(avatar)) return avatar;

  // A filename alone is not enough to determine the upload URL.
  return '';
};

const ProfileAvatar = ({ name, image, size = 'large' }) => {
  const [imageError, setImageError] = useState(false);

  const dimensions =
    size === 'small'
      ? 'h-12 w-12 text-sm'
      : size === 'medium'
        ? 'h-16 w-16 text-lg'
        : 'h-20 w-20 text-2xl';

  return (
    <div
      className={`${dimensions} flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#8d1732] to-[#c64b39] font-bold text-white shadow-lg`}
    >
      {image && !imageError ? (
        <img
          src={image}
          alt={name || 'Profile'}
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        getInitials(name)
      )}
    </div>
  );
};

const DetailItem = ({ icon: Icon, label, value }) => (
  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-gray-100 bg-white p-4">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#951c36]">
      <Icon size={18} />
    </div>

    <div className="min-w-0">
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {getDisplayValue(value)}
      </p>
    </div>
  </div>
);

const LeadershipCard = ({ title, subtitle, icon: Icon, leader, accent }) => {
  const hasLeader = Boolean(leader?.name);
  const phone = getPhoneLink(leader?.phoneNumber);

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className={`h-1.5 ${accent}`} />

      <div className="p-5">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-50 text-[#951c36]">
            <Icon size={21} />
          </div>

          <div>
            <h3 className="font-bold text-gray-900">{title}</h3>
            <p className="text-xs text-gray-500">{subtitle}</p>
          </div>
        </div>

        {hasLeader ? (
          <>
            <div className="flex items-center gap-3">
              <ProfileAvatar
                name={leader.name}
                image={getAvatarUrl(leader.avatar)}
                size="medium"
              />

              <div className="min-w-0">
                <h4 className="break-words font-bold text-gray-900">
                  {leader.name}
                </h4>

                <p className="mt-1 text-xs font-medium capitalize text-[#951c36]">
                  {getDisplayValue(leader.designation?.name)}
                </p>

                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-semibold text-green-700">
                  <CheckCircle2 size={12} />
                  {getDisplayValue(leader.status, 'Active')}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin size={15} className="shrink-0 text-gray-400" />
                <span>{getDisplayValue(leader.level)}</span>
              </div>

              {leader.email && (
                <div className="flex min-w-0 items-center gap-2 text-sm text-gray-600">
                  <Mail size={15} className="shrink-0 text-gray-400" />
                  <span className="break-all">{leader.email}</span>
                </div>
              )}

              {leader.appointment?.startDate && (
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <CalendarDays
                    size={15}
                    className="mt-0.5 shrink-0 text-gray-400"
                  />
                  <span>
                    <span className="font-medium">Appointment:</span>{' '}
                    {formatDate(leader.appointment.startDate)}
                    {leader.appointment.endDate
                      ? ` – ${formatDate(leader.appointment.endDate)}`
                      : ''}
                  </span>
                </div>
              )}

              {leader.appointment?.appointmentOrderNumber && (
                <p className="text-xs text-gray-500">
                  Order No: {leader.appointment.appointmentOrderNumber}
                </p>
              )}

              {leader.appointment?.appointmentOrderUrl && (
                <a
                  href={leader.appointment.appointmentOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#951c36] hover:underline"
                >
                  View Appointment Order
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {phone ? (
                <>
                  <a
                    href={`tel:+${phone}`}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#951c36] px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-[#761329]"
                  >
                    <Phone size={15} />
                    Call
                  </a>

                  <a
                    href={`https://wa.me/${phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </>
              ) : (
                <p className="col-span-2 rounded-xl bg-gray-50 px-3 py-3 text-center text-xs text-gray-500">
                  Contact information unavailable
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-8 text-center">
            <UserRound className="mx-auto mb-2 text-gray-400" size={30} />
            <p className="text-sm font-semibold text-gray-700">
              Position Not Yet Assigned
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Please contact your district office.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const UserDashboardPage = () => {
  const dispatch = useDispatch();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await dispatch(fetchDashboard());

      if (!response?.success) {
        throw new Error(response?.message || 'Unable to fetch dashboard data.');
      }

      setDashboardData(response.data);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f8f8fa]">
        <div className="text-center">
          <RefreshCw
            className="mx-auto animate-spin text-[#951c36]"
            size={34}
          />
          <p className="mt-3 text-sm font-medium text-gray-600">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error || !dashboardData?.member) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f8f8fa] px-4">
        <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
          <ShieldCheck className="mx-auto text-[#951c36]" size={38} />
          <h2 className="mt-4 text-lg font-bold text-gray-900">
            Unable to Load Dashboard
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {error || 'Member information is not available.'}
          </p>
          <button
            onClick={loadDashboard}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#951c36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#761329]"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const { member, leadership = {} } = dashboardData;

  const district = getDisplayValue(member.district);
  const state = getDisplayValue(member.state);
  const prakoshth = getDisplayValue(member.prakoshth);
  const approved = member.status === 'approved';

  const memberAvatar = getAvatarUrl(member.avatar);

  return (
    <div className="min-h-screen bg-[#f8f8fa]">
      <div className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Welcome Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#75152e] via-[#951c36] to-[#b83d36] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-24 right-36 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
                <ShieldCheck size={14} />
                Member Dashboard
              </div>

              <h1 className="text-2xl font-bold sm:text-3xl">
                Welcome, {member.name || 'Member'}!
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
                Your personal membership information and district leadership
                details are available here.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs">
                  <MapPin size={14} />
                  {district}, {state}
                </span>

                <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-xs">
                  <CreditCard size={14} />
                  {getDisplayValue(member.applicationNo)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <ProfileAvatar
                name={member.name}
                image={memberAvatar}
                size="large"
              />

              <div>
                <p className="font-bold">{member.name}</p>
                <p className="mt-1 text-xs text-white/70">{prakoshth}</p>

                <span
                  className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                    approved
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  <BadgeCheck size={12} />
                  {approved ? 'Verified Member' : 'Pending Verification'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Personal Profile */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <UserRound className="text-[#951c36]" size={22} />
                <h2 className="text-xl font-bold text-gray-900">My Profile</h2>
              </div>

              <p className="mt-1 text-sm text-gray-500">
                Your registered membership information.
              </p>
            </div>

            <span className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
              Personal Information
            </span>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
            <div className="mb-6 flex flex-col gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center">
              <ProfileAvatar
                name={member.name}
                image={memberAvatar}
                size="large"
              />

              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold text-gray-900">
                  {member.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {getDisplayValue(member.applicationNo)}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-lg bg-[#fff1f1] px-3 py-1 text-xs font-semibold text-[#951c36]">
                    {prakoshth}
                  </span>

                  <span className="rounded-lg bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                    {district}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <DetailItem icon={User} label="Full Name" value={member.name} />

              <DetailItem
                icon={UserRound}
                label="Father / Husband Name"
                value={member.fatherOrHusbandName}
              />

              <DetailItem
                icon={Phone}
                label="Phone Number"
                value={member.phoneNumber}
              />

              <DetailItem
                icon={AtSign}
                label="Email Address"
                value={member.email}
              />

              <DetailItem
                icon={MapPin}
                label="District"
                value={member.district?.nameEn}
              />

              <DetailItem
                icon={Building2}
                label="State"
                value={member.state?.nameEn}
              />

              <DetailItem
                icon={CreditCard}
                label="PIN Code"
                value={member.pinCode}
              />

              <DetailItem
                icon={HeartHandshake}
                label="Prakoshth"
                value={member.prakoshth?.nameEn}
              />

              <DetailItem
                icon={CalendarDays}
                label="Joined Date"
                value={formatDate(member.joinedDate)}
              />

              <DetailItem
                icon={GraduationCap}
                label="Age"
                value={member.age ? `${member.age} Years` : null}
              />

              <DetailItem
                icon={ShieldCheck}
                label="Membership Status"
                value={member.status}
              />

              <DetailItem
                icon={Clock}
                label="Registration Date"
                value={formatDate(member.formDate)}
              />
            </div>

            <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                <MapPin size={17} className="text-[#951c36]" />
                Registered Address
              </div>

              <p className="text-sm leading-6 text-gray-600">
                {getDisplayValue(member.address)}
              </p>

              {member.location && (
                <p className="mt-1 text-sm text-gray-500">
                  Location: {member.location}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* District Leadership */}
        <section>
          <div className="mb-5">
            <div className="flex items-center gap-2">
              <Building2 className="text-[#951c36]" size={22} />
              <h2 className="text-xl font-bold text-gray-900">
                Your District Leadership
              </h2>
            </div>

            <p className="mt-1 text-sm text-gray-500">
              Leadership contact details for your district: {district}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <LeadershipCard
              title="District President"
              subtitle="District Organization"
              icon={ShieldCheck}
              leader={leadership.districtPresident}
              accent="bg-[#951c36]"
            />

            <LeadershipCard
              title="Mahila Morcha"
              subtitle="Women's Wing"
              icon={HeartHandshake}
              leader={leadership.mahilaMorcha}
              accent="bg-pink-500"
            />

            <LeadershipCard
              title="Yuva Morcha"
              subtitle="Youth Organization"
              icon={GraduationCap}
              leader={leadership.yuvaMorcha}
              accent="bg-orange-500"
            />
          </div>
        </section>

        {/* Support */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff1f1] text-[#951c36]">
                <MessageCircle size={23} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">Need Help?</h3>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                  For membership-related questions, please contact your district
                  leadership.
                </p>
              </div>
            </div>

            {getPhoneLink(leadership.districtPresident?.phoneNumber) ? (
              <a
                href={`tel:+${getPhoneLink(
                  leadership.districtPresident.phoneNumber
                )}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#951c36] px-5 py-3 text-sm font-semibold text-[#951c36] transition hover:bg-[#951c36] hover:text-white"
              >
                Contact District President
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="text-sm text-gray-500">
                District contact unavailable
              </span>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="pb-4 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Rashtriya Adhikar Morcha. All rights
          reserved.
        </footer>
      </div>
    </div>
  );
};

export default UserDashboardPage;
