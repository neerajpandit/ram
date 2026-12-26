import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
  Users,
  Flag,
  MapPinned,
  AlertCircle,
  ArrowUpRight,
  RefreshCw,
  ShieldCheck,
  UserPlus,
  UserCog,
  Building2,
  ChevronRight,
  Activity,
  ChartNoAxesCombined,
  LayoutDashboard,
  BadgeCheck,
  ClipboardList,
  CalendarDays,
  XCircle,
} from 'lucide-react';

import PieChart from './components/PieChart1';
import { fetchSuperAdminDashboardOverview } from '../../redux/apis/dashboard';

const formatNumber = (number) =>
  new Intl.NumberFormat('en-IN').format(Number(number) || 0);

const formatDate = (date) => {
  if (!date) return '-';
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return '-';
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const Card = ({
  children,
  className = '',
  as: Component = 'div',
  to,
  ...rest
}) => {
  const base =
    'rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6';

  if (to) {
    return (
      <Link
        to={to}
        className={`${base} block hover:-translate-y-0.5 hover:border-[#e7cbd1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#951c36] ${className}`}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <Component className={`${base} ${className}`} {...rest}>
      {children}
    </Component>
  );
};

const SectionHeading = ({ title, subtitle }) => (
  <div className="mb-5">
    <h2 className="text-lg font-bold text-gray-900 sm:text-xl">{title}</h2>
    {subtitle ? <p className="mt-1 text-sm text-gray-500">{subtitle}</p> : null}
  </div>
);

const StatCard = ({ title, value, icon: Icon, color, description, to }) => (
  <Card to={to} className="relative overflow-hidden">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h3 className="mt-3 break-words text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {value}
        </h3>
      </div>

      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={21} />
      </div>
    </div>

    {description ? (
      <p className="mt-3 text-xs text-gray-400">{description}</p>
    ) : null}

    {to ? (
      <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#951c36]">
        View details
        <ArrowUpRight size={14} />
      </div>
    ) : null}
  </Card>
);

const StatusBadge = ({ status }) => {
  const normalized = String(status || 'PENDING').toUpperCase();
  const styles = {
    APPROVED: 'bg-green-50 text-green-700',
    PENDING: 'bg-amber-50 text-amber-700',
    REJECTED: 'bg-red-50 text-red-700',
    SUSPENDED: 'bg-gray-100 text-gray-700',
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[normalized] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {normalized}
    </span>
  );
};

const ROUTES = {
  members: '/member-list',
  membersApproved: '/member-list?mMembershipStatus=APPROVED',
  membersPending: '/member-list?mMembershipStatus=PENDING',
  membersRejected: '/member-list?mMembershipStatus=REJECTED',
  membersSuspended: '/member-list?mMembershipStatus=SUSPENDED',
  designations: '/designation-list',
  designationsActive: '/designation-list?dStatus=active',
  assignments: '/designation-member-list',
  assignmentsActive: '/designation-member-list?status=ACTIVE',
  assignDesignation: '/assign-designation',
  prakoshth: '/prakoshth-list',
  events: '/event-list',
};

const QUICK_ACTIONS = [
  {
    title: 'Member List',
    description: 'Review and manage members',
    icon: Users,
    color: 'bg-blue-50 text-blue-700',
    to: ROUTES.members,
  },
  {
    title: 'Assign Designation',
    description: 'Create position allotments',
    icon: UserPlus,
    color: 'bg-purple-50 text-purple-700',
    to: ROUTES.assignDesignation,
  },
  {
    title: 'Designation Master',
    description: 'Manage organizational posts',
    icon: UserCog,
    color: 'bg-orange-50 text-orange-700',
    to: ROUTES.designations,
  },
  {
    title: 'Allotment Records',
    description: 'View designation assignments',
    icon: ClipboardList,
    color: 'bg-green-50 text-green-700',
    to: ROUTES.assignments,
  },
  {
    title: 'Prakoshth Master',
    description: 'Organizational wings',
    icon: Flag,
    color: 'bg-pink-50 text-pink-700',
    to: ROUTES.prakoshth,
  },
  {
    title: 'Event Master',
    description: 'Manage party events',
    icon: CalendarDays,
    color: 'bg-indigo-50 text-indigo-700',
    to: ROUTES.events,
  },
];

const SuperAdminDashboard = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await dispatch(fetchSuperAdminDashboardOverview());

      if (!response?.success) {
        throw new Error(response?.message || 'Unable to load dashboard');
      }

      setData(response.data);
    } catch (err) {
      const message = err?.message || 'Unable to load dashboard';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const overview = data?.overview || {};
  const recentMembers = data?.recentMembers || [];
  const recentAssignments = data?.recentAssignments || [];
  const membersByState = data?.membersByState || [];

  const approvalRate =
    overview.totalMembers > 0
      ? Math.round((overview.approvedMembers / overview.totalMembers) * 100)
      : 0;

  const chartMembership = useMemo(
    () => ({
      approved: overview.approvedMembers || 0,
      pending: overview.pendingMembers || 0,
      other: (overview.rejectedMembers || 0) + (overview.suspendedMembers || 0),
    }),
    [overview]
  );

  if (loading && !data) {
    return null;
  }

  if (error && !data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6">
        <div className="max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center">
          <AlertCircle className="mx-auto text-[#951c36]" size={36} />
          <p className="mt-4 font-semibold text-gray-900">{error}</p>
          <button
            type="button"
            onClick={loadDashboard}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#951c36] px-4 py-2.5 text-sm font-semibold text-white"
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f8fc]">
      <main className="mx-auto max-w-[1600px] space-y-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#72152d] via-[#951c36] to-[#c34a3d] p-6 text-white shadow-lg sm:p-8">
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <ShieldCheck size={14} />
                SUPER ADMIN CONTROL CENTER
              </div>

              <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                Organization Overview
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                Live membership, designations, assignments, and organization
                metrics from MongoDB.
              </p>
            </div>

            <button
              type="button"
              onClick={loadDashboard}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <Activity className="text-[#951c36]" size={20} />
            <h2 className="font-bold text-gray-900">Key Metrics</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            <StatCard
              title="Total Members"
              value={formatNumber(overview.totalMembers)}
              icon={Users}
              color="bg-blue-50 text-blue-600"
              description="All registered members"
              to={ROUTES.members}
            />
            <StatCard
              title="Approved Members"
              value={formatNumber(overview.approvedMembers)}
              icon={BadgeCheck}
              color="bg-green-50 text-green-600"
              to={ROUTES.membersApproved}
            />
            <StatCard
              title="Pending Members"
              value={formatNumber(overview.pendingMembers)}
              icon={AlertCircle}
              color="bg-amber-50 text-amber-600"
              to={ROUTES.membersPending}
            />
            <StatCard
              title="Rejected Members"
              value={formatNumber(overview.rejectedMembers)}
              icon={XCircle}
              color="bg-red-50 text-red-600"
              to={ROUTES.membersRejected}
            />
            <StatCard
              title="Active Assignments"
              value={formatNumber(overview.activeAssignments)}
              icon={UserCog}
              color="bg-purple-50 text-purple-600"
              to={ROUTES.assignmentsActive}
            />
            <StatCard
              title="Designations"
              value={formatNumber(overview.totalDesignations)}
              icon={LayoutDashboard}
              color="bg-orange-50 text-orange-600"
              to={ROUTES.designations}
            />
            <StatCard
              title="Prakoshth Wings"
              value={formatNumber(overview.totalPrakoshth)}
              icon={Flag}
              color="bg-pink-50 text-pink-600"
              to={ROUTES.prakoshth}
            />
            <StatCard
              title="Districts"
              value={formatNumber(overview.totalDistricts)}
              icon={MapPinned}
              color="bg-teal-50 text-teal-600"
              to={ROUTES.members}
            />
            <StatCard
              title="Events"
              value={formatNumber(overview.totalEvents)}
              icon={CalendarDays}
              color="bg-indigo-50 text-indigo-600"
              to={ROUTES.events}
            />
          </div>
        </section>

        <section>
          <SectionHeading
            title="Membership Analytics"
            subtitle="Counts by membership status from the Member collection."
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    label: 'Approved',
                    value: overview.approvedMembers,
                    to: ROUTES.membersApproved,
                    color: 'text-green-700',
                  },
                  {
                    label: 'Pending',
                    value: overview.pendingMembers,
                    to: ROUTES.membersPending,
                    color: 'text-amber-700',
                  },
                  {
                    label: 'Rejected',
                    value: overview.rejectedMembers,
                    to: ROUTES.membersRejected,
                    color: 'text-red-700',
                  },
                  {
                    label: 'Suspended',
                    value: overview.suspendedMembers,
                    to: ROUTES.membersSuspended,
                    color: 'text-gray-700',
                  },
                ].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="rounded-xl border border-gray-100 p-4 transition hover:border-[#e7cbd1] hover:bg-[#fffafa]"
                  >
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className={`mt-2 text-2xl font-bold ${item.color}`}>
                      {formatNumber(item.value)}
                    </p>
                  </Link>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-gray-500">New this month</p>
                  <p className="mt-1 text-xl font-bold">
                    +{formatNumber(overview.newMembersThisMonth)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">New this week</p>
                  <p className="mt-1 text-xl font-bold">
                    +{formatNumber(overview.newMembersThisWeek)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Approval rate</p>
                  <p className="mt-1 text-xl font-bold text-green-600">
                    {approvalRate}%
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="font-bold text-gray-900">Membership Status</h3>
              <p className="mt-1 text-xs text-gray-500">
                Approved vs pending vs other
              </p>

              <div className="mt-5 flex min-h-[220px] items-center justify-center">
                <PieChart
                  rentedUnits={chartMembership.approved}
                  vacantUnits={chartMembership.pending + chartMembership.other}
                />
              </div>
            </Card>
          </div>
        </section>

        <section>
          <SectionHeading
            title="Organization & Accounts"
            subtitle="Designations, assignments, and platform users."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              title="Active Designations"
              value={formatNumber(overview.activeDesignations)}
              icon={UserCog}
              color="bg-orange-50 text-orange-600"
              to={ROUTES.designationsActive}
            />
            <StatCard
              title="Total Assignments"
              value={formatNumber(overview.totalAssignments)}
              icon={ClipboardList}
              color="bg-purple-50 text-purple-600"
              to={ROUTES.assignments}
            />
            <StatCard
              title="Pending Post Applications"
              value={formatNumber(overview.positionApplicationsPending)}
              icon={ChartNoAxesCombined}
              color="bg-blue-50 text-blue-600"
              description="No admin list page; member Apply for Post only"
            />
            <StatCard
              title="Super Admins"
              value={formatNumber(overview.superAdmins)}
              icon={ShieldCheck}
              color="bg-red-50 text-red-600"
            />
            <StatCard
              title="Admin Users"
              value={formatNumber(overview.admins)}
              icon={Building2}
              color="bg-gray-100 text-gray-700"
            />
            <StatCard
              title="Member Accounts"
              value={formatNumber(overview.membersRoleUsers)}
              icon={Users}
              color="bg-green-50 text-green-600"
              to={ROUTES.members}
            />
          </div>
        </section>

        <section>
          <SectionHeading
            title="Quick Navigation"
            subtitle="Frequent admin modules."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.title}
                  to={action.to}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gray-200 hover:shadow-md"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.color}`}
                  >
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-gray-800">{action.title}</h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {action.description}
                    </p>
                  </div>

                  <ChevronRight
                    size={18}
                    className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#951c36]"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <Card className="overflow-hidden p-0">
            <div className="border-b border-gray-100 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Recent Members
              </h3>
              <p className="mt-1 text-sm text-gray-500">Latest registrations</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Member</th>
                    <th className="px-5 py-3 font-semibold">Application</th>
                    <th className="px-5 py-3 font-semibold">District</th>
                    <th className="px-5 py-3 font-semibold">Date</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentMembers.map((member) => (
                    <tr key={member._id} className="hover:bg-gray-50">
                      <td className="px-5 py-3">
                        <Link
                          to={`/member/${member._id}`}
                          className="font-semibold text-[#951c36] hover:underline"
                        >
                          {member.fullName || '-'}
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-xs text-gray-500">
                        {member.applicationNo || '-'}
                      </td>
                      <td className="px-5 py-3 text-gray-600">
                        {member.districtName || '-'}
                      </td>
                      <td className="px-5 py-3 text-gray-500">
                        {formatDate(member.createdAt)}
                      </td>
                      <td className="px-5 py-3">
                        <StatusBadge status={member.membershipStatus} />
                      </td>
                    </tr>
                  ))}

                  {recentMembers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-5 py-8 text-center text-gray-500"
                      >
                        No member records yet.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>

            <div className="border-t border-gray-100 px-5 py-4">
              <Link
                to={ROUTES.members}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#951c36] hover:underline"
              >
                View all members
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Card>

          <Card className="overflow-hidden p-0">
            <div className="border-b border-gray-100 p-5 sm:p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Recent Designation Allotments
              </h3>
            </div>

            <div className="divide-y divide-gray-100">
              {recentAssignments.map((item) => (
                <Link
                  key={item._id}
                  to={`/designation-member-list/${item._id}`}
                  className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 transition hover:bg-gray-50"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800">
                      {item.designationName || 'Designation'}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.memberName || '-'} ·{' '}
                      {item.level?.replaceAll('_', ' ')}
                    </p>
                  </div>
                  <StatusBadge status={item.status} />
                </Link>
              ))}

              {recentAssignments.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-gray-500">
                  No assignments recorded yet.
                </p>
              ) : null}
            </div>

            <div className="border-t border-gray-100 px-5 py-4">
              <Link
                to={ROUTES.assignments}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#951c36] hover:underline"
              >
                View allotment records
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Card>
        </section>

        {membersByState.length > 0 ? (
          <section>
            <SectionHeading
              title="Top States by Membership"
              subtitle="Member count by registered state (top 8)."
            />
            <Card>
              <div className="space-y-3">
                {membersByState.map((row) => (
                  <div
                    key={row.stateId}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="font-medium text-gray-800">
                      {row.stateName || 'Unknown state'}
                    </span>
                    <span className="font-bold text-[#951c36]">
                      {formatNumber(row.count)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        ) : null}

        <footer className="flex flex-col items-center justify-between gap-2 border-t border-gray-200 py-6 text-center text-xs text-gray-400 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Rashtriya Adhikar Morcha. All rights
            reserved.
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={14} />
            Live Super Admin Dashboard
          </p>
        </footer>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
