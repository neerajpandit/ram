import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import BackButton from '../../components/BackButton';
import toast from 'react-hot-toast';
import moment from 'moment';
import { fetchTenantDeatils } from '../../redux/apis/tenant';
import { FaEnvelope, FaPhone, FaBuilding, FaFileAlt } from 'react-icons/fa';
import { AiOutlineLoading } from 'react-icons/ai';

const TenantDetailsPage = () => {
  const { userRole } = useSelector((state) => state.userDetailsSlice.details);
  const [tenant, setTenant] = useState({});
  const [searchParams] = useSearchParams();
  const tenantId = searchParams.get('tenantId');
  const dispatch = useDispatch();

  useEffect(() => {
    if (!tenantId) {
      toast.error('Tenant ID not found in URL');
      return;
    }

    dispatch(fetchTenantDeatils({ tenantId })).then((res) => {
      if (res.success) {
        setTenant(res.data);
      } else {
        toast.error(res.message || 'Failed to fetch tenant details');
      }
    });
  }, [tenantId]);

  const Field = ({ label, value, icon }) => (
    <div className="flex flex-col">
      <div className="flex items-center text-xs text-gray-700 uppercase font-semibold leading-tight mb-1">
        {icon && <span className="mr-2">{icon}</span>}
        {label}
      </div>
      <div className="text-md text-gray-500 break-words whitespace-pre-wrap">
        {value || 'N/A'}
      </div>
    </div>
  );

  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-start mb-4 gap-3">
        <BackButton />
        <h1 className="text-2xl font-bold text-gray-800">
          <span className="text-primary">Tenant</span> Details
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 p-5 rounded-lg shadow-md bg-white">
        <Field label="SPOC Name" value={tenant.spocName} />
        <Field label="Email" value={tenant.email} icon={<FaEnvelope />} />
        <Field
          label="Phone Number"
          value={tenant.phoneNumber}
          icon={<FaPhone />}
        />
        <Field
          label="Company Name"
          value={tenant.companyName}
          icon={<FaBuilding />}
        />
        <Field label="Aadhar Number" value={tenant.adharNumber} />
        <Field label="PAN Number" value={tenant.panNumber} />
        <Field label="Company PAN" value={tenant.companyPanNumber} />
        <Field label="GST Number" value={tenant.gstNumber} />
        <Field label="Tenant Type" value={tenant.tenantTypeId?.name} />
        <Field
          label="Have Court Case"
          value={tenant.isCourtCase ? 'Yes' : 'No'}
        />
        <Field label="Is Defaulter" value={tenant.isDefaulter ? 'Yes' : 'No'} />
        <Field
          label="Created At"
          value={moment(tenant.createdAt).format('DD MMM YYYY')}
        />
      </div>

      {/* Address Details */}
      {tenant.addressId && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2 text-primary">
            Address Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 p-5 rounded-lg shadow-md bg-gray-50">
            <Field label="Street" value={tenant.addressId.street} />
            <Field label="City" value={tenant.addressId.city} />
            <Field label="State" value={tenant.addressId.state} />
            <Field label="Country" value={tenant.addressId.country} />
            <Field label="Postal Code" value={tenant.addressId.postalCode} />
          </div>
        </div>
      )}

      {/* Bank Details */}
      {tenant.bankDetailsId && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2 text-primary">
            Bank Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 p-5 rounded-lg shadow-md bg-gray-50">
            <Field label="Bank Name" value={tenant.bankDetailsId.bankName} />
            <Field
              label="Account Number"
              value={tenant.bankDetailsId.accountNumber}
            />
            <Field label="IFSC Code" value={tenant.bankDetailsId.ifscCode} />
            <Field
              label="Account Holder"
              value={tenant.bankDetailsId.accountHolderName}
            />
          </div>
        </div>
      )}

      {/* Documents */}
      {tenant.documentIds?.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2 text-primary">
            Uploaded Documents
          </h2>
          <ul className="list-disc pl-6 text-blue-700">
            {tenant.documentIds.map((doc) => (
              <li key={doc._id} className="mb-1">
                <a
                  href={doc.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  <FaFileAlt className="inline mr-2" />
                  {doc.documentName}
                </a>{' '}
                <span className="text-gray-500 text-sm">
                  (Uploaded: {moment(doc.uploadedAt).format('DD MMM YYYY')})
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TenantDetailsPage;
