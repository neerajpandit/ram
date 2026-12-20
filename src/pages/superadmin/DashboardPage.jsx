import React, { useMemo, useState } from 'react';
import {
  Users,
  Flag,
  MapPinned,
  HandHeart,
  Wallet,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  CalendarDays,
  Download,
  RefreshCw,
  Search,
  Bell,
  ShieldCheck,
  UserPlus,
  UserCog,
  Building2,
  FileText,
  Settings,
  ChevronRight,
  Clock3,
  CheckCircle2,
  XCircle,
  Activity,
  ChartNoAxesCombined,
  IndianRupee,
  LayoutDashboard,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';

import PieChart from './components/PieChart1';
import PieChart2 from './components/PieChart2';

/* ---------------- DEMO DATA ---------------- */

const INITIAL_DASHBOARD_DATA = {
  totalMembers: 5200,
  prakoshth: 38,
  districts: 42,
  volunteers: 1200,
  donations: 850000,
  pendingDonations: 150000,
  pendingMembers: 150,
  approvedMembers: 4800,
  rejectedMembers: 250,
  activeDesignations: 325,
  activeAdmins: 28,
  newMembersThisMonth: 385,
};

const RECENT_ACTIVITIES = [
  {
    id: 1,
    title: 'New member registered',
    description: 'A new membership application was submitted.',
    time: '10 minutes ago',
    type: 'member',
  },
  {
    id: 2,
    title: 'Donation received',
    description: 'A donation payment was successfully received.',
    time: '35 minutes ago',
    type: 'donation',
  },
  {
    id: 3,
    title: 'Designation assigned',
    description: 'A district-level designation was assigned.',
    time: '1 hour ago',
    type: 'designation',
  },
  {
    id: 4,
    title: 'District information updated',
    description: 'Organization district information was updated.',
    time: '3 hours ago',
    type: 'organization',
  },
];

const RECENT_MEMBERS = [
  {
    id: 1,
    name: 'Rahul Sharma',
    applicationNo: 'RAM-MEM-202612-000101',
    district: 'Lucknow',
    status: 'Pending',
    date: '20 Dec 2026',
  },
  {
    id: 2,
    name: 'Amit Verma',
    applicationNo: 'RAM-MEM-202612-000102',
    district: 'Ayodhya',
    status: 'Approved',
    date: '20 Dec 2026',
  },
  {
    id: 3,
    name: 'Priya Singh',
    applicationNo: 'RAM-MEM-202612-000103',
    district: 'Kanpur',
    status: 'Pending',
    date: '19 Dec 2026',
  },
  {
    id: 4,
    name: 'Vikash Yadav',
    applicationNo: 'RAM-MEM-202612-000104',
    district: 'Varanasi',
    status: 'Approved',
    date: '19 Dec 2026',
  },
];

const QUICK_ACTIONS = [
  {
    title: 'Add Member',
    description: 'Register a new member',
    icon: UserPlus,
    color: 'bg-blue-50 text-blue-700',
    path: '/members',
  },
  {
    title: 'Manage Designations',
    description: 'Assign organizational roles',
    icon: UserCog,
    color: 'bg-purple-50 text-purple-700',
    path: '/designations',
  },
  {
    title: 'Manage Districts',
    description: 'View district organization',
    icon: MapPinned,
    color: 'bg-green-50 text-green-700',
    path: '/districts',
  },
  {
    title: 'Donations',
    description: 'Review donation records',
    icon: Wallet,
    color: 'bg-orange-50 text-orange-700',
    path: '/donations',
  },
  {
    title: 'Manage Admins',
    description: 'Manage administrative access',
    icon: ShieldCheck,
    color: 'bg-pink-50 text-pink-700',
    path: '/users',
  },
  {
    title: 'Reports',
    description: 'View organizational reports',
    icon: FileText,
    color: 'bg-indigo-50 text-indigo-700',
    path: '/reports',
  },
];

/* ---------------- HELPERS ---------------- */

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const formatNumber = (number) => new Intl.NumberFormat('en-IN').format(number);

/* ---------------- REUSABLE COMPONENTS ---------------- */

const Card = ({ children, className = '' }) => (
  <div
    className={`rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6 ${className}`}
  >
    {children}
  </div>
);

const SectionHeading = ({ title, subtitle, action }) => (
  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
    <div>
      <h2 className="text-lg font-bold text-gray-900 sm:text-xl">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
    </div>
    {action}
  </div>
);

const StatCard = ({
  title,
  value,
  icon: Icon,
  color,
  trend,
  trendLabel = 'vs last month',
  description,
}) => (
  <Card className="relative overflow-hidden">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          {value}
        </h3>
      </div>

      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}
      >
        <Icon size={21} />
      </div>
    </div>

    <div className="mt-4 flex flex-wrap items-center gap-2">
      {trend !== undefined && (
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
            trend >= 0 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}
        >
          {trend >= 0 ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {Math.abs(trend)}%
        </span>
      )}
      <span className="text-xs text-gray-400">{trendLabel}</span>
    </div>

    {description && <p className="mt-2 text-xs text-gray-400">{description}</p>}
  </Card>
);

const StatusBadge = ({ status }) => {
  const styles = {
    Approved: 'bg-green-50 text-green-700',
    Pending: 'bg-amber-50 text-amber-700',
    Rejected: 'bg-red-50 text-red-700',
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  );
};

/* ---------------- MAIN DASHBOARD ---------------- */

const SuperAdminDashboard = () => {
  const [dashboardData] = useState(INITIAL_DASHBOARD_DATA);
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');
  const [search, setSearch] = useState('');
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredMembers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return RECENT_MEMBERS.filter(
      (member) =>
        member.name.toLowerCase().includes(query) ||
        member.applicationNo.toLowerCase().includes(query) ||
        member.district.toLowerCase().includes(query)
    );
  }, [search]);

  const activities = showAllActivities
    ? RECENT_ACTIVITIES
    : RECENT_ACTIVITIES.slice(0, 3);

  const memberApprovalRate =
    dashboardData.totalMembers > 0
      ? Math.round(
          (dashboardData.approvedMembers / dashboardData.totalMembers) * 100
        )
      : 0;

  const handleQuickAction = (path) => {
    // Replace these paths if your actual admin routes are different.
    window.location.href = path;
  };

  const handleExport = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Total Members', dashboardData.totalMembers],
      ['Approved Members', dashboardData.approvedMembers],
      ['Pending Members', dashboardData.pendingMembers],
      ['Rejected Members', dashboardData.rejectedMembers],
      ['Total Prakoshth', dashboardData.prakoshth],
      ['Districts', dashboardData.districts],
      ['Volunteers', dashboardData.volunteers],
      ['Total Donations', dashboardData.donations],
      ['Pending Donations', dashboardData.pendingDonations],
    ];

    const csv = rows.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'super-admin-dashboard-report.csv';
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="flex min-h-[72px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#951c36] text-white">
              <LayoutDashboard size={21} />
            </div>

            <div>
              <h1 className="text-sm font-bold text-gray-900 sm:text-base">
                Super Admin
              </h1>
              <p className="text-[11px] text-gray-500">
                Organization Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <span className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 sm:flex">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              System Overview
            </span>

            <button
              className="relative rounded-xl border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#951c36] text-sm font-bold text-white">
              SA
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE QUICK MENU */}
      {mobileMenuOpen && (
        <div className="border-b border-gray-200 bg-white p-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.title}
                onClick={() => handleQuickAction(action.path)}
                className="rounded-xl border border-gray-100 p-3 text-left text-sm font-medium text-gray-700"
              >
                {action.title}
              </button>
            ))}
          </div>
        </div>
      )}

      <main className="mx-auto max-w-[1600px] space-y-9 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* WELCOME */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#72152d] via-[#951c36] to-[#c34a3d] p-6 text-white shadow-lg sm:p-8">
          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[45px] border-white/5" />
          <div className="absolute -bottom-36 right-1/3 h-72 w-72 rounded-full border-[45px] border-white/5" />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <ShieldCheck size={14} />
                SUPER ADMIN CONTROL CENTER
              </div>

              <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                Organization Overview
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                Monitor membership, organizational structure, donations,
                administration and overall party operations from one place.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                  <p className="text-xs text-white/70">Total Members</p>
                  <p className="mt-1 text-xl font-bold">
                    {formatNumber(dashboardData.totalMembers)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                  <p className="text-xs text-white/70">Districts</p>
                  <p className="mt-1 text-xl font-bold">
                    {dashboardData.districts}
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3">
                  <p className="text-xs text-white/70">Prakoshth</p>
                  <p className="mt-1 text-xl font-bold">
                    {dashboardData.prakoshth}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleExport}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#951c36] shadow-sm transition hover:bg-gray-100"
              >
                <Download size={17} />
                Export Report
              </button>

              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <RefreshCw size={17} />
                Refresh
              </button>
            </div>
          </div>
        </section>

        {/* PAGE TITLE + PERIOD */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Dashboard Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Key performance indicators and organizational statistics.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2">
            <CalendarDays size={17} className="text-gray-500" />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-transparent text-sm font-medium text-gray-700 outline-none"
            >
              <option>This Month</option>
              <option>Last Month</option>
              <option>Last 3 Months</option>
              <option>This Year</option>
            </select>
          </div>
        </section>

        {/* PRIMARY STATS */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Activity className="text-[#951c36]" size={20} />
            <h2 className="font-bold text-gray-900">Organization Statistics</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
            <StatCard
              title="Total Members"
              value={formatNumber(dashboardData.totalMembers)}
              icon={Users}
              color="bg-blue-50 text-blue-600"
              trend={12.5}
              description="Registered members"
            />

            <StatCard
              title="Total Prakoshth"
              value={dashboardData.prakoshth}
              icon={Flag}
              color="bg-orange-50 text-orange-600"
              trend={4.2}
              description="Organizational wings"
            />

            <StatCard
              title="Districts Covered"
              value={dashboardData.districts}
              icon={MapPinned}
              color="bg-green-50 text-green-600"
              trend={8.1}
              description="District presence"
            />

            <StatCard
              title="Active Volunteers"
              value={formatNumber(dashboardData.volunteers)}
              icon={HandHeart}
              color="bg-purple-50 text-purple-600"
              trend={9.3}
              description="Volunteer network"
            />

            <StatCard
              title="Total Donations"
              value={formatCurrency(dashboardData.donations)}
              icon={Wallet}
              color="bg-pink-50 text-pink-600"
              trend={15.8}
              description="Collected amount"
            />

            <StatCard
              title="Pending Applications"
              value={dashboardData.pendingMembers}
              icon={AlertCircle}
              color="bg-red-50 text-red-600"
              trend={-3.5}
              description="Awaiting approval"
            />
          </div>
        </section>

        {/* MEMBERSHIP ANALYTICS */}
        <section>
          <SectionHeading
            title="Membership Analytics"
            subtitle="Understand membership approvals and organizational growth."
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Membership Overview
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Current membership distribution
                  </p>
                </div>
                <Users className="text-[#951c36]" size={21} />
              </div>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {[
                  {
                    label: 'Approved Members',
                    value: dashboardData.approvedMembers,
                    color: 'bg-green-500',
                    percentage: memberApprovalRate,
                  },
                  {
                    label: 'Pending Members',
                    value: dashboardData.pendingMembers,
                    color: 'bg-amber-500',
                    percentage: Math.round(
                      (dashboardData.pendingMembers /
                        dashboardData.totalMembers) *
                        100
                    ),
                  },
                  {
                    label: 'Rejected Members',
                    value: dashboardData.rejectedMembers,
                    color: 'bg-red-500',
                    percentage: Math.round(
                      (dashboardData.rejectedMembers /
                        dashboardData.totalMembers) *
                        100
                    ),
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-sm text-gray-500">{item.label}</p>
                    <p className="mt-2 text-2xl font-bold text-gray-900">
                      {formatNumber(item.value)}
                    </p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: `${Math.min(item.percentage, 100)}%`,
                        }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-gray-400">
                      {item.percentage}% of total members
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-gray-100 pt-5">
                <div>
                  <p className="text-xs text-gray-500">
                    New Members This Month
                  </p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    +{dashboardData.newMembersThisMonth}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Approval Rate</p>
                  <p className="mt-1 text-xl font-bold text-green-600">
                    {memberApprovalRate}%
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="font-bold text-gray-900">
                Organization Distribution
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Prakoshth and district overview
              </p>

              <div className="mt-5 flex min-h-[240px] items-center justify-center">
                <PieChart
                  rentedUnits={dashboardData.prakoshth}
                  vacantUnits={dashboardData.districts}
                />
              </div>

              <div className="flex justify-center gap-5 text-xs text-gray-500">
                <span>Prakoshth: {dashboardData.prakoshth}</span>
                <span>Districts: {dashboardData.districts}</span>
              </div>
            </Card>
          </div>
        </section>

        {/* DONATION ANALYTICS */}
        <section>
          <SectionHeading
            title="Financial Overview"
            subtitle="Monitor donation collections and pending payments."
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Card>
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-green-50 p-3 text-green-600">
                  <IndianRupee size={22} />
                </div>
                <span className="text-xs font-semibold text-green-600">
                  Collected
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500">
                Total Collected Donations
              </p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {formatCurrency(dashboardData.donations)}
              </h3>
            </Card>

            <Card>
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                  <Clock3 size={22} />
                </div>
                <span className="text-xs font-semibold text-amber-600">
                  Pending
                </span>
              </div>

              <p className="mt-5 text-sm text-gray-500">Pending Donations</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {formatCurrency(dashboardData.pendingDonations)}
              </h3>
            </Card>

            <Card>
              <h3 className="font-bold text-gray-900">Donation Distribution</h3>
              <p className="mt-1 text-xs text-gray-500">Collected vs pending</p>

              <div className="mt-4 flex min-h-[200px] items-center justify-center">
                <PieChart2
                  paidBill={dashboardData.donations}
                  pendingBill={dashboardData.pendingDonations}
                />
              </div>
            </Card>
          </div>
        </section>

        {/* QUICK ACTIONS */}
        <section>
          <SectionHeading
            title="Quick Administration"
            subtitle="Frequently used Super Admin operations."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;

              return (
                <button
                  key={action.title}
                  onClick={() => handleQuickAction(action.path)}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-gray-200 hover:shadow-md"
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
                </button>
              );
            })}
          </div>
        </section>

        {/* RECENT MEMBERS */}
        <section>
          <Card className="overflow-hidden p-0">
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Recent Membership Applications
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  Latest member registration activity.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2">
                <Search size={16} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search members..."
                  className="w-32 text-sm outline-none sm:w-44"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">
                <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Member</th>
                    <th className="px-6 py-4 font-semibold">Application No.</th>
                    <th className="px-6 py-4 font-semibold">District</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fff1f1] text-xs font-bold text-[#951c36]">
                            {member.name
                              .split(' ')
                              .map((word) => word[0])
                              .slice(0, 2)
                              .join('')}
                          </div>
                          <span className="text-sm font-semibold text-gray-800">
                            {member.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-500">
                        {member.applicationNo}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {member.district}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {member.date}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={member.status} />
                      </td>
                    </tr>
                  ))}

                  {filteredMembers.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-10 text-center text-sm text-gray-500"
                      >
                        No matching members found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-gray-100 px-6 py-4">
              <button
                onClick={() => handleQuickAction('/members')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#951c36] hover:underline"
              >
                View All Members
                <ArrowUpRight size={16} />
              </button>
            </div>
          </Card>
        </section>

        {/* ACTIVITY AND ALERTS */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">Recent Activity</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Latest administrative operations.
                </p>
              </div>
              <Activity className="text-[#951c36]" size={21} />
            </div>

            <div className="space-y-5">
              {activities.map((activity) => {
                const activityIcons = {
                  member: Users,
                  donation: Wallet,
                  designation: UserCog,
                  organization: Building2,
                };

                const Icon = activityIcons[activity.type] || Activity;

                return (
                  <div key={activity.id} className="flex gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-[#951c36]">
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-gray-800">
                        {activity.title}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        {activity.description}
                      </p>
                      <p className="mt-1 text-[11px] text-gray-400">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setShowAllActivities(!showAllActivities)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              {showAllActivities ? 'Show Less' : 'View All Activity'}
              <ChevronRight size={16} />
            </button>
          </Card>

          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">
                  Administrative Alerts
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Items that may require your attention.
                </p>
              </div>
              <AlertCircle className="text-amber-500" size={21} />
            </div>

            <div className="space-y-3">
              <div className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
                <Clock3 className="mt-0.5 shrink-0 text-amber-600" size={19} />
                <div>
                  <p className="text-sm font-semibold text-amber-900">
                    Pending Membership Approvals
                  </p>
                  <p className="mt-1 text-xs text-amber-800">
                    {dashboardData.pendingMembers} applications are waiting for
                    review.
                  </p>
                  <button
                    onClick={() => handleQuickAction('/members')}
                    className="mt-2 text-xs font-bold text-amber-900 hover:underline"
                  >
                    Review applications →
                  </button>
                </div>
              </div>

              <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <Wallet className="mt-0.5 shrink-0 text-blue-600" size={19} />
                <div>
                  <p className="text-sm font-semibold text-blue-900">
                    Pending Donations
                  </p>
                  <p className="mt-1 text-xs text-blue-800">
                    {formatCurrency(dashboardData.pendingDonations)} pending
                    amount.
                  </p>
                  <button
                    onClick={() => handleQuickAction('/donations')}
                    className="mt-2 text-xs font-bold text-blue-900 hover:underline"
                  >
                    Review donations →
                  </button>
                </div>
              </div>

              <div className="flex gap-3 rounded-xl border border-green-100 bg-green-50/70 p-4">
                <CheckCircle2
                  className="mt-0.5 shrink-0 text-green-600"
                  size={19}
                />
                <div>
                  <p className="text-sm font-semibold text-green-900">
                    Organization Overview
                  </p>
                  <p className="mt-1 text-xs text-green-800">
                    {dashboardData.districts} districts are represented in the
                    dashboard data.
                  </p>
                  <p className="mt-2 text-xs font-semibold text-green-800">
                    Demo overview — live verification pending.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* ADMIN CONTROL */}
        <section>
          <SectionHeading
            title="System Administration"
            subtitle="High-level administrative controls and organizational management."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Admin Management',
                description: `${dashboardData.activeAdmins} administrative accounts`,
                icon: ShieldCheck,
                path: '/users',
              },
              {
                title: 'Designation Management',
                description: `${dashboardData.activeDesignations} active designations`,
                icon: UserCog,
                path: '/designations',
              },
              {
                title: 'Organization Setup',
                description: 'States, districts and Prakoshth',
                icon: Building2,
                path: '/organization',
              },
              {
                title: 'System Settings',
                description: 'Manage application settings',
                icon: Settings,
                path: '/settings',
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.title}
                  onClick={() => handleQuickAction(item.path)}
                  className="rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:border-[#e7cbd1] hover:shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1f1] text-[#951c36]">
                    <Icon size={21} />
                  </div>
                  <h3 className="font-bold text-gray-800">{item.title}</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#951c36]">
                    Open Module <ExternalLink size={13} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-gray-200 py-6 text-center text-xs text-gray-400 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Rashtriya Adhikar Morcha. All rights
            reserved.
          </p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={14} />
            Super Admin Control Center
          </p>
        </footer>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
