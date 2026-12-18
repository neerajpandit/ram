import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  UserRound,
  BadgeCheck,
  MapPin,
  CalendarDays,
  FileText,
  ShieldCheck,
  ExternalLink,
  Clock,
} from 'lucide-react';

import { fetchPositionAssignmentDetails } from '../../redux/apis/positionAssignment';

const getName = (value) => {
  if (!value) return '-';
  if (typeof value === 'string') return value;

  return value.name || value.nameEn || value.nameHi || value.fullName || '-';
};

const formatDate = (date) => {
  if (!date) return '-';

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return '-';

  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

const formatDateTime = (date) => {
  if (!date) return '-';

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return '-';

  return parsed.toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

const statusStyles = {
  ACTIVE: 'bg-green-100 text-green-700',
  COMPLETED: 'bg-blue-100 text-blue-700',
  REMOVED: 'bg-red-100 text-red-700',
  REPLACED: 'bg-orange-100 text-orange-700',
  CANCELLED: 'bg-gray-100 text-gray-700',
};

const DetailItem = ({ label, value }) => (
  <div>
    <p className="text-xs text-gray-500">{label}</p>
    <p className="mt-1 break-words text-sm font-medium text-gray-800">
      {value || '-'}
    </p>
  </div>
);

const Section = ({ icon: Icon, title, children }) => (
  <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
    <div className="mb-5 flex items-center gap-3">
      <div className="rounded-lg bg-orange-50 p-2 text-primary">
        <Icon size={19} />
      </div>

      <h2 className="font-semibold text-gray-800">{title}</h2>
    </div>

    {children}
  </div>
);

const DesignationMemberDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadDetails = async () => {
      try {
        setLoading(true);

        const response = await dispatch(fetchPositionAssignmentDetails(id));

        if (!response?.success) {
          throw new Error(
            response?.message || 'Unable to load allotment details'
          );
        }

        if (!active) return;

        const data = response.data;

        setRecord(data?.assignment || data?.positionAssignment || data);
      } catch (error) {
        if (active) {
          console.error('Allotment details error:', error);

          toast.error(
            error?.response?.data?.message ||
              error?.message ||
              'Unable to load allotment details'
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    if (id) loadDetails();

    return () => {
      active = false;
    };
  }, [dispatch, id]);

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-gray-500">Loading designation details...</p>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="space-y-4 p-4">
        <Link
          to="/designation-member-list"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary"
        >
          <ArrowLeft size={17} />
          Back to Designation Member List
        </Link>

        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <p className="font-semibold text-gray-800">
            Designation record not found
          </p>

          <p className="mt-1 text-sm text-gray-500">
            This record may have been removed or the ID is invalid.
          </p>
        </div>
      </div>
    );
  }

  const member = record.member || {};
  const designation = record.designation || {};
  const location = record.location || {};

  const locationParts = [
    getName(location.state),
    getName(location.district),
    location.localUnitName,
  ].filter((value) => value && value !== '-');

  const locationName = locationParts.length
    ? locationParts.join(' • ')
    : 'National Level';

  return (
    <div className="space-y-5 p-4">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/designation-member-list"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            Back to Designation Member List
          </Link>

          <h1 className="text-2xl font-bold text-gray-800">
            Designation <span className="text-primary">Details</span>
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Complete information about this designation allotment.
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            statusStyles[record.status] || 'bg-gray-100 text-gray-700'
          }`}
        >
          {record.status || 'UNKNOWN'}
        </span>
      </div>

      {/* MEMBER AND DESIGNATION */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Section icon={UserRound} title="Member Information">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetailItem label="Member Name" value={getName(member)} />

            <DetailItem
              label="Application Number"
              value={member.applicationNo}
            />

            <DetailItem label="Mobile Number" value={member.phoneNumber} />

            <DetailItem label="Email" value={member.email} />

            <DetailItem
              label="Father / Husband Name"
              value={member.fatherOrHusbandName}
            />

            <DetailItem label="Member ID" value={member._id} />
          </div>
        </Section>

        <Section icon={BadgeCheck} title="Designation Information">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetailItem label="Designation" value={getName(designation)} />

            <DetailItem label="Designation Code" value={designation.code} />

            <DetailItem
              label="Organizational Level"
              value={record.level?.replaceAll('_', ' ')}
            />

            <DetailItem label="Designation ID" value={designation._id} />

            <DetailItem
              label="Maximum Members"
              value={designation.maxMembers}
            />

            <DetailItem
              label="Designation Status"
              value={designation.isActive === false ? 'Inactive' : 'Active'}
            />
          </div>
        </Section>
      </div>

      {/* LOCATION */}
      <Section icon={MapPin} title="Organizational Location">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem
            label="Organizational Level"
            value={record.level?.replaceAll('_', ' ')}
          />

          <DetailItem label="State" value={getName(location.state)} />

          <DetailItem label="District" value={getName(location.district)} />

          <DetailItem label="Local Unit Name" value={location.localUnitName} />

          <DetailItem label="Local Unit Code" value={location.localUnitCode} />

          <DetailItem label="Full Location" value={locationName} />
        </div>
      </Section>

      {/* PERIOD */}
      <Section icon={CalendarDays} title="Allotment Period">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem label="Start Date" value={formatDate(record.startDate)} />

          <DetailItem label="End Date" value={formatDate(record.endDate)} />

          <DetailItem label="Current Status" value={record.status} />

          <DetailItem label="Ended At" value={formatDateTime(record.endedAt)} />

          <DetailItem label="End Reason" value={record.endReason} />
        </div>
      </Section>

      {/* APPOINTMENT DOCUMENT */}
      <Section icon={FileText} title="Appointment Document">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DetailItem
            label="Appointment Order Number"
            value={record.appointmentOrderNumber}
          />

          <div>
            <p className="text-xs text-gray-500">Appointment Order Document</p>

            {record.appointmentOrderUrl ? (
              <a
                href={record.appointmentOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 break-all text-sm font-medium text-primary hover:underline"
              >
                Open Document
                <ExternalLink size={14} />
              </a>
            ) : (
              <p className="mt-1 text-sm font-medium text-gray-800">
                Not provided
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* ADMIN INFORMATION */}
      <Section icon={ShieldCheck} title="Administration Information">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem
            label="Appointed By"
            value={getName(record.appointedBy)}
          />

          <DetailItem label="Approved By" value={getName(record.approvedBy)} />

          <DetailItem
            label="Approved At"
            value={formatDateTime(record.approvedAt)}
          />

          <DetailItem
            label="Record Created"
            value={formatDateTime(record.createdAt)}
          />

          <DetailItem
            label="Last Updated"
            value={formatDateTime(record.updatedAt)}
          />

          <DetailItem label="Assignment Record ID" value={record._id} />
        </div>
      </Section>

      {/* REMARKS */}
      <Section icon={Clock} title="Remarks">
        <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
          {record.remarks || 'No remarks available.'}
        </p>
      </Section>
    </div>
  );
};

export default DesignationMemberDetails;
