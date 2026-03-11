// import { useEffect, useState } from 'react';
// import CONSTANTS from '../../constants.json';
// import toast from 'react-hot-toast';
// import { useDispatch, useSelector } from 'react-redux';
// import Pagination from '../../components/Pagination';
// import Search from '../../components/Search';
// import Underline from '../../components/Underline';
// import { Link, useSearchParams } from 'react-router-dom';
// import TableHeading from '../../components/TableHeading';
// import { fetchObjects } from '../../redux/apis/object';
// import { fetchTenantList } from '../../redux/apis/tenant';

// const TenantListPage = () => {
//   const [searchParams, setSearchParams] = useSearchParams();

//   const pType = searchParams.get('pType');
//   const pPage = searchParams.get('pPage');
//   const pSearch = searchParams.get('pSearch');
//   const pSortBy = searchParams.get('pSortBy');
//   const pSortOrder = searchParams.get('pSortOrder');

//   const { userRole } = useSelector((state) => state.userDetailsSlice.details);

//   const [tenantList, setTenantList] = useState([]);
//   const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
//   const [tenantTypeList, setTenantTypeList] = useState([]);
//   const [tenantType, setTenantType] = useState(pType || '');
//   const [searchInput, setSearchInput] = useState(pSearch || '');
//   const [selectedPropertyId, setSelectedPropertyId] = useState('');
//   const [sortBy, setSortBy] = useState(pSortBy || 'createdAt');
//   const [sortOrder, setSortOrder] = useState(pSortOrder || '-1');
//   const [recallApi, setRecallApi] = useState(false);
//   const [pagination, setPagination] = useState({
//     currentPage: Number(pPage) || 1,
//     totalPages: 1,
//     totalCount: 0,
//     limit: 5,
//   });

//   const dispatch = useDispatch();
//   console.log(tenantTypeList);

//   const handleGuaranteeModal = (guaranteeId) => {
//     setSelectedPropertyId(guaranteeId);
//     setIsPropertyModalOpen(true);
//   };

//   // Handle sorting
//   const handleSorting = (sortBy) => {
//     setSortBy(sortBy);
//     setSortOrder(sortOrder === '1' ? '-1' : '1');
//     searchParams.set('pSortBy', sortBy);
//     searchParams.set('pSortOrder', sortOrder === '1' ? '-1' : '1');
//     setSearchParams(searchParams);
//   };

//   const handelSearch = (searchInput) => {
//     setSearchInput(searchInput);
//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//     }));
//     searchParams.set('pType', '');
//     searchParams.set('pSearch', searchInput);
//     searchParams.set('pPage', '1');
//     setSearchParams(searchParams);
//   };

//   const handleTypeChange = (type) => {
//     setTenantType(type);
//     setSearchInput('');
//     setPagination((prev) => ({
//       ...prev,
//       currentPage: 1,
//     }));
//     searchParams.delete('pSearch');
//     searchParams.set('pPage', 1);
//     searchParams.set('pType', type);
//     setSearchParams(searchParams);
//   };

//   const handleClearFilters = () => {
//     setTenantType('');
//     setSortBy(
//       userRole === '0' || userRole === '3' ? 'expiringIn' : 'createdAt'
//     );
//     setSortOrder(userRole === '0' || userRole === '3' ? '1' : '-1');
//     setSearchInput('');
//     if (pagination.currentPage !== 1) {
//       handlePageChange(1);
//     }
//     searchParams.set('pPage', 1);
//     searchParams.set(
//       'pSortBy',
//       userRole === '0' || userRole === '3' ? 'expiringIn' : 'createdAt'
//     );
//     searchParams.set(
//       'pSortOrder',
//       userRole === '0' || userRole === '3' ? '1' : '-1'
//     );
//     searchParams.delete('pSearch');
//     searchParams.delete('bgType');
//     setSearchParams(searchParams);
//   };

//   const fetchTenantListAPI = (page = 1) => {
//     dispatch(
//       fetchTenantList({
//         tenantType,
//         search: searchInput,
//         limit: pagination.limit,
//         page: page,
//         sortBy,
//         sortOrder,
//       })
//     ).then((res) => {
//       if (res.success) {
//         setTenantList(res.data.tenantList);
//         setPagination(res.data.pagination);
//       } else {
//         toast.error(res.message);
//       }
//     });
//   };

//   useEffect(() => {
//     fetchTenantListAPI(pagination.currentPage);
//   }, [
//     recallApi,
//     tenantType,
//     searchInput,
//     sortBy,
//     sortOrder,
//     pagination.currentPage,
//   ]);

//   useEffect(() => {
//     setTenantType(pType || '');
//     setSearchInput(pSearch || '');
//     setSortBy(pSortBy || 'createdAt');
//     setSortOrder(pSortOrder || '-1');
//     setPagination((prev) => ({
//       ...prev,
//       currentPage: Number(pPage) || 1,
//     }));
//   }, [searchParams]);

//   const handlePageChange = (page) => {
//     if (page >= 1 && page <= pagination.totalPages) {
//       setPagination((prev) => ({
//         ...prev,
//         currentPage: Number(page) || 1,
//       }));
//       searchParams.set('pPage', page);
//       setSearchParams(searchParams);
//     }
//   };

//   const Heading = ({ label }) => {
//     return (
//       <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
//         {label}
//       </th>
//     );
//   };

//   const Column = ({ label }) => {
//     return (
//       <td className="px-6 py-4 text-sm text-gray-600">
//         <div className="min-w-32 max-w-48 max-h-20 overflow-auto break-words whitespace-normal p-2 custom-scrollbar">
//           {label}
//         </div>
//       </td>
//     );
//   };

//   const fetchTenantTypes = () => {
//     dispatch(
//       fetchObjects({
//         type: 'tenancy-types',
//         limit: 100,
//         page: 1,
//         sortBy: 'createdAt',
//         sortOrder: '-1',
//       })
//     ).then((res) => {
//       if (res.success) {
//         const filteredData = res.data
//           .filter((item) => item.status === '0')
//           .map((item) => ({
//             value: item._id,
//             label: item.name,
//           }));
//         console.log(filteredData);

//         setTenantTypeList(filteredData);
//       }
//     });
//   };

//   useEffect(() => {
//     fetchTenantTypes();
//   }, [recallApi]);

//   return (
//     <div className="p-4">
//       <div className="flex items-center justify-start mb-5 gap-3">
//         <h1 className="text-2xl font-bold text-gray-800">
//           <span className="text-primary">Tenant</span> Master
//         </h1>
//       </div>

//       <div className="flex flex-wrap items-center justify-between gap-5 mb-5">
//         <div className="flex flex-wrap items-center gap-5">
//         </div>
//       </div>

//       <div className="flex flex-col mb-5">
//         <h2 className="text-md font-semibold text-gray-500 mb-3 uppercase">
//           Tenant List
//         </h2>
//         <div className="overflow-x-auto rounded-lg shadow-md custom-scrollbar">
//           <table className="min-w-full table-auto">
//             <thead>
//               <tr className="bg-gray-100">
//                 {/* <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
//                   Category Name
//                 </th> */}
//                 <Heading label="SPOC Name" />
//                 <TableHeading
//                   label="Tenant Type"
//                   isSorted={sortBy === 'tenantType'}
//                   sortOrder={sortOrder}
//                   onSort={() => handleSorting('tenantType')}
//                 />
//                 <TableHeading
//                   label="Phone Number"
//                   isSorted={sortBy === 'phoneNumber'}
//                   sortOrder={sortOrder}
//                   onSort={() => handleSorting('phoneNumber')}
//                 />
//                 <TableHeading
//                   label="Email"
//                   isSorted={sortBy === 'email'}
//                   sortOrder={sortOrder}
//                   onSort={() => handleSorting('email')}
//                 />
//                 <TableHeading
//                   label="City"
//                   isSorted={sortBy === 'city'}
//                   sortOrder={sortOrder}
//                   onSort={() => handleSorting('city')}
//                 />
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {tenantList.length === 0 ? (
//                 <tr>
//                   <td
//                     colSpan="10"
//                     className="text-center py-5 text-xs font-semibold text-gray-500"
//                   >
//                     {CONSTANTS.NO_DATA_MESSAGE}
//                   </td>
//                 </tr>
//               ) : (
//                 tenantList.map((tenant, index) => (
//                   <tr
//                     key={tenant._id}
//                     className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
//                   >
//                     <td className="px-6 py-4 text-sm font-medium text-gray-600 capitalize">
//                       <div className="min-w-28 max-w-40 overflow-auto whitespace-nowrap p-2 custom-scrollbar">
//                         {tenant.spocName || '-'}
//                       </div>
//                     </td>
//                     <Column label={tenant.tenantTypeId?.name || '-'} />
//                     <Column label={tenant.phoneNumber || '-'} />
//                     <Column label={tenant.email || '-'} />
//                     <Column label={tenant.addressId?.city || '-'} />
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-500">
//                       <Link
//                         className="relative group"
//                         to={`/tenant/tenant-details?tenantId=${tenant._id}`}
//                       >
//                         {CONSTANTS.LINK.VIEW_DETAILS}
//                         <Underline />
//                       </Link>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//         {/* Pagination Component */}
//         <Pagination pagination={pagination} onPageChange={handlePageChange} />
//       </div>
//     </div>
//   );
// };

// export default TenantListPage;

import { useEffect, useState } from 'react';
import CONSTANTS from '../../constants.json';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '../../components/Pagination';
import Search from '../../components/Search';
import Underline from '../../components/Underline';
import { Link, useSearchParams } from 'react-router-dom';
import TableHeading from '../../components/TableHeading';
import { fetchObjects } from '../../redux/apis/object';
import { fetchTenantList } from '../../redux/apis/tenant';

const TenantListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const pType = searchParams.get('pType');
  const pPage = searchParams.get('pPage');
  const pSearch = searchParams.get('pSearch');
  const pSortBy = searchParams.get('pSortBy');
  const pSortOrder = searchParams.get('pSortOrder');

  const { userRole } = useSelector((state) => state.userDetailsSlice.details);

  const [tenantList, setTenantList] = useState([]);
  const [isPropertyModalOpen, setIsPropertyModalOpen] = useState(false);
  const [tenantTypeList, setTenantTypeList] = useState([]);
  const [tenantType, setTenantType] = useState(pType || '');
  const [searchInput, setSearchInput] = useState(pSearch || '');
  const [selectedPropertyId, setSelectedPropertyId] = useState('');
  const [sortBy, setSortBy] = useState(pSortBy || 'createdAt');
  const [sortOrder, setSortOrder] = useState(pSortOrder || '-1');
  const [recallApi, setRecallApi] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: Number(pPage) || 1,
    totalPages: 1,
    totalCount: 0,
    limit: 5,
  });

  const dispatch = useDispatch();

  const handleGuaranteeModal = (guaranteeId) => {
    setSelectedPropertyId(guaranteeId);
    setIsPropertyModalOpen(true);
  };

  const handleSorting = (sortBy) => {
    setSortBy(sortBy);
    setSortOrder(sortOrder === '1' ? '-1' : '1');
    searchParams.set('pSortBy', sortBy);
    searchParams.set('pSortOrder', sortOrder === '1' ? '-1' : '1');
    setSearchParams(searchParams);
  };

  const handelSearch = (searchInput) => {
    setSearchInput(searchInput);
    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));
    searchParams.set('pType', '');
    searchParams.set('pSearch', searchInput);
    searchParams.set('pPage', '1');
    setSearchParams(searchParams);
  };

  const handleTypeChange = (type) => {
    setTenantType(type);
    setSearchInput('');
    setPagination((prev) => ({
      ...prev,
      currentPage: 1,
    }));
    searchParams.delete('pSearch');
    searchParams.set('pPage', 1);
    searchParams.set('pType', type);
    setSearchParams(searchParams);
  };

  const handleClearFilters = () => {
    setTenantType('');
    setSortBy(
      userRole === '0' || userRole === '3' ? 'expiringIn' : 'createdAt'
    );
    setSortOrder(userRole === '0' || userRole === '3' ? '1' : '-1');
    setSearchInput('');
    if (pagination.currentPage !== 1) {
      handlePageChange(1);
    }
    searchParams.set('pPage', 1);
    searchParams.set(
      'pSortBy',
      userRole === '0' || userRole === '3' ? 'expiringIn' : 'createdAt'
    );
    searchParams.set(
      'pSortOrder',
      userRole === '0' || userRole === '3' ? '1' : '-1'
    );
    searchParams.delete('pSearch');
    searchParams.delete('bgType');
    setSearchParams(searchParams);
  };

  const fetchTenantListAPI = (page = 1) => {
    dispatch(
      fetchTenantList({
        tenantType,
        search: searchInput,
        limit: pagination.limit,
        page: page,
        sortBy,
        sortOrder,
      })
    ).then((res) => {
      if (res.success) {
        setTenantList(res.data.tenantList);
        setPagination(res.data.pagination);
      } else {
        toast.error(res.message);
      }
    });
  };

  useEffect(() => {
    fetchTenantListAPI(pagination.currentPage);
  }, [
    recallApi,
    tenantType,
    searchInput,
    sortBy,
    sortOrder,
    pagination.currentPage,
  ]);

  useEffect(() => {
    setTenantType(pType || '');
    setSearchInput(pSearch || '');
    setSortBy(pSortBy || 'createdAt');
    setSortOrder(pSortOrder || '-1');
    setPagination((prev) => ({
      ...prev,
      currentPage: Number(pPage) || 1,
    }));
  }, [searchParams]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages) {
      setPagination((prev) => ({
        ...prev,
        currentPage: Number(page) || 1,
      }));
      searchParams.set('pPage', page);
      setSearchParams(searchParams);
    }
  };

  const Heading = ({ label }) => {
    return (
      <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
        {label}
      </th>
    );
  };

  const Column = ({ label }) => {
    return (
      <td className="px-6 text-sm text-gray-600">
        <div className="min-w-32 max-w-48 max-h-20 overflow-auto break-words whitespace-normal p-2 custom-scrollbar">
          {label}
        </div>
      </td>
    );
  };

  const fetchTenantTypes = () => {
    dispatch(
      fetchObjects({
        type: 'tenancy-types',
        limit: 100,
        page: 1,
        sortBy: 'createdAt',
        sortOrder: '-1',
      })
    ).then((res) => {
      if (res.success) {
        const filteredData = res.data
          .filter((item) => item.status === '0')
          .map((item) => ({
            value: item._id,
            label: item.name,
          }));

        setTenantTypeList(filteredData);
      }
    });
  };

  useEffect(() => {
    fetchTenantTypes();
  }, [recallApi]);

  return (
    <div className="p-4">
      <div className="flex items-center justify-start mb-5 gap-3">
        <h1 className="text-2xl font-bold text-gray-800">
          <span className="text-primary">Tenant</span> Master
        </h1>
      </div>

      <div className="flex flex-col mb-5">
        <h2 className="text-md font-semibold text-gray-500 mb-3 uppercase">
          Tenant List
        </h2>
        <div className="overflow-x-auto rounded-lg shadow-md custom-scrollbar">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-100">
                <Heading label="SPOC Name" />
                <TableHeading
                  label="Tenant Type"
                  isSorted={sortBy === 'tenantType'}
                  sortOrder={sortOrder}
                  onSort={() => handleSorting('tenantType')}
                />
                <TableHeading
                  label="Phone Number"
                  isSorted={sortBy === 'phoneNumber'}
                  sortOrder={sortOrder}
                  onSort={() => handleSorting('phoneNumber')}
                />
                <TableHeading
                  label="Email"
                  isSorted={sortBy === 'email'}
                  sortOrder={sortOrder}
                  onSort={() => handleSorting('email')}
                />
                <TableHeading
                  label="City"
                  isSorted={sortBy === 'city'}
                  sortOrder={sortOrder}
                  onSort={() => handleSorting('city')}
                />
                <Heading label="Company Name" />
                <Heading label="Address" />
                <Heading label="Have Court Case" />
                <Heading label="Is Defaulter" />
                <th></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tenantList.length === 0 ? (
                <tr>
                  <td
                    colSpan="10"
                    className="text-center py-5 text-xs font-semibold text-gray-500"
                  >
                    {CONSTANTS.NO_DATA_MESSAGE}
                  </td>
                </tr>
              ) : (
                tenantList.map((tenant, index) => (
                  <tr
                    key={tenant._id}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-600 capitalize">
                      <div className="min-w-28 max-w-40 overflow-auto whitespace-nowrap p-2 custom-scrollbar">
                        {tenant.spocName || '-'}
                      </div>
                    </td>
                    <Column label={tenant.tenantTypeId?.name || '-'} />
                    <Column label={tenant.phoneNumber || '-'} />
                    <Column label={tenant.email || '-'} />
                    <Column label={tenant.addressId?.city || '-'} />
                    <Column label={tenant.companyName || '-'} />
                    <Column label={tenant.addressId?.street || '-'} />

                    <Column label={tenant.isCourtCase ? 'Yes' : 'No' || '-'} />
                    <Column label={tenant.isDefaulter ? 'Yes' : 'No' || '-'} />
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-500">
                      <Link
                        className="relative group"
                        to={`/tenant/tenant-details?tenantId=${tenant._id}`}
                      >
                        {CONSTANTS.LINK.VIEW_DETAILS}
                        <Underline />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <Pagination pagination={pagination} onPageChange={handlePageChange} />
      </div>
    </div>
  );
};

export default TenantListPage;
