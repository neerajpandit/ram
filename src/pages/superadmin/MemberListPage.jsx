import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTable, useSortBy } from 'react-table';

import { useConstants } from '../../i18n/useConstants';
import Pagination from '../../components/Pagination';
import Underline from '../../components/Underline';

import { fetchMemberList } from '../../redux/apis/member';
import { fetchStateList, fetchDistrictList } from '../../redux/apis/stateDist';

import { RotateCcw } from 'lucide-react';
import { useTranslation } from '../../i18n/useTranslation';

const getList = (response, key) => {
  const data = response?.data?.data ?? response?.data ?? {};

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.docs)) return data.docs;

  return [];
};

const MemberListPage = () => {
  const { t } = useTranslation();
  const CONSTANTS = useConstants();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const { userRole } = useSelector(
    (state) => state.userDetailsSlice.details || {}
  );

  const [memberList, setMemberList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [districtLoading, setDistrictLoading] = useState(false);

  const [searchInput, setSearchInput] = useState(
    searchParams.get('mSearch') || ''
  );

  const [sortBy, setSortBy] = useState(
    searchParams.get('mSortBy') || 'createdAt'
  );

  const [sortOrder, setSortOrder] = useState(
    searchParams.get('mSortOrder') || '-1'
  );

  const [selectedState, setSelectedState] = useState(
    searchParams.get('mState') || ''
  );

  const [selectedDistrict, setSelectedDistrict] = useState(
    searchParams.get('mDistrict') || ''
  );

  const [selectedPrakoshth, setSelectedPrakoshth] = useState(
    searchParams.get('mPrakoshth') || ''
  );

  const [selectedMembershipStatus, setSelectedMembershipStatus] = useState(
    searchParams.get('mMembershipStatus') || ''
  );

  const [recallApi, setRecallApi] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: Number(searchParams.get('mPage')) || 1,
    totalPages: 1,
    totalCount: 0,
    limit: 10,
  });

  // --------------------------------------------------
  // Fetch States
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadStates = async () => {
      try {
        const response = await dispatch(fetchStateList({ limit: 100 }));

        if (!active) return;

        if (response?.success) {
          setStates(getList(response, 'states'));
        } else {
          toast.error(response?.message || t('toast.unableLoadStates'));
        }
      } catch (error) {
        if (active) {
          console.error('State loading error:', error);
          toast.error(t('toast.unableLoadStates'));
        }
      }
    };

    loadStates();

    return () => {
      active = false;
    };
  }, [dispatch]);

  // --------------------------------------------------
  // Fetch Districts Based on Selected State
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadDistricts = async () => {
      setDistricts([]);

      if (!selectedState) {
        setDistrictLoading(false);
        return;
      }

      try {
        setDistrictLoading(true);

        const response = await dispatch(
          fetchDistrictList({ state: selectedState, limit: 100 })
        );

        if (!active) return;

        if (response?.success) {
          setDistricts(getList(response, 'districts'));
        } else {
          setDistricts([]);
          toast.error(response?.message || t('toast.unableLoadDistricts'));
        }
      } catch (error) {
        if (active) {
          console.error('District loading error:', error);
          setDistricts([]);
          toast.error(t('toast.unableLoadDistricts'));
        }
      } finally {
        if (active) setDistrictLoading(false);
      }
    };

    loadDistricts();

    return () => {
      active = false;
    };
  }, [dispatch, selectedState]);

  // --------------------------------------------------
  // Prakoshth Options
  // --------------------------------------------------

  const prakoshthOptions = useMemo(() => {
    const uniquePrakoshths = new Map();

    memberList.forEach((member) => {
      const prakoshth = member.prakoshth;

      if (prakoshth?._id) {
        uniquePrakoshths.set(prakoshth._id, prakoshth);
      }
    });

    return Array.from(uniquePrakoshths.values()).sort((a, b) =>
      (a.nameEn || '').localeCompare(b.nameEn || '')
    );
  }, [memberList]);

  // --------------------------------------------------
  // Fetch Member List
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadMembers = async () => {
      try {
        setLoading(true);

        const response = await dispatch(
          fetchMemberList({
            search: searchInput.trim(),
            state: selectedState,
            district: selectedDistrict,
            prakoshth: selectedPrakoshth,
            membershipStatus: selectedMembershipStatus,
            limit: pagination.limit,
            page: pagination.currentPage,
            sortBy,
            sortOrder,
          })
        );

        if (!active) return;

        if (response?.success) {
          const members = response.data?.members || [];

          setMemberList(members);

          const total = response.data?.total || 0;

          setPagination((prev) => ({
            ...prev,
            currentPage: response.data?.page || prev.currentPage,
            totalPages: Math.ceil(total / pagination.limit) || 1,
            totalCount: total,
            limit: response.data?.limit || prev.limit,
          }));
        } else {
          setMemberList([]);
          toast.error(response?.message || t('toast.fetchMembersFailed'));
        }
      } catch (error) {
        if (active) {
          console.error('Fetch members error:', error);
          setMemberList([]);
          toast.error(error?.message || t('toast.fetchMembersFailed'));
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadMembers();

    return () => {
      active = false;
    };
  }, [
    dispatch,
    recallApi,
    searchInput,
    selectedState,
    selectedDistrict,
    selectedPrakoshth,
    selectedMembershipStatus,
    sortBy,
    sortOrder,
    pagination.currentPage,
    pagination.limit,
  ]);

  useEffect(() => {
    setSelectedMembershipStatus(searchParams.get('mMembershipStatus') || '');
  }, [searchParams]);

  // --------------------------------------------------
  // URL Parameters
  // --------------------------------------------------

  const updateUrlParams = (updates) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(updates).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.set(key, String(value));
      } else {
        params.delete(key);
      }
    });

    setSearchParams(params);
  };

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
      mSearch: value,
      mPage: 1,
    });
  };

  // --------------------------------------------------
  // State Filter
  // --------------------------------------------------

  const handleStateChange = (stateId) => {
    setSelectedState(stateId);
    setSelectedDistrict('');

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      mState: stateId,
      mDistrict: '',
      mPage: 1,
    });
  };

  // --------------------------------------------------
  // District Filter
  // --------------------------------------------------

  const handleDistrictChange = (districtId) => {
    setSelectedDistrict(districtId);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      mDistrict: districtId,
      mPage: 1,
    });
  };

  // --------------------------------------------------
  // Prakoshth Filter
  // --------------------------------------------------

  const handlePrakoshthChange = (prakoshthId) => {
    setSelectedPrakoshth(prakoshthId);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      mPrakoshth: prakoshthId,
      mPage: 1,
    });
  };

  const handleMembershipStatusChange = (status) => {
    setSelectedMembershipStatus(status);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      mMembershipStatus: status,
      mPage: 1,
    });
  };

  // --------------------------------------------------
  // Clear Filters
  // --------------------------------------------------

  const handleClearFilters = () => {
    setSearchInput('');
    setSelectedState('');
    setSelectedDistrict('');
    setSelectedPrakoshth('');
    setSelectedMembershipStatus('');

    setSortBy('createdAt');
    setSortOrder('-1');

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      mSearch: '',
      mState: '',
      mDistrict: '',
      mPrakoshth: '',
      mMembershipStatus: '',
      mPage: 1,
      mSortBy: 'createdAt',
      mSortOrder: '-1',
    });
  };

  // --------------------------------------------------
  // Sorting
  // --------------------------------------------------

  const handleSorting = (column) => {
    const newSortOrder = sortBy === column && sortOrder === '1' ? '-1' : '1';

    setSortBy(column);
    setSortOrder(newSortOrder);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));

    updateUrlParams({
      mSortBy: column,
      mSortOrder: newSortOrder,
      mPage: 1,
    });
  };

  // --------------------------------------------------
  // Pagination
  // --------------------------------------------------

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({
        ...prev,
        currentPage: Number(page),
      }));

      updateUrlParams({
        mPage: page,
      });
    }
  };

  // --------------------------------------------------
  // Table Columns
  // --------------------------------------------------

  const columns = useMemo(
    () => [
      {
        Header: t('admin.memberList.columns.applicationNo'),
        accessor: 'applicationNo',
      },
      {
        Header: t('admin.memberList.columns.fullName'),
        accessor: 'fullName',
        Cell: ({ row }) => (
          <div>
            <p className="font-semibold text-gray-800">
              {row.original.fullName || 'N/A'}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {row.original.fatherOrHusbandName || ''}
            </p>
          </div>
        ),
      },
      {
        Header: t('admin.memberList.columns.state'),
        accessor: 'state',
        disableSortBy: true,
        Cell: ({ value }) => (
          <div>
            <p className="font-medium text-gray-800">
              {value?.nameEn || 'N/A'}
            </p>
            {value?.nameHi && (
              <p className="text-xs text-gray-500">{value.nameHi}</p>
            )}
          </div>
        ),
      },
      {
        Header: t('admin.memberList.columns.district'),
        accessor: 'district',
        disableSortBy: true,
        Cell: ({ value }) => (
          <div>
            <p className="font-medium text-gray-800">
              {value?.nameEn || 'N/A'}
            </p>
            {value?.nameHi && (
              <p className="text-xs text-gray-500">{value.nameHi}</p>
            )}
          </div>
        ),
      },
      {
        Header: 'Cell / प्रकोष्ठ',
        accessor: 'prakoshth',
        disableSortBy: true,
        Cell: ({ value }) => (
          <div>
            <p className="font-medium text-gray-800">
              {value?.nameEn || 'N/A'}
            </p>
            {value?.nameHi && (
              <p className="text-xs text-gray-500">{value.nameHi}</p>
            )}
          </div>
        ),
      },
      {
        Header: t('admin.memberList.columns.phone'),
        accessor: 'phoneNumber',
        Cell: ({ value }) => value || 'N/A',
      },
      {
        Header: t('admin.memberList.columns.membershipStatus'),
        accessor: 'membershipStatus',
        Cell: ({ value }) => {
          const status = value || 'PENDING';

          const statusClasses = {
            approved: 'bg-green-100 text-green-700',
            pending: 'bg-yellow-100 text-yellow-700',
            rejected: 'bg-red-100 text-red-700',
          };

          return (
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                statusClasses[status.toLowerCase()] ||
                'bg-gray-100 text-gray-700'
              }`}
            >
              {status}
            </span>
          );
        },
      },
      {
        Header: t('admin.memberList.columns.actions'),
        accessor: '_id',
        disableSortBy: true,
        Cell: ({ row }) => (
          <Link
            className="relative group font-medium text-blue-500"
            to={`/member/${row.original._id}`}
          >
            {CONSTANTS.LINK.VIEW_DETAILS}
            <Underline />
          </Link>
        ),
      },
    ],
    []
  );

  // --------------------------------------------------
  // React Table
  // --------------------------------------------------

  const tableInstance = useTable(
    {
      columns,
      data: memberList,
      manualSortBy: true,
      disableSortRemove: true,
    },
    useSortBy
  );

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    tableInstance;

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <div className="space-y-5 p-4">
      {/* Page Heading */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {t('admin.memberList.title')}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {t('admin.memberList.subtitle')}
          </p>
        </div>

        <div className="text-sm text-gray-500">
          {t('admin.memberList.totalMembers')}:{' '}
          <span className="font-bold text-gray-800">
            {pagination.totalCount}
          </span>
        </div>
      </div>

      {/* All Filters - Single Row */}
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-gray-800">
              {t('admin.memberList.filters')}
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {t('admin.memberList.filtersDesc')}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClearFilters}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
          >
            <RotateCcw size={15} />
            {t('admin.common.clearFilters')}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {/* Name / Global Search */}
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Name / Search
            </label>
            <input
              type="search"
              value={searchInput}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={t('admin.memberList.namePlaceholder')}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />
          </div>

          {/* State */}
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              State
            </label>
            <select
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="">All States</option>
              {states.map((state) => (
                <option key={state._id} value={state._id}>
                  {state.nameEn}
                  {state.nameHi ? ` (${state.nameHi})` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* District */}
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              District
            </label>
            <select
              value={selectedDistrict}
              onChange={(e) => handleDistrictChange(e.target.value)}
              disabled={!selectedState || districtLoading}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 disabled:cursor-not-allowed disabled:bg-gray-100"
            >
              <option value="">
                {districtLoading
                  ? t('admin.memberList.loadingDistricts')
                  : t('admin.memberList.allDistricts')}
              </option>
              {districts.map((district) => (
                <option key={district._id} value={district._id}>
                  {district.nameEn}
                  {district.nameHi ? ` (${district.nameHi})` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Prakoshth */}
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Prakoshth / Cell
            </label>
            <select
              value={selectedPrakoshth}
              onChange={(e) => handlePrakoshthChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="">All Prakoshths</option>
              {prakoshthOptions.map((prakoshth) => (
                <option key={prakoshth._id} value={prakoshth._id}>
                  {prakoshth.nameEn}
                  {prakoshth.nameHi ? ` (${prakoshth.nameHi})` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Membership Status */}
          <div className="min-w-0">
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              {t('admin.memberList.columns.membershipStatus')}
            </label>
            <select
              value={selectedMembershipStatus}
              onChange={(e) => handleMembershipStatusChange(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            >
              <option value="">All statuses</option>
              <option value="PENDING">PENDING</option>
              <option value="APPROVED">APPROVED</option>
              <option value="REJECTED">REJECTED</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm custom-scrollbar">
        <table {...getTableProps()} className="min-w-full table-auto">
          <thead className="bg-gray-100">
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => {
                  const headerProps = column.getHeaderProps();

                  return (
                    <th
                      {...headerProps}
                      onClick={() => {
                        if (!column.disableSortBy) {
                          handleSorting(column.id);
                        }
                      }}
                      className="whitespace-nowrap px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-700"
                    >
                      <span
                        className={`inline-flex items-center gap-1 ${
                          column.disableSortBy ? '' : 'cursor-pointer'
                        }`}
                      >
                        {column.render('Header')}
                        {sortBy === column.id && !column.disableSortBy && (
                          <span>{sortOrder === '1' ? ' 🔼' : ' 🔽'}</span>
                        )}
                      </span>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>

          <tbody {...getTableBodyProps()} className="divide-y divide-gray-200">
            {rows.length === 0 ? (
              !loading ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="py-10 text-center text-sm font-medium text-gray-500"
                  >
                    {CONSTANTS.NO_DATA_MESSAGE}
                  </td>
                </tr>
              ) : null
            ) : (
              rows.map((row) => {
                prepareRow(row);

                return (
                  <tr
                    {...row.getRowProps()}
                    className="bg-white transition hover:bg-orange-50/40"
                  >
                    {row.cells.map((cell) => (
                      <td
                        {...cell.getCellProps()}
                        className="whitespace-nowrap px-5 py-4 text-sm text-gray-600"
                      >
                        {cell.render('Cell')}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination pagination={pagination} onPageChange={handlePageChange} />
    </div>
  );
};

export default MemberListPage;
