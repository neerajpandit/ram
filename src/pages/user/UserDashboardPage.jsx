import React from 'react';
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
} from 'lucide-react';

import { dashboardDemoData } from '../../data/dashboardDemoData';

// Safely convert populated MongoDB objects or strings into text.
const getDisplayValue = (value, fallback = 'Not available') => {
  if (value === null || value === undefined || value === '') {
    return fallback;
  }

  if (typeof value === 'string' || typeof value === 'number') {
    return String(value);
  }

  if (typeof value === 'object') {
    if (value.name) return String(value.name);
    if (value.title) return String(value.title);
    if (value.label) return String(value.label);
  }

  return fallback;
};

const getInitials = (name = '') => {
  return (
    String(name)
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join('') || 'U'
  );
};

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

const ProfileAvatar = ({ name, image, size = 'large' }) => {
  const [imageError, setImageError] = React.useState(false);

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

const DetailItem = ({ icon: Icon, label, value }) => {
  return (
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
};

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
                image={leader.avatar}
                size="medium"
              />

              <div className="min-w-0">
                <h4 className="break-words font-bold text-gray-900">
                  {getDisplayValue(leader.name)}
                </h4>

                <p className="mt-1 text-xs font-medium text-[#951c36]">
                  {getDisplayValue(leader.designation)}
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
                <span className="break-words">
                  {getDisplayValue(leader.district)}
                </span>
              </div>

              {leader.email && (
                <div className="flex min-w-0 items-center gap-2 text-sm text-gray-600">
                  <Mail size={15} className="shrink-0 text-gray-400" />
                  <span className="break-all">{leader.email}</span>
                </div>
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
  // Replace demo data with authenticated API data when integrating.
  const { member, leadership } = dashboardDemoData;

  const district = getDisplayValue(member.district);
  const state = getDisplayValue(member.state);
  const prakoshth = getDisplayValue(member.prakoshth);

  const approved = member.status === 'approved';

  return (
    <div className="min-h-screen bg-[#f8f8fa]">
      <div className="mx-auto max-w-7xl space-y-7 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Welcome header */}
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
                Welcome, {getDisplayValue(member.name, 'Member')}!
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
                  {getDisplayValue(member.membershipId)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
              <ProfileAvatar
                name={member.name}
                image={member.avatar}
                size="large"
              />

              <div>
                <p className="font-bold">{getDisplayValue(member.name)}</p>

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

        {/* Personal profile */}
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
                image={member.avatar}
                size="large"
              />

              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold text-gray-900">
                  {getDisplayValue(member.name)}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {getDisplayValue(member.membershipId)}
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
                value={member.district}
              />

              <DetailItem icon={Building2} label="State" value={member.state} />

              <DetailItem
                icon={CreditCard}
                label="PIN Code"
                value={member.pinCode}
              />

              <DetailItem
                icon={HeartHandshake}
                label="Prakoshth"
                value={member.prakoshth}
              />

              <DetailItem
                icon={CalendarDays}
                label="Membership Date"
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
                value={approved ? 'Approved' : member.status}
              />

              <DetailItem
                icon={Clock}
                label="Registration Date"
                value={formatDate(member.joinedDate)}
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
            </div>
          </div>
        </section>

        {/* District leadership */}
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
              leader={leadership?.districtPresident}
              accent="bg-[#951c36]"
            />

            <LeadershipCard
              title="Mahila Morcha"
              subtitle="Women's Wing"
              icon={HeartHandshake}
              leader={leadership?.mahilaMorcha}
              accent="bg-pink-500"
            />

            <LeadershipCard
              title="Yuva Morcha"
              subtitle="Youth Wing"
              icon={GraduationCap}
              leader={leadership?.yuvaMorcha}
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

            <a
              href={`tel:${member.phoneNumber || ''}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#951c36] px-5 py-3 text-sm font-semibold text-[#951c36] transition hover:bg-[#951c36] hover:text-white"
            >
              Contact Support
              <ArrowUpRight size={16} />
            </a>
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
