import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';

import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  FileText,
  ShieldCheck,
  ChevronRight,
  Calendar,
  CheckCircle,
  XCircle,
  LoaderCircle,
  Clock,
  RefreshCw,
} from 'lucide-react';

import { fetchMemberDetails } from '../../../redux/apis/member';
import apiClient from '../../../utils/axois';

// Format date
const formatDate = (date) => {
  if (!date) return 'N/A';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return 'N/A';

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

// Get initials
const getInitials = (name) => {
  if (!name) return 'U';

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
};

// Status badge
const StatusBadge = ({ status }) => {
  const styles = {
    pending: 'bg-amber-100 text-amber-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
  };

  const icons = {
    pending: Clock,
    approved: CheckCircle,
    rejected: XCircle,
  };

  const normalizedStatus = status?.toLowerCase() || 'pending';
  const Icon = icons[normalizedStatus] || Clock;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase ${
        styles[normalizedStatus] || styles.pending
      }`}
    >
      <Icon size={15} />
      {normalizedStatus}
    </span>
  );
};

// Reusable information block
const InfoBlock = ({ label, value, subValue }) => (
  <div className="group min-w-0">
    <p className="mb-1 text-xs font-bold uppercase tracking-widest text-gray-400 transition-colors group-hover:text-orange-500">
      {label}
    </p>

    <p className="break-words text-base font-semibold text-gray-900">
      {value || 'N/A'}
    </p>

    {subValue && <p className="mt-0.5 text-sm text-gray-500">{subValue}</p>}
  </div>
);

const MemberDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);

  // Fetch member details
  const loadMemberDetails = async () => {
    try {
      setLoading(true);

      const res = await dispatch(fetchMemberDetails(id));

      if (!res?.success) {
        throw new Error(res?.message || 'Failed to load member details');
      }

      setMember(res.data);
    } catch (error) {
      console.error('Member details error:', error);

      toast.error(error.message || 'Unable to load member details');

      setMember(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      loadMemberDetails();
    }
  }, [id, dispatch]);

  // Load protected member avatar
  useEffect(() => {
    let objectUrl = null;
    let cancelled = false;

    const loadAvatar = async () => {
      setAvatarUrl(null);

      if (!member?.avatar) return;

      try {
        const baseUrl = import.meta.env.VITE_BASE_URL?.replace(/\/+$/, '');

        if (!baseUrl) {
          throw new Error('VITE_BASE_URL is not configured');
        }

        const avatarFilename = encodeURIComponent(member.avatar);

        // Protected file route outside /api/v1
        const imageUrl = `${baseUrl}/files/${avatarFilename}`;

        const response = await apiClient.get(imageUrl, {
          responseType: 'blob',
        });

        if (cancelled) return;

        objectUrl = URL.createObjectURL(response.data);
        setAvatarUrl(objectUrl);
      } catch (error) {
        if (!cancelled) {
          console.error('Member avatar loading failed:', error);
          setAvatarUrl(null);
        }
      }
    };

    loadAvatar();

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [member?.avatar]);

  // Update application status
  const handleStatusUpdate = async (status) => {
    if (!member?._id || updating) return;

    if (!['approved', 'rejected'].includes(status)) return;

    if (
      status === 'rejected' &&
      !window.confirm(
        `Are you sure you want to reject ${member.name}'s application?`
      )
    ) {
      return;
    }

    try {
      setUpdating(true);

      // Backend: updateMember
      // PATCH /member/:id
      const response = await apiClient.patch(`member/${id}`, {
        status,
      });

      const result = response.data;

      if (!result?.success) {
        throw new Error(
          result?.message || 'Unable to update application status'
        );
      }

      // Backend ApiResponse returns updated member in data
      setMember(result.data);

      toast.success(
        status === 'approved'
          ? 'Application approved successfully'
          : 'Application rejected successfully'
      );
    } catch (error) {
      console.error('Member status update error:', error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Unable to update application'
      );
    } finally {
      setUpdating(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <LoaderCircle size={38} className="animate-spin text-orange-500" />
        <p className="text-sm font-medium text-gray-500">
          Fetching member records...
        </p>
      </div>
    );
  }

  // Error / not found state
  if (!member) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-8">
        <User size={45} className="text-gray-300" />

        <p className="text-gray-600">Member information not available.</p>

        <button
          onClick={loadMemberDetails}
          className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  const status = member.status?.toLowerCase() || 'pending';
  const isPending = status === 'pending';

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 font-sans sm:p-6 lg:p-10">
      <div className="mx-auto max-w-6xl">
        {/* Header / Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link
              to="/member-list"
              className="transition-colors hover:text-orange-600"
            >
              Members
            </Link>

            <ChevronRight size={16} />

            <span className="font-semibold text-gray-900">Member Details</span>
          </nav>

          <Link
            to="/member-list"
            className="flex items-center rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
          >
            <ArrowLeft size={17} className="mr-2" />
            Back to Members
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT: Member Identity Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-10 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col items-center text-center">
                {/* Member Image */}
                <div className="mb-5 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-orange-100 bg-orange-50 shadow-md">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={member.name || 'Member'}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-orange-500 text-4xl font-bold text-white">
                      {getInitials(member.name)}
                    </div>
                  )}
                </div>

                <h2 className="mb-2 text-2xl font-extrabold text-gray-900">
                  {member.name || 'N/A'}
                </h2>

                <p className="mb-4 text-sm font-semibold text-gray-500">
                  Application No: {member.applicationNo || 'N/A'}
                </p>

                <StatusBadge status={status} />

                <div className="mt-7 w-full space-y-3">
                  <div className="flex items-center rounded-xl bg-gray-50 p-3">
                    <Phone size={19} className="mr-3 shrink-0 text-gray-400" />
                    <span className="font-medium text-gray-700">
                      {member.phoneNumber || 'N/A'}
                    </span>
                  </div>

                  <div className="flex items-center rounded-xl bg-gray-50 p-3">
                    <ShieldCheck
                      size={19}
                      className="mr-3 shrink-0 text-gray-400"
                    />
                    <span className="font-medium capitalize text-gray-700">
                      {status} Status
                    </span>
                  </div>

                  <div className="flex items-center rounded-xl bg-gray-50 p-3">
                    <Calendar
                      size={19}
                      className="mr-3 shrink-0 text-gray-400"
                    />
                    <span className="font-medium text-gray-700">
                      {formatDate(member.formDate || member.createdAt)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Approval Actions */}
              <div className="mt-8 border-t border-gray-100 pt-6">
                <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-gray-500">
                  Application Actions
                </h3>

                {isPending ? (
                  <div className="space-y-3">
                    <button
                      onClick={() => handleStatusUpdate('approved')}
                      disabled={updating}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {updating ? (
                        <LoaderCircle size={18} className="animate-spin" />
                      ) : (
                        <CheckCircle size={18} />
                      )}
                      Approve Application
                    </button>

                    <button
                      onClick={() => handleStatusUpdate('rejected')}
                      disabled={updating}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3.5 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {updating ? (
                        <LoaderCircle size={18} className="animate-spin" />
                      ) : (
                        <XCircle size={18} />
                      )}
                      Reject Application
                    </button>
                  </div>
                ) : (
                  <div
                    className={`rounded-xl p-4 text-center text-sm font-semibold ${
                      status === 'approved'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {status === 'approved'
                      ? 'This application has been approved.'
                      : 'This application has been rejected.'}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Member Information */}
          <div className="space-y-6 lg:col-span-8">
            {/* Personal Profile */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-7 flex items-center text-lg font-bold text-gray-900">
                <User className="mr-2 text-orange-500" size={21} />
                Personal Profile
              </h3>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <InfoBlock label="Full Name" value={member.name} />

                <InfoBlock
                  label="Father / Husband Name"
                  value={member.fatherOrHusbandName}
                />

                <InfoBlock label="Phone Number" value={member.phoneNumber} />

                <InfoBlock label="Email" value={member.email} />

                <InfoBlock
                  label="Age"
                  value={member.age ? `${member.age} Years` : 'N/A'}
                />

                <InfoBlock label="PIN Code" value={member.pinCode} />

                <InfoBlock
                  label="Application Number"
                  value={member.applicationNo}
                />

                <InfoBlock
                  label="Application Date"
                  value={formatDate(member.formDate)}
                />
              </div>
            </div>

            {/* Administrative Details */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-7 flex items-center text-lg font-bold text-gray-900">
                <FileText className="mr-2 text-orange-500" size={21} />
                Administrative Details
              </h3>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <InfoBlock
                  label="Prakoshth / Cell"
                  value={member.prakoshth?.nameEn}
                  subValue={member.prakoshth?.nameHi}
                />

                <InfoBlock label="Reference Code" value={member.ref_code} />

                <InfoBlock label="Member Status" value={status.toUpperCase()} />

                <InfoBlock
                  label="Registered On"
                  value={formatDate(member.createdAt)}
                />
              </div>
            </div>

            {/* Location Information */}
            <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-7 flex items-center text-lg font-bold text-gray-900">
                <MapPin className="mr-2 text-orange-500" size={21} />
                Location Information
              </h3>

              <div className="mb-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
                <InfoBlock
                  label="State"
                  value={member.state?.nameEn || member.state?.name}
                  subValue={member.state?.nameHi}
                />

                <InfoBlock
                  label="District"
                  value={member.district?.nameEn || member.district?.name}
                  subValue={member.district?.nameHi}
                />

                <InfoBlock
                  label="Registered Location"
                  value={member.location}
                />

                <InfoBlock label="PIN Code" value={member.pinCode} />
              </div>

              <div className="border-t border-gray-100 pt-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Registered Address
                </p>

                <p className="text-base leading-relaxed text-gray-700">
                  {member.address || 'Address not available'}
                </p>
              </div>
            </div>

            {/* Declaration */}
            {member.declarence && (
              <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                <h3 className="mb-4 flex items-center text-lg font-bold text-gray-900">
                  <ShieldCheck className="mr-2 text-orange-500" size={21} />
                  Member Declaration
                </h3>

                <p className="leading-relaxed text-gray-700">
                  {String(member.declarence)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDetailsPage;
