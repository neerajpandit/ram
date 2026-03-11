import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTable, useSortBy } from 'react-table';

import CONSTANTS from '../../constants.json';
import Pagination from '../../components/Pagination';
import Search from '../../components/Search';
import Underline from '../../components/Underline';
import { fetchMemberList } from '../../redux/apis/member'; // updated API
// import AddMemberModal from './components/AddMemberModal';
import {
  Download,
} from 'lucide-react';


const MemberListPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const { userRole } = useSelector((state) => state.userDetailsSlice.details);

  const [memberList, setMemberList] = useState([]);
  const [searchInput, setSearchInput] = useState(
    searchParams.get('mSearch') || ''
  );
  const [sortBy, setSortBy] = useState(
    searchParams.get('mSortBy') || 'createdAt'
  );
  const [sortOrder, setSortOrder] = useState(
    searchParams.get('mSortOrder') || '-1'
  );
  const [recallApi, setRecallApi] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: Number(searchParams.get('mPage')) || 1,
    totalPages: 1,
    totalCount: 0,
    limit: 10,
  });

  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);

  // Fetch Member list
  const fetchMemberListAPI = (page = 1) => {
    dispatch(
      fetchMemberList({
        search: searchInput,
        limit: pagination.limit,
        page,
        sortBy,
        sortOrder,
      })
    ).then((res) => {
      if (res.success) {
        const members = res.data.members || [];
        setMemberList(members);

        const totalPages = Math.ceil(res.data.total / pagination.limit) || 1;
        setPagination({
          currentPage: res.data.page || page,
          totalPages,
          totalCount: res.data.total || members.length,
          limit: pagination.limit,
        });
      } else {
        toast.error(res.message || 'Failed to fetch members');
      }
    });
  };

  // Handle sorting
  const handleSorting = (column) => {
    const newSortOrder = sortOrder === '1' ? '-1' : '1';
    setSortBy(column);
    setSortOrder(newSortOrder);
    searchParams.set('mSortBy', column);
    searchParams.set('mSortOrder', newSortOrder);
    setSearchParams(searchParams);
  };

  // Handle search
  const handleSearch = (searchValue) => {
    setSearchInput(searchValue);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
    searchParams.set('mSearch', searchValue);
    searchParams.set('mPage', '1');
    setSearchParams(searchParams);
  };

  // Clear filters
  const handleClearFilters = () => {
    setSortBy('createdAt');
    setSortOrder('-1');
    setSearchInput('');
    searchParams.delete('mSearch');
    searchParams.set('mPage', 1);
    searchParams.set('mSortBy', 'createdAt');
    searchParams.set('mSortOrder', '-1');
    setSearchParams(searchParams);
  };

  // Page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({ ...prev, currentPage: Number(page) }));
      searchParams.set('mPage', page);
      setSearchParams(searchParams);
    }
  };

  // Table columns
    const columns = useMemo(
    () => [
        {
        Header: 'Form Number',
        accessor: 'formNumber',
        },
        {
        Header: 'Name',
        accessor: 'name',
        },
        {
        Header: 'Cell / प्रकोष्ठ',
        accessor: 'prakoshth',
        Cell: ({ value }) =>
            value ? (
            <div>
                <div className="font-medium text-gray-800">{value.nameEn}</div>
                <div className="text-xs text-gray-500">{value.nameHi}</div>
            </div>
            ) : (
            "-"
            ),
        },
        {
        Header: 'Phone',
        accessor: 'phoneNumber',
        },
        {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }) => (value ? value : 'pending'),
        },
        {
        Header: 'Actions',
        accessor: '_id',
        Cell: ({ row }) => (
            <Link
            className="relative group text-blue-500"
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

  // React Table setup
  const tableInstance = useTable(
    {
      columns,
      data: memberList,
      manualSortBy: true,
    },
    useSortBy
  );

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    tableInstance;

  // Effects
  useEffect(() => {
    fetchMemberListAPI(pagination.currentPage);
  }, [recallApi, searchInput, sortBy, sortOrder, pagination.currentPage]);

  return (
    <div className="p-4">
      <div className="flex items-center justify-start mb-5 gap-3">
        <h1 className="text-2xl font-bold text-gray-800">
          <span className="text-primary">Member</span> Master
        </h1>
      </div>

      <Search
        searchInput={searchInput}
        placeHolder="Search Members ..."
        onSearch={handleSearch}
      />

      <div className="flex flex-wrap items-center justify-between gap-5 mb-5">
        {userRole === 0 && (
          <button
            onClick={() => setIsMemberModalOpen(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md px-5 py-2 text-sm"
          >
            + Add Member
          </button>
        )}
        {userRole === 0 && (
          <button
            onClick={() => setIsMemberModalOpen(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md px-5 py-2 text-sm flex items-center gap-2"
          >
            <Download size={18} />
            {'Export Excel'}
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg shadow-md custom-scrollbar">
        <table {...getTableProps()} className="min-w-full table-auto">
          <thead className="bg-gray-100">
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
                  >
                    {column.render('Header')}
                    {column.isSorted
                      ? column.isSortedDesc
                        ? ' 🔽'
                        : ' 🔼'
                      : ''}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()} className="divide-y divide-gray-200">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center py-5 text-xs font-semibold text-gray-500"
                >
                  {CONSTANTS.NO_DATA_MESSAGE}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                prepareRow(row);
                return (
                  <tr {...row.getRowProps()} className="bg-white">
                    {row.cells.map((cell) => (
                      <td
                        {...cell.getCellProps()}
                        className="px-6 py-4 text-sm text-gray-600"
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

      <Pagination pagination={pagination} onPageChange={handlePageChange} />

      {/* {isMemberModalOpen && (
        <AddMemberModal
          closeModal={() => setIsMemberModalOpen(false)}
          setRecallApi={setRecallApi}
          recallApi={recallApi}
        />
      )} */}
    </div>
  );
};

export default MemberListPage;
