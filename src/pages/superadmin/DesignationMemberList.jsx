import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Search,
  RotateCcw,
  Eye,
  ChevronLeft,
  ChevronRight,
  Users,
  BadgeCheck,
  CalendarDays,
  Filter,
  MapPin,
} from 'lucide-react';

import { fetchPositionAssignmentList } from '../../redux/apis/positionAssignment';

import { fetchStateList, fetchDistrictList } from '../../redux/apis/stateDist';
import { useTranslation } from '../../i18n/useTranslation';
import {
  getDesignationLabel,
  getEntityDisplayName,
} from '../../utils/entityDisplay';

const LEVELS = [
  { value: 'NATIONAL', label: 'National' },
  { value: 'STATE', label: 'State' },
  { value: 'DISTRICT', label: 'District' },
  { value: 'NAGAR_NIKAY', label: 'Nagar Nikay' },
  { value: 'BLOCK', label: 'Block' },
  { value: 'GRAM_PANCHAYAT', label: 'Gram Panchayat' },
  { value: 'TEHSIL', label: 'Tehsil' },
];

const STATUSES = ['ACTIVE', 'COMPLETED', 'REMOVED', 'REPLACED', 'CANCELLED'];

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-orange-100';

const getName = (value, options) => getEntityDisplayName(value, options);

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

const getStatusStyle = (status) => {
  const styles = {
    ACTIVE: 'bg-green-100 text-green-700',
    COMPLETED: 'bg-blue-100 text-blue-700',
    REMOVED: 'bg-red-100 text-red-700',
    REPLACED: 'bg-orange-100 text-orange-700',
    CANCELLED: 'bg-gray-100 text-gray-700',
  };

  return styles[status] || 'bg-gray-100 text-gray-700';
};

const getLocation = (assignment) => {
  const location = assignment?.location || {};

  const parts = [
    getName(location.state),
    getName(location.district),
    location.localUnitName,
  ].filter((item) => item && item !== '-');

  return parts.length ? parts.join(' • ') : 'National Level';
};

const extractList = (response) => {
  const data = response?.data;

  if (Array.isArray(data)) return data;

  return data?.assignments || data?.positionAssignments || data?.records || [];
};

const DesignationMemberList = () => {
  const { t, language } = useTranslation();
  const preferHindi = language === 'hi';
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const [records, setRecords] = useState([]);
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [statesLoading, setStatesLoading] = useState(false);
  const [districtsLoading, setDistrictsLoading] = useState(false);

  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);
  const [limit, setLimit] = useState(10);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    level: searchParams.get('level') || '',
    status: searchParams.get('status') || '',
    state: searchParams.get('state') || '',
    district: searchParams.get('district') || '',
  });

  const [searchInput, setSearchInput] = useState(filters.search);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const updateFilter = (key, value) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));

    setPage(1);
  };

  // Load states for location filter
  useEffect(() => {
    let active = true;

    const loadStates = async () => {
      try {
        setStatesLoading(true);

        const response = await dispatch(fetchStateList({ limit: 100 }));

        if (!active) return;

        if (response?.success) {
          setStates(
            Array.isArray(response.data)
              ? response.data
              : response.data?.states || []
          );
        }
      } catch (error) {
        if (active) {
          console.error('Load states error:', error);
        }
      } finally {
        if (active) setStatesLoading(false);
      }
    };

    loadStates();

    return () => {
      active = false;
    };
  }, [dispatch]);

  // Load districts when state filter changes
  useEffect(() => {
    let active = true;

    const loadDistricts = async () => {
      setDistricts([]);

      if (!filters.state) return;

      try {
        setDistrictsLoading(true);

        const response = await dispatch(
          fetchDistrictList({
            state: filters.state,
            limit: 100,
          })
        );

        if (!active) return;

        if (response?.success) {
          setDistricts(
            Array.isArray(response.data)
              ? response.data
              : response.data?.districts || []
          );
        }
      } catch (error) {
        if (active) {
          console.error('Load districts error:', error);
        }
      } finally {
        if (active) setDistrictsLoading(false);
      }
    };

    loadDistricts();

    return () => {
      active = false;
    };
  }, [dispatch, filters.state]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((previous) => {
        if (previous.search === searchInput.trim()) {
          return previous;
        }

        return {
          ...previous,
          search: searchInput.trim(),
        };
      });

      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch allotment records
  const loadRecords = useCallback(async () => {
    try {
      setLoading(true);

      const params = {
        page,
        limit,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      };

      Object.entries(filters).forEach(([key, value]) => {
        if (value) params[key] = value;
      });

      const response = await dispatch(fetchPositionAssignmentList(params));

      if (!response?.success) {
        throw new Error(
          response?.message || 'Unable to load designation records'
        );
      }

      const list = extractList(response);

      setRecords(list);

      const data = response.data || {};

      setTotal(Number(data.total ?? data.totalRecords ?? list.length));
    } catch (error) {
      console.error('Designation list error:', error);
      setRecords([]);
      setTotal(0);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Unable to load designation records'
      );
    } finally {
      setLoading(false);
    }
  }, [dispatch, filters, page, limit]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // Keep URL filters shareable
  useEffect(() => {
    const params = {};

    Object.entries(filters).forEach(([key, value]) => {
      if (value) params[key] = value;
    });

    if (page > 1) params.page = String(page);

    setSearchParams(params, { replace: true });
  }, [filters, page, setSearchParams]);

  const resetFilters = () => {
    setSearchInput('');

    setFilters({
      search: '',
      level: '',
      status: '',
      state: '',
      district: '',
    });

    setPage(1);
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="space-y-5 p-4">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            <span className="text-primary">Designation</span> Member List
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and manage all organizational designation allotments.
          </p>
        </div>

        <Link
          to="/designation-allotment"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
        >
          <BadgeCheck size={17} />
          Allot Designation
        </Link>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-3 text-primary">
              <Users size={21} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Matching Records</p>

              <p className="text-2xl font-bold text-gray-800">{total}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <Filter size={21} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Active Filters</p>

              <p className="text-2xl font-bold text-gray-800">
                {activeFilterCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FILTERS */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-primary" />
            <h2 className="font-semibold text-gray-800">Search & Filters</h2>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-500 transition hover:text-primary"
          >
            <RotateCcw size={15} />
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {/* SEARCH */}
          <div className="relative md:col-span-2 xl:col-span-3">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search member, phone, application number or designation..."
              className={`${inputClass} pl-10`}
            />
          </div>

          {/* LEVEL */}
          <select
            value={filters.level}
            onChange={(event) => updateFilter('level', event.target.value)}
            className={inputClass}
          >
            <option value="">All organizational levels</option>

            {LEVELS.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label}
              </option>
            ))}
          </select>

          {/* STATUS */}
          <select
            value={filters.status}
            onChange={(event) => updateFilter('status', event.target.value)}
            className={inputClass}
          >
            <option value="">All statuses</option>

            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          {/* STATE */}
          <select
            value={filters.state}
            onChange={(event) => {
              setFilters((previous) => ({
                ...previous,
                state: event.target.value,
                district: '',
              }));

              setPage(1);
            }}
            disabled={statesLoading}
            className={inputClass}
          >
            <option value="">
              {statesLoading
                ? t('admin.common.loadingStates')
                : t('admin.memberList.allStates')}
            </option>

            {states.map((state) => (
              <option key={state._id} value={state._id}>
                {getName(state)}
              </option>
            ))}
          </select>

          {/* DISTRICT */}
          <select
            value={filters.district}
            onChange={(event) => updateFilter('district', event.target.value)}
            disabled={!filters.state || districtsLoading}
            className={inputClass}
          >
            <option value="">
              {!filters.state
                ? 'Select state first'
                : districtsLoading
                  ? t('admin.common.loadingDistricts')
                  : 'All districts'}
            </option>

            {districts.map((district) => (
              <option key={district._id} value={district._id}>
                {getName(district)}
              </option>
            ))}
          </select>

          {/* LIMIT */}
          <select
            value={limit}
            onChange={(event) => {
              setLimit(Number(event.target.value));
              setPage(1);
            }}
            className={inputClass}
          >
            <option value={10}>10 records per page</option>
            <option value={20}>20 records per page</option>
            <option value={50}>50 records per page</option>
            <option value={100}>100 records per page</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 p-4">
          <div>
            <h2 className="font-semibold text-gray-800">Allotment Records</h2>

            <p className="mt-1 text-xs text-gray-500">
              {total} record{total === 1 ? '' : 's'} found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Member</th>
                <th className="px-4 py-3 font-semibold">Designation</th>
                <th className="px-4 py-3 font-semibold">Level</th>
                <th className="px-4 py-3 font-semibold">Location</th>
                <th className="px-4 py-3 font-semibold">Start Date</th>
                <th className="px-4 py-3 font-semibold">End Date</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {records.length > 0 ? (
                records.map((record) => (
                  <tr key={record._id} className="transition hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800">
                        {record.member?.fullName || getName(record.member)}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {record.member?.applicationNo || '-'}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {record.member?.phoneNumber || '-'}
                      </p>
                    </td>

                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800">
                        {getDesignationLabel(record.designation, {
                          preferHindi,
                        })}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {record.designation?.code || '-'}
                      </p>
                    </td>

                    <td className="px-4 py-3">
                      <span className="rounded-md bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700">
                        {record.level?.replaceAll('_', ' ') || '-'}
                      </span>
                    </td>

                    <td className="max-w-[220px] px-4 py-3">
                      <div className="flex items-start gap-1.5 text-gray-600">
                        <MapPin
                          size={14}
                          className="mt-0.5 shrink-0 text-gray-400"
                        />

                        <span className="text-xs">{getLocation(record)}</span>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                      {formatDate(record.startDate)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                      {formatDate(record.endDate)}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(record.status)}`}
                      >
                        {record.status || '-'}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <Link
                        to={`/designation-member-list/${record._id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-primary hover:text-primary"
                      >
                        <Eye size={15} />
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              ) : !loading ? (
                <tr>
                  <td colSpan={8} className="py-14 text-center">
                    <div className="flex flex-col items-center">
                      <div className="rounded-full bg-gray-100 p-4 text-gray-400">
                        <Users size={25} />
                      </div>

                      <p className="mt-3 font-medium text-gray-700">
                        No designation records found
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        Try changing your search or filters.
                      </p>

                      <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-3 text-sm font-medium text-primary hover:underline"
                      >
                        Clear filters
                      </button>
                    </div>
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-4 py-3">
          <p className="text-xs text-gray-500">
            Showing {total === 0 ? 0 : (page - 1) * limit + 1} to{' '}
            {Math.min(page * limit, total)} of {total} records
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((previous) => previous - 1)}
              className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages || loading}
              onClick={() => setPage((previous) => previous + 1)}
              className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignationMemberList;
