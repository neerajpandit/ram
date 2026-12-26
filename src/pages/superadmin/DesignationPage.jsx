import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Plus,
  RotateCcw,
  Search,
  Pencil,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

import Pagination from '../../components/Pagination';
import Underline from '../../components/Underline';

import {
  fetchDesignationList,
  createDesignation,
  updateDesignation,
} from '../../redux/apis/designation';

import AddDesignationModal from './components/AddDesignationModal';
import EditDesignationModal from './components/EditDesignationModal';
import { useTranslation } from '../../i18n/useTranslation';

const LEVELS = [
  { value: 'NATIONAL', label: 'National' },
  { value: 'STATE', label: 'State' },
  { value: 'DISTRICT', label: 'District' },
  { value: 'NAGAR_NIKAY', label: 'Nagar Nikay' },
  { value: 'BLOCK', label: 'Block' },
  { value: 'GRAM_PANCHAYAT', label: 'Gram Panchayat' },
  { value: 'TEHSIL', label: 'Tehsil' },
];

const getResponseData = (response) =>
  response?.data?.data ?? response?.data ?? {};

const DesignationListPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const [designations, setDesignations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedDesignation, setSelectedDesignation] = useState(null);

  const [searchInput, setSearchInput] = useState(
    searchParams.get('dSearch') || ''
  );

  const [selectedLevel, setSelectedLevel] = useState(
    searchParams.get('dLevel') || ''
  );

  const [selectedStatus, setSelectedStatus] = useState(
    searchParams.get('dStatus') || 'all'
  );

  const [sortBy, setSortBy] = useState(
    searchParams.get('dSortBy') || 'displayOrder'
  );

  const [sortOrder, setSortOrder] = useState(
    searchParams.get('dSortOrder') || 'asc'
  );

  const [pagination, setPagination] = useState({
    currentPage: Math.max(1, Number(searchParams.get('dPage')) || 1),
    totalPages: 1,
    totalCount: 0,
    limit: Math.min(100, Math.max(1, Number(searchParams.get('dLimit')) || 10)),
  });

  const [recallApi, setRecallApi] = useState(false);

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
  // Fetch Designations
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadDesignations = async () => {
      try {
        setLoading(true);

        const params = {
          search: searchInput.trim(),
          level: selectedLevel,
          page: pagination.currentPage,
          limit: pagination.limit,
          sortBy,
          sortOrder,
        };

        if (selectedStatus !== 'all') {
          params.isActive = selectedStatus === 'active';
        }

        const response = await dispatch(fetchDesignationList(params));

        if (!active) return;

        if (response?.success) {
          const data = getResponseData(response);
          const list = Array.isArray(data) ? data : data.designations || [];

          const paginationData = data.pagination || {};

          const total =
            paginationData.totalRecords ??
            paginationData.total ??
            data.total ??
            0;

          const currentPage =
            paginationData.currentPage ??
            paginationData.page ??
            data.page ??
            pagination.currentPage;

          const limit = paginationData.limit ?? data.limit ?? pagination.limit;

          const totalPages =
            paginationData.totalPages ?? Math.ceil(total / limit) ?? 1;

          setDesignations(list);

          setPagination((prev) => ({
            ...prev,
            currentPage: Number(currentPage) || 1,
            totalPages: Number(totalPages) || 1,
            totalCount: Number(total) || 0,
            limit: Number(limit) || prev.limit,
          }));
        } else {
          setDesignations([]);
          setPagination((prev) => ({
            ...prev,
            totalCount: 0,
            totalPages: 1,
          }));

          toast.error(response?.message || 'Unable to fetch designations');
        }
      } catch (error) {
        if (!active) return;

        console.error('Designation loading error:', error);
        setDesignations([]);
        toast.error(error?.message || 'Unable to fetch designations');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDesignations();

    return () => {
      active = false;
    };
  }, [
    dispatch,
    recallApi,
    searchInput,
    selectedLevel,
    selectedStatus,
    sortBy,
    sortOrder,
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
      dSearch: value,
      dPage: 1,
    });
  };

  // --------------------------------------------------
  // Level Filter
  // --------------------------------------------------

  const handleLevelChange = (value) => {
    setSelectedLevel(value);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      dLevel: value,
      dPage: 1,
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
      dStatus: value === 'all' ? '' : value,
      dPage: 1,
    });
  };

  // --------------------------------------------------
  // Clear Filters
  // --------------------------------------------------

  const handleClearFilters = () => {
    setSearchInput('');
    setSelectedLevel('');
    setSelectedStatus('all');
    setSortBy('displayOrder');
    setSortOrder('asc');

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      dSearch: '',
      dLevel: '',
      dStatus: '',
      dPage: 1,
      dSortBy: 'displayOrder',
      dSortOrder: 'asc',
    });
  };

  // --------------------------------------------------
  // Sorting
  // --------------------------------------------------

  const handleSorting = (column) => {
    const newOrder = sortBy === column && sortOrder === 'asc' ? 'desc' : 'asc';

    setSortBy(column);
    setSortOrder(newOrder);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      dSortBy: column,
      dSortOrder: newOrder,
      dPage: 1,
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
        dPage: nextPage,
      });
    }
  };

  const handleLimitChange = (value) => {
    const limit = Number(value);

    if (![10, 20, 50, 100].includes(limit)) return;

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
      limit,
    }));

    updateUrlParams({
      dLimit: limit,
      dPage: 1,
    });
  };

  // --------------------------------------------------
  // Create Designation
  // --------------------------------------------------

  const handleCreateDesignation = async (payload) => {
    try {
      const response = await dispatch(createDesignation(payload));

      if (!response?.success) {
        toast.error(response?.message || 'Unable to create designation');
        return false;
      }

      toast.success(t('toast.designationCreated'));
      setShowAddModal(false);

      setPagination((prev) => ({
        ...prev,
        currentPage: 1,
      }));

      updateUrlParams({ dPage: 1 });
      setRecallApi((prev) => !prev);

      return true;
    } catch (error) {
      console.error('Create designation error:', error);
      toast.error(error?.message || 'Unable to create designation');
      return false;
    }
  };

  const handleEditDesignation = async (payload) => {
    try {
      const response = await dispatch(updateDesignation(payload));

      if (!response?.success) {
        toast.error(response?.message || 'Unable to update designation');
        return false;
      }

      toast.success(t('toast.designationUpdated'));

      setShowEditModal(false);
      setSelectedDesignation(null);
      setRecallApi((prev) => !prev);

      return true;
    } catch (error) {
      console.error('Update Designation Error:', error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Unable to update designation'
      );

      return false;
    }
  };

  // --------------------------------------------------
  // Helpers
  // --------------------------------------------------

  const getLevelLabel = (level) =>
    LEVELS.find((item) => item.value === level)?.label || level;

  const getStatusBadge = (isActive) => (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
      }`}
    >
      {isActive ? t('admin.common.active') : t('admin.common.inactive')}
    </span>
  );

  const renderSortIcon = (column) => {
    if (sortBy !== column) return null;

    return sortOrder === 'asc' ? (
      <ChevronUp size={14} />
    ) : (
      <ChevronDown size={14} />
    );
  };

  const SortableHeader = ({ label, column }) => (
    <button
      type="button"
      onClick={() => handleSorting(column)}
      className="inline-flex items-center gap-1 whitespace-nowrap"
    >
      {label}
      {renderSortIcon(column)}
    </button>
  );

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="space-y-5 p-4">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            <span className="text-primary">Designation</span> Master
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage organizational designations and their hierarchy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="text-sm text-gray-500">
            Total Designations:{' '}
            <span className="font-bold text-gray-800">
              {pagination.totalCount}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
          >
            <Plus size={17} />
            Add Designation
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-gray-800">Designation Filters</h2>
            <p className="mt-1 text-xs text-gray-500">
              Search and filter designations by level and status.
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
              Search Designation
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
                placeholder="Name, Hindi name or code"
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>
          </div>

          {/* Level */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Organizational Level
            </label>

            <select
              value={selectedLevel}
              onChange={(e) => handleLevelChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="">All Levels</option>
              {LEVELS.map((level) => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Status
            </label>

            <select
              value={selectedStatus}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Page Size */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Records Per Page
            </label>

            <select
              value={pagination.limit}
              onChange={(e) => handleLimitChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              {[10, 20, 50, 100].map((limit) => (
                <option key={limit} value={limit}>
                  {limit} Records
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm custom-scrollbar">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                #
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                <SortableHeader
                  label={t('admin.designation.columns.name')}
                  column="name"
                />
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                <SortableHeader
                  label={t('admin.designation.columns.code')}
                  column="code"
                />
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                <SortableHeader
                  label={t('admin.designation.columns.level')}
                  column="level"
                />
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Max Members
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Tenure
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Status
              </th>

              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {designations.length === 0 ? (
              !loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-10 text-center text-sm font-medium text-gray-500"
                  >
                    No designations found.
                  </td>
                </tr>
              ) : null
            ) : (
              designations.map((designation, index) => (
                <tr
                  key={designation._id}
                  className="transition hover:bg-orange-50/40"
                >
                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-500">
                    {(pagination.currentPage - 1) * pagination.limit +
                      index +
                      1}
                  </td>

                  <td className="min-w-[220px] px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {designation.name || 'N/A'}
                    </p>
                    {designation.nameHi && (
                      <p className="mt-1 text-xs text-gray-500">
                        {designation.nameHi}
                      </p>
                    )}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <span className="rounded bg-gray-100 px-2 py-1 font-mono text-xs font-semibold text-gray-700">
                      {designation.code || 'N/A'}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                    {getLevelLabel(designation.level)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                    {designation.maxMembers ?? 'N/A'}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                    {designation.tenureMonths
                      ? `${designation.tenureMonths} months`
                      : 'N/A'}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    {getStatusBadge(designation.isActive)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDesignation(designation);
                        setShowEditModal(true);
                      }}
                      className="inline-flex items-center gap-1 font-medium text-blue-600 hover:text-blue-800"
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

      {/* Add Designation Modal */}
      <AddDesignationModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleCreateDesignation}
      />
      {/* Edit Designation Modal */}
      <EditDesignationModal
        isOpen={showEditModal}
        designation={selectedDesignation}
        onClose={() => {
          setShowEditModal(false);
          setSelectedDesignation(null);
        }}
        onSubmit={handleEditDesignation}
      />
    </div>
  );
};

export default DesignationListPage;
