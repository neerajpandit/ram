import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useTable } from 'react-table';

import { useConstants } from '../../i18n/useConstants';
import Pagination from '../../components/Pagination';
// import Search from '../../components/Search';
import Underline from '../../components/Underline';
import { fetchPrakoshthList } from '../../redux/apis/prakoshth';
import AddPrakoshthModal from './components/AddPrakoshthModal';
import { useTranslation } from '../../i18n/useTranslation';

const Search = ({ searchInput = '', onSearch, placeHolder }) => {
  const [value, setValue] = useState(searchInput);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 500); // debounce

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="mb-4">
      <input
        type="text"
        value={value}
        placeholder={placeHolder}
        onChange={(e) => setValue(e.target.value)}
        className="border px-3 py-2 rounded w-64"
      />
    </div>
  );
};

const PrakoshthListPage = () => {
  const { t } = useTranslation();
  const CONSTANTS = useConstants();
  const dispatch = useDispatch();

  const { userRole } = useSelector((state) => state.userDetailsSlice.details);

  const [prakoshthList, setPrakoshthList] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [recallApi, setRecallApi] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
    limit: 10,
  });

  const [isPrakoshthModalOpen, setIsPrakoshthModalOpen] = useState(false);

  const fetchPrakoshthListAPI = (page = 1) => {
    dispatch(
      fetchPrakoshthList({
        page,
        limit: pagination.limit,
        search: searchInput,
      })
    ).then((res) => {
      if (res.success) {
        const { prakoshths = [], total = 0, limit = 10 } = res.data || {};

        setPrakoshthList(prakoshths);

        setPagination((prev) => ({
          ...prev,
          currentPage: page,
          totalPages: Math.ceil(total / limit),
          totalCount: total,
          limit,
        }));
      } else {
        toast.error(res.message || 'Failed to fetch data');
      }
    });
  };

  useEffect(() => {
    fetchPrakoshthListAPI(pagination.currentPage);
  }, [pagination.currentPage, searchInput, recallApi]);

  const handleSearch = (value) => {
    setSearchInput(value);

    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));
  };

  const handlePageChange = (page) => {
    setPagination((prev) => ({
      ...prev,
      currentPage: page,
    }));
  };

  const columns = useMemo(
    () => [
      {
        Header: t('admin.common.srNo'),
        accessor: 'srNo',
        Cell: ({ row }) => (
          <span>
            {(pagination.currentPage - 1) * pagination.limit + row.index + 1}
          </span>
        ),
      },
      {
        Header: 'Prakoshth Name',
        accessor: 'nameEn',
        Cell: ({ row }) =>
          row ? (
            <div>
              <div className="font-medium text-gray-800">
                {row.original.nameEn}
              </div>
              <div className="text-xs text-gray-500">{row.original.nameHi}</div>
            </div>
          ) : (
            '-'
          ),
      },
      {
        Header: 'Description',
        accessor: 'description',
        Cell: ({ value }) => value || '-',
      },

      {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ value }) =>
          value ? t('admin.common.active') : t('admin.common.deactive'),
      },

      {
        Header: '',
        accessor: '_id',
        Cell: ({ row }) => (
          <Link className="text-blue-500" to={`/prakoshth/${row.original._id}`}>
            {CONSTANTS.LINK.VIEW_DETAILS}
            <Underline />
          </Link>
        ),
      },
    ],
    []
  );

  const tableInstance = useTable({
    columns,
    data: prakoshthList,
  });

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    tableInstance;

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-bold">
          <span className="text-primary">Prakoshth</span> Master
        </h1>

        {userRole === 0 && (
          <button
            onClick={() => setIsPrakoshthModalOpen(true)}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add Prakoshth
          </button>
        )}
      </div>

      <Search
        searchInput={searchInput}
        placeHolder="Search Prakoshth..."
        onSearch={handleSearch}
      />

      <div className="overflow-x-auto shadow rounded">
        <table {...getTableProps()} className="min-w-full">
          <thead className="bg-gray-100">
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps()}
                    className="px-4 py-2 text-left"
                  >
                    {column.render('Header')}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody {...getTableBodyProps()} className="divide-y divide-gray-200">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-5">
                  {CONSTANTS.NO_DATA_MESSAGE}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                prepareRow(row);

                return (
                  <tr {...row.getRowProps()}>
                    {row.cells.map((cell) => (
                      <td
                        {...cell.getCellProps()}
                        className="px-4 py-3 text-sm"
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

      {isPrakoshthModalOpen && (
        <AddPrakoshthModal
          closeModal={() => setIsPrakoshthModalOpen(false)}
          recallApi={recallApi}
          setRecallApi={setRecallApi}
        />
      )}
    </div>
  );
};

export default PrakoshthListPage;
