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
import { useTranslation } from '../../i18n/useTranslation';
import apiClient from '../../utils/axois';
import {
  getEntityDisplayName,
  getAdminAccountLabel,
  getDesignationLabel,
  normalizePopulatedDesignation,
  normalizePopulatedMember,
  parsePositionAssignmentDetailsPayload,
} from '../../utils/entityDisplay';

const getName = (value, options) => getEntityDisplayName(value, options);

const formatLevel = (level) =>
  level ? String(level).replaceAll('_', ' ') : '-';

const useAuthenticatedAvatar = (filename, cacheVersion) => {
  const [url, setUrl] = useState('');

  useEffect(() => {
    let objectUrl = null;
    let cancelled = false;

    const load = async () => {
      setUrl('');

      if (!filename) {
        return;
      }

      if (/^https?:\/\//i.test(filename)) {
        setUrl(filename);
        return;
      }

      try {
        const baseUrl = import.meta.env.VITE_BASE_URL?.replace(/\/+$/, '');

        if (!baseUrl) {
          return;
        }

        const cacheKey = encodeURIComponent(
          cacheVersion || filename || Date.now()
        );
        const imageUrl = `${baseUrl}/files/${encodeURIComponent(filename)}?v=${cacheKey}`;
        const response = await apiClient.get(imageUrl, {
          responseType: 'blob',
        });

        if (cancelled) {
          return;
        }

        objectUrl = URL.createObjectURL(response.data);
        setUrl(objectUrl);
      } catch {
        if (!cancelled) {
          setUrl('');
        }
      }
    };

    load();

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [filename, cacheVersion]);

  return url;
};

const MemberPhoto = ({ member }) => {
  const { t } = useTranslation();
  const avatarUrl = useAuthenticatedAvatar(
    member?.avatar,
    member?.updatedAt || member?._id || member?.avatar
  );
  const displayName = member?.fullName || getName(member);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [member?.avatar, member?._id, member?.updatedAt]);

  const initials = (displayName !== '-' ? displayName : member?.fullName || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#8d1732] to-[#c64b39] text-lg font-bold text-white shadow-md">
      {avatarUrl && !imageError ? (
        <img
          src={avatarUrl}
          alt={t('admin.designationMemberDetails.fields.memberName')}
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        initials || 'M'
      )}
    </div>
  );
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
  const { t, language } = useTranslation();
  const L = 'admin.designationMemberDetails';
  const preferHindi = language === 'hi';

  const [record, setRecord] = useState(null);
  const [assignmentHistory, setAssignmentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadDetails = async () => {
      try {
        setLoading(true);

        const response = await dispatch(fetchPositionAssignmentDetails(id));

        if (!response?.success) {
          throw new Error(response?.message || t(`${L}.loadFailed`));
        }

        if (!active) return;

        const { assignment, assignmentHistory: history } =
          parsePositionAssignmentDetailsPayload(response);

        setRecord(assignment);
        setAssignmentHistory(history);
      } catch (error) {
        if (active) {
          console.error('Allotment details error:', error);

          toast.error(
            error?.response?.data?.message ||
              error?.message ||
              t(`${L}.loadFailed`)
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

  // Initial fetch: global Loader (HomePage / Redux) handles UI; avoid duplicate spinners.
  if (loading) {
    return null;
  }

  if (!record) {
    return (
      <div className="space-y-4 p-4">
        <Link
          to="/designation-member-list"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary"
        >
          <ArrowLeft size={17} />
          {t(`${L}.back`)}
        </Link>

        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
          <p className="font-semibold text-gray-800">
            {t(`${L}.notFoundTitle`)}
          </p>

          <p className="mt-1 text-sm text-gray-500">{t(`${L}.notFoundDesc`)}</p>
        </div>
      </div>
    );
  }

  const member = normalizePopulatedMember(record.member);
  const memberEmail = member.email || member.userAuth?.email || null;
  const designation = normalizePopulatedDesignation(record.designation);
  const memberDisplayName = member.fullName || getName(member);
  const designationDisplayName = getDesignationLabel(designation, {
    preferHindi,
  });
  const location = record.location || {};

  const membershipStatusLabel = (() => {
    const status = String(member.membershipStatus || '').toUpperCase();

    if (status === 'APPROVED') return t('status.approved');
    if (status === 'PENDING') return t('status.membershipPending');
    if (status === 'REJECTED') return t('status.membershipRejected');

    return member.membershipStatus || '-';
  })();

  const locationParts = [
    getName(location.state),
    getName(location.district),
    location.localUnitName,
  ].filter((value) => value && value !== '-');

  const locationName = locationParts.length
    ? locationParts.join(' • ')
    : t(`${L}.nationalLevel`);

  const getHistoryLocation = (item) => {
    const loc = item?.location || {};

    const parts = [
      getName(loc.state),
      getName(loc.district),
      loc.localUnitName,
    ].filter((value) => value && value !== '-');

    return parts.length ? parts.join(' • ') : t(`${L}.nationalLevel`);
  };

  return (
    <div className="space-y-5 overflow-x-hidden p-4 sm:p-5">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/designation-member-list"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-primary"
          >
            <ArrowLeft size={16} />
            {t(`${L}.back`)}
          </Link>

          <h1 className="break-words text-2xl font-bold text-gray-800 sm:text-3xl">
            {t(`${L}.titleMain`)}{' '}
            <span className="text-primary">{t(`${L}.titleAccent`)}</span>
          </h1>

          <p className="mt-1 text-sm text-gray-500">{t(`${L}.subtitle`)}</p>

          {memberDisplayName !== '-' || designationDisplayName !== '-' ? (
            <p className="mt-3 break-words text-sm font-medium text-gray-700">
              {memberDisplayName !== '-' ? memberDisplayName : null}
              {memberDisplayName !== '-' && designationDisplayName !== '-'
                ? ' · '
                : null}
              {designationDisplayName !== '-' ? designationDisplayName : null}
              {member.applicationNo ? (
                <span className="mt-1 block text-xs font-normal text-gray-500">
                  {member.applicationNo}
                </span>
              ) : null}
            </p>
          ) : null}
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
        <Section icon={UserRound} title={t(`${L}.sections.member`)}>
          <div className="mb-5 flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center">
            <MemberPhoto member={member} />

            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg font-bold text-gray-900">
                {memberDisplayName}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {member.applicationNo || '-'}
              </p>

              {member._id ? (
                <Link
                  to={`/member/${member._id}`}
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  {t('admin.link.viewDetails')}
                  <ExternalLink size={14} />
                </Link>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetailItem
              label={t(`${L}.fields.memberName`)}
              value={memberDisplayName}
            />

            <DetailItem
              label={t(`${L}.fields.applicationNo`)}
              value={member.applicationNo}
            />

            <DetailItem
              label={t(`${L}.membershipStatus`)}
              value={membershipStatusLabel}
            />

            <DetailItem
              label={t(`${L}.fields.mobile`)}
              value={member.phoneNumber}
            />

            <DetailItem label={t(`${L}.fields.email`)} value={memberEmail} />

            <DetailItem
              label={t(`${L}.fields.fatherName`)}
              value={member.fatherOrHusbandName}
            />
          </div>
        </Section>

        <Section icon={BadgeCheck} title={t(`${L}.sections.designation`)}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetailItem
              label={t(`${L}.fields.designation`)}
              value={designationDisplayName}
            />

            <DetailItem
              label={t(`${L}.fields.designationHi`)}
              value={designation.nameHi}
            />

            <DetailItem
              label={t(`${L}.fields.description`)}
              value={designation.description}
            />

            <DetailItem
              label={t(`${L}.fields.designationCode`)}
              value={designation.code}
            />

            <DetailItem
              label={t(`${L}.fields.orgLevel`)}
              value={formatLevel(record.level)}
            />

            <DetailItem
              label={t(`${L}.fields.tenureMonths`)}
              value={designation.tenureMonths}
            />

            <DetailItem
              label={t(`${L}.fields.maxMembers`)}
              value={designation.maxMembers}
            />

            <DetailItem
              label={t(`${L}.fields.designationStatus`)}
              value={
                designation.isActive === false
                  ? t('admin.common.inactive')
                  : t('admin.common.active')
              }
            />
          </div>
        </Section>
      </div>

      <Section icon={MapPin} title={t(`${L}.sections.location`)}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem
            label={t(`${L}.fields.orgLevel`)}
            value={formatLevel(record.level)}
          />

          <DetailItem
            label={t(`${L}.fields.state`)}
            value={getName(location.state)}
          />

          <DetailItem
            label={t(`${L}.fields.district`)}
            value={getName(location.district)}
          />

          <DetailItem
            label={t(`${L}.fields.localUnitName`)}
            value={location.localUnitName}
          />

          <DetailItem
            label={t(`${L}.fields.localUnitCode`)}
            value={location.localUnitCode}
          />

          <DetailItem
            label={t(`${L}.fields.fullLocation`)}
            value={locationName}
          />
        </div>
      </Section>

      <Section icon={CalendarDays} title={t(`${L}.sections.period`)}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem
            label={t(`${L}.fields.startDate`)}
            value={formatDate(record.startDate)}
          />

          <DetailItem
            label={t(`${L}.fields.endDate`)}
            value={formatDate(record.endDate)}
          />

          <DetailItem
            label={t(`${L}.fields.currentStatus`)}
            value={record.status}
          />

          <DetailItem
            label={t(`${L}.fields.endedAt`)}
            value={formatDateTime(record.endedAt)}
          />

          <DetailItem
            label={t(`${L}.fields.endReason`)}
            value={record.endReason}
          />
        </div>
      </Section>

      <Section icon={FileText} title={t(`${L}.sections.appointment`)}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DetailItem
            label={t(`${L}.fields.appointmentOrderNumber`)}
            value={record.appointmentOrderNumber}
          />

          <div>
            <p className="text-xs text-gray-500">
              {t(`${L}.fields.appointmentDoc`)}
            </p>

            {record.appointmentOrderUrl ? (
              <a
                href={record.appointmentOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-2 break-all text-sm font-medium text-primary hover:underline"
              >
                {t(`${L}.fields.openDocument`)}
                <ExternalLink size={14} />
              </a>
            ) : (
              <p className="mt-1 text-sm font-medium text-gray-800">
                {t('common.notProvided')}
              </p>
            )}
          </div>
        </div>
      </Section>

      <Section icon={ShieldCheck} title={t(`${L}.sections.admin`)}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem
            label={t(`${L}.fields.appointedBy`)}
            value={getAdminAccountLabel(record.appointedBy)}
          />

          <DetailItem
            label={t(`${L}.fields.approvedBy`)}
            value={
              record.approvedBy
                ? getAdminAccountLabel(record.approvedBy)
                : t('common.notProvided')
            }
          />

          <DetailItem
            label={t(`${L}.fields.approvedAt`)}
            value={formatDateTime(record.approvedAt)}
          />

          <DetailItem
            label={t(`${L}.fields.recordCreated`)}
            value={formatDateTime(record.createdAt)}
          />

          <DetailItem
            label={t(`${L}.fields.lastUpdated`)}
            value={formatDateTime(record.updatedAt)}
          />
        </div>
      </Section>

      <Section icon={Clock} title={t(`${L}.sections.history`)}>
        <p className="mb-4 text-sm text-gray-500">
          {t(`${L}.historySubtitle`)}
        </p>

        {assignmentHistory.length === 0 ? (
          <p className="rounded-lg border border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center text-sm text-gray-600">
            {t(`${L}.historyEmpty`)}
          </p>
        ) : (
          <div className="-mx-1 overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-3 py-2 font-semibold">
                    {t(`${L}.fields.designation`)}
                  </th>
                  <th className="px-3 py-2 font-semibold">
                    {t(`${L}.fields.orgLevel`)}
                  </th>
                  <th className="px-3 py-2 font-semibold">
                    {t(`${L}.fields.fullLocation`)}
                  </th>
                  <th className="px-3 py-2 font-semibold">
                    {t(`${L}.fields.startDate`)}
                  </th>
                  <th className="px-3 py-2 font-semibold">
                    {t(`${L}.fields.endDate`)}
                  </th>
                  <th className="px-3 py-2 font-semibold">
                    {t(`${L}.fields.currentStatus`)}
                  </th>
                  <th className="px-3 py-2 font-semibold">
                    {t('admin.label.action')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {assignmentHistory.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b border-gray-100 last:border-0"
                  >
                    <td className="max-w-[12rem] px-3 py-3 font-medium text-gray-800">
                      <span className="break-words">
                        {getDesignationLabel(item.designation, { preferHindi })}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-gray-700">
                      {formatLevel(item.level)}
                    </td>
                    <td className="min-w-[10rem] px-3 py-3 text-gray-700">
                      <span className="break-words">
                        {getHistoryLocation(item)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-gray-700">
                      {formatDate(item.startDate)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-gray-700">
                      {formatDate(item.endDate)}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                          statusStyles[item.status] ||
                          'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {item.status || '-'}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <Link
                        to={`/designation-member-list/${item._id}`}
                        className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                      >
                        {t(`${L}.viewAssignment`)}
                        <ExternalLink size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      <Section icon={Clock} title={t(`${L}.sections.remarks`)}>
        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">
          {record.remarks || t(`${L}.noRemarks`)}
        </p>
      </Section>
    </div>
  );
};

export default DesignationMemberDetails;
