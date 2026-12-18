import { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
  UserRound,
  Search,
  X,
  MapPin,
  BadgeCheck,
  LoaderCircle,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  CalendarDays,
  FileText,
  Link as LinkIcon,
} from 'lucide-react';

import { fetchMemberList } from '../../redux/apis/member';
import { fetchStateList, fetchDistrictList } from '../../redux/apis/stateDist';
import { fetchDesignationsByLevel } from '../../redux/apis/designation';
import { createPositionAssignment } from '../../redux/apis/positionAssignment';

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const LEVELS = [
  { value: 'NATIONAL', label: 'National' },
  { value: 'STATE', label: 'State' },
  { value: 'DISTRICT', label: 'District' },
  { value: 'NAGAR_NIKAY', label: 'Nagar Nikay' },
  { value: 'BLOCK', label: 'Block' },
  { value: 'GRAM_PANCHAYAT', label: 'Gram Panchayat' },
  { value: 'TEHSIL', label: 'Tehsil' },
];

const INITIAL_FORM = {
  member: '',
  designation: '',
  level: '',

  state: '',
  district: '',
  localUnitName: '',
  localUnitCode: '',

  startDate: '',
  endDate: '',

  appointmentOrderNumber: '',
  appointmentOrderUrl: '',
  remarks: '',
};

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-orange-100 disabled:cursor-not-allowed disabled:bg-gray-100';

const labelClass = 'mb-2 block text-sm font-medium text-gray-700';

const getMemberName = (member) =>
  member?.name || member?.fullName || 'Unnamed Member';

const getMemberDetails = (member) =>
  [member?.applicationNo, member?.phoneNumber].filter(Boolean).join(' • ');

const getLocationName = (item) =>
  item?.nameEn || item?.name || item?.nameHi || 'Unnamed';

// --------------------------------------------------
// REUSABLE SECTION HEADER
// --------------------------------------------------

const SectionHeader = ({ icon: Icon, title, description }) => (
  <div className="mb-5 flex items-start gap-3">
    <div className="rounded-lg bg-orange-50 p-2 text-primary">
      <Icon size={19} />
    </div>

    <div>
      <h2 className="font-semibold text-gray-800">{title}</h2>

      {description && (
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      )}
    </div>
  </div>
);

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const AssignDesignationPage = () => {
  const dispatch = useDispatch();

  const [form, setForm] = useState(INITIAL_FORM);

  // Member states
  const [memberSearch, setMemberSearch] = useState('');
  const [memberList, setMemberList] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [memberDropdownOpen, setMemberDropdownOpen] = useState(false);
  const [membersLoading, setMembersLoading] = useState(false);

  // Designation states
  const [designationList, setDesignationList] = useState([]);
  const [selectedDesignation, setSelectedDesignation] = useState(null);
  const [designationsLoading, setDesignationsLoading] = useState(false);

  // Location states
  const [stateList, setStateList] = useState([]);
  const [districtList, setDistrictList] = useState([]);
  const [statesLoading, setStatesLoading] = useState(false);
  const [districtsLoading, setDistrictsLoading] = useState(false);

  // Submission state
  const [submitting, setSubmitting] = useState(false);

  // --------------------------------------------------
  // DERIVED VALUES
  // --------------------------------------------------

  const isNational = form.level === 'NATIONAL';

  const isState = form.level === 'STATE';

  const isDistrict = form.level === 'DISTRICT';

  const isLocalLevel = [
    'NAGAR_NIKAY',
    'BLOCK',
    'GRAM_PANCHAYAT',
    'TEHSIL',
  ].includes(form.level);

  const needsDistrict = isDistrict || isLocalLevel;

  const selectedLevelLabel = useMemo(
    () => LEVELS.find((item) => item.value === form.level)?.label || '',
    [form.level]
  );

  const selectedState = stateList.find((item) => item._id === form.state);

  const selectedDistrict = districtList.find(
    (item) => item._id === form.district
  );

  const minimumEndDate = form.startDate || undefined;

  // --------------------------------------------------
  // FORM UPDATE
  // --------------------------------------------------

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // --------------------------------------------------
  // LOAD STATES
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadStates = async () => {
      try {
        setStatesLoading(true);

        const response = await dispatch(fetchStateList({ limit: 100 }));

        if (!active) return;

        if (response?.success) {
          const states = Array.isArray(response.data)
            ? response.data
            : response.data?.states || [];

          setStateList(states);
        } else {
          toast.error(response?.message || 'Unable to load states');
        }
      } catch (error) {
        if (active) {
          console.error('State loading error:', error);
          toast.error('Unable to load states');
        }
      } finally {
        if (active) {
          setStatesLoading(false);
        }
      }
    };

    loadStates();

    return () => {
      active = false;
    };
  }, [dispatch]);

  // --------------------------------------------------
  // SEARCH MEMBERS
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const timer = setTimeout(async () => {
      try {
        setMembersLoading(true);

        const response = await dispatch(
          fetchMemberList({
            search: memberSearch.trim(),
            page: 1,
            limit: 20,
            sortBy: 'createdAt',
            sortOrder: '-1',
          })
        );

        if (!active) return;

        if (response?.success) {
          setMemberList(response.data?.members || []);
        } else {
          setMemberList([]);
        }
      } catch (error) {
        if (active) {
          console.error('Member search error:', error);
          setMemberList([]);
        }
      } finally {
        if (active) {
          setMembersLoading(false);
        }
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [dispatch, memberSearch]);

  // --------------------------------------------------
  // LOAD DESIGNATIONS BY LEVEL
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadDesignations = async () => {
      setDesignationList([]);
      setSelectedDesignation(null);

      if (!form.level) return;

      try {
        setDesignationsLoading(true);

        const response = await dispatch(fetchDesignationsByLevel(form.level));

        if (!active) return;

        if (response?.success) {
          const designations = Array.isArray(response.data)
            ? response.data
            : response.data?.designations || [];

          setDesignationList(designations);
        } else {
          toast.error(response?.message || 'Unable to load designations');
        }
      } catch (error) {
        if (active) {
          console.error('Designation loading error:', error);
          toast.error('Unable to load designations');
        }
      } finally {
        if (active) {
          setDesignationsLoading(false);
        }
      }
    };

    loadDesignations();

    return () => {
      active = false;
    };
  }, [dispatch, form.level]);

  // --------------------------------------------------
  // LOAD DISTRICTS BY STATE
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadDistricts = async () => {
      setDistrictList([]);

      if (!form.state) return;

      try {
        setDistrictsLoading(true);

        const response = await dispatch(
          fetchDistrictList({
            state: form.state,
            limit: 100,
          })
        );

        if (!active) return;

        if (response?.success) {
          const districts = Array.isArray(response.data)
            ? response.data
            : response.data?.districts || [];

          setDistrictList(districts);
        } else {
          toast.error(response?.message || 'Unable to load districts');
        }
      } catch (error) {
        if (active) {
          console.error('District loading error:', error);
          toast.error('Unable to load districts');
        }
      } finally {
        if (active) {
          setDistrictsLoading(false);
        }
      }
    };

    loadDistricts();

    return () => {
      active = false;
    };
  }, [dispatch, form.state]);

  // --------------------------------------------------
  // MEMBER SELECTION
  // --------------------------------------------------

  const handleSelectMember = (member) => {
    setSelectedMember(member);
    setMemberSearch(getMemberName(member));
    setMemberDropdownOpen(false);

    updateForm('member', member._id);
  };

  const handleClearMember = () => {
    setSelectedMember(null);
    setMemberSearch('');
    setMemberDropdownOpen(false);

    updateForm('member', '');
  };

  // --------------------------------------------------
  // LEVEL SELECTION
  // --------------------------------------------------

  const handleLevelChange = (level) => {
    setForm((previous) => ({
      ...previous,
      level,
      designation: '',

      state: '',
      district: '',
      localUnitName: '',
      localUnitCode: '',
    }));

    setSelectedDesignation(null);
    setDesignationList([]);
    setDistrictList([]);
  };

  // --------------------------------------------------
  // DESIGNATION SELECTION
  // --------------------------------------------------

  const handleDesignationChange = (designationId) => {
    const designation = designationList.find(
      (item) => item._id === designationId
    );

    setSelectedDesignation(designation || null);

    updateForm('designation', designationId);
  };

  // --------------------------------------------------
  // STATE SELECTION
  // --------------------------------------------------

  const handleStateChange = (stateId) => {
    setForm((previous) => ({
      ...previous,
      state: stateId,
      district: '',
    }));

    setDistrictList([]);
  };

  // --------------------------------------------------
  // DATE VALIDATION
  // --------------------------------------------------

  const validateDates = () => {
    if (!form.startDate) {
      toast.error('Please select the start date');
      return false;
    }

    if (!form.endDate) {
      toast.error('Please select the end date');
      return false;
    }

    const startDate = new Date(form.startDate);
    const endDate = new Date(form.endDate);

    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      toast.error('Please enter valid dates');
      return false;
    }

    if (endDate <= startDate) {
      toast.error('End date must be after start date');
      return false;
    }

    return true;
  };

  // --------------------------------------------------
  // FORM VALIDATION
  // --------------------------------------------------

  const validateForm = () => {
    if (!selectedMember || !form.member) {
      toast.error('Please select a member');
      return false;
    }

    if (!form.level) {
      toast.error('Please select organizational level');
      return false;
    }

    if (!form.designation || !selectedDesignation) {
      toast.error('Please select designation');
      return false;
    }

    if (!isNational && !form.state) {
      toast.error('Please select state');
      return false;
    }

    if (needsDistrict && !form.district) {
      toast.error('Please select district');
      return false;
    }

    if (isLocalLevel && !form.localUnitName.trim()) {
      toast.error('Please enter local unit name');
      return false;
    }

    if (!validateDates()) {
      return false;
    }

    if (
      form.appointmentOrderUrl.trim() &&
      !/^https?:\/\/.+/i.test(form.appointmentOrderUrl.trim())
    ) {
      toast.error('Please enter a valid document URL');
      return false;
    }

    return true;
  };

  // --------------------------------------------------
  // BUILD PAYLOAD
  // Matches MemberPositionAssignment schema
  // --------------------------------------------------

  const buildPayload = () => {
    const location = {
      state: null,
      district: null,
      localUnitName: null,
      localUnitCode: null,
    };

    if (!isNational) {
      location.state = form.state;
    }

    if (needsDistrict) {
      location.district = form.district;
    }

    if (isLocalLevel) {
      location.localUnitName = form.localUnitName.trim();

      location.localUnitCode = form.localUnitCode.trim() || null;
    }

    return {
      member: form.member,
      designation: form.designation,
      level: form.level,
      location,

      startDate: form.startDate,
      endDate: form.endDate,

      appointmentOrderNumber: form.appointmentOrderNumber.trim() || null,

      appointmentOrderUrl: form.appointmentOrderUrl.trim() || null,

      remarks: form.remarks.trim() || null,
    };
  };

  // --------------------------------------------------
  // SUBMIT
  // --------------------------------------------------

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    if (!validateForm()) return;

    try {
      setSubmitting(true);

      const payload = buildPayload();

      const response = await dispatch(createPositionAssignment(payload));

      if (!response?.success) {
        throw new Error(response?.message || 'Unable to allot designation');
      }

      toast.success(response.message || 'Designation allotted successfully');

      resetForm();
    } catch (error) {
      console.error('Designation allotment error:', error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Failed to allot designation'
      );
    } finally {
      setSubmitting(false);
    }
  };

  // --------------------------------------------------
  // RESET FORM
  // --------------------------------------------------

  const resetForm = () => {
    setForm(INITIAL_FORM);

    setSelectedMember(null);
    setMemberSearch('');
    setMemberDropdownOpen(false);

    setSelectedDesignation(null);
    setDesignationList([]);
    setDistrictList([]);
  };

  // --------------------------------------------------
  // LOCATION SUMMARY
  // --------------------------------------------------

  const locationSummary = () => {
    if (isNational) return 'National Level';

    const parts = [];

    if (selectedState) {
      parts.push(getLocationName(selectedState));
    }

    if (selectedDistrict) {
      parts.push(getLocationName(selectedDistrict));
    }

    if (isLocalLevel && form.localUnitName.trim()) {
      parts.push(form.localUnitName.trim());
    }

    return parts.join(' • ') || 'Not selected';
  };

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="space-y-5 p-4">
      {/* PAGE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            <span className="text-primary">Designation</span> Allotment
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Allot an organizational designation to a registered member.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
          <ShieldCheck size={17} />
          Admin Access
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 items-start gap-5 xl:grid-cols-3"
      >
        {/* LEFT COLUMN */}
        <div className="space-y-5 xl:col-span-2">
          {/* MEMBER SELECTION */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={UserRound}
              title="Member Selection"
              description="Search and select an existing registered member."
            />

            <div className="relative">
              <label className={labelClass}>
                Search Member <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={memberSearch}
                  onChange={(event) => {
                    setMemberSearch(event.target.value);
                    setSelectedMember(null);
                    updateForm('member', '');
                    setMemberDropdownOpen(true);
                  }}
                  onFocus={() => setMemberDropdownOpen(true)}
                  placeholder="Search by name, phone or application number"
                  className={`${inputClass} pl-10 pr-10`}
                  autoComplete="off"
                />

                {memberSearch && (
                  <button
                    type="button"
                    onClick={handleClearMember}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>

              {memberDropdownOpen && !selectedMember && (
                <div className="absolute z-30 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg">
                  {membersLoading ? (
                    <div className="flex items-center justify-center gap-2 p-4 text-sm text-gray-500">
                      <LoaderCircle size={17} className="animate-spin" />
                      Searching members...
                    </div>
                  ) : memberList.length > 0 ? (
                    memberList.map((member) => (
                      <button
                        type="button"
                        key={member._id}
                        onClick={() => handleSelectMember(member)}
                        className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition hover:bg-orange-50"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-primary">
                          <UserRound size={18} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-gray-800">
                            {getMemberName(member)}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {getMemberDetails(member) || 'Registered member'}
                          </p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <p className="p-4 text-center text-sm text-gray-500">
                      No members found.
                    </p>
                  )}
                </div>
              )}
            </div>

            {selectedMember && (
              <div className="mt-4 flex items-start justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-green-100 p-2 text-green-700">
                    <CheckCircle2 size={19} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      {getMemberName(selectedMember)}
                    </p>

                    <p className="mt-1 text-xs text-gray-600">
                      {getMemberDetails(selectedMember)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClearMember}
                  className="text-gray-400 hover:text-red-500"
                  title="Remove selected member"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          {/* DESIGNATION DETAILS */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={BadgeCheck}
              title="Designation Details"
              description="Select the organizational level and corresponding designation."
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Organizational Level <span className="text-red-500">*</span>
                </label>

                <select
                  value={form.level}
                  onChange={(event) => handleLevelChange(event.target.value)}
                  className={inputClass}
                >
                  <option value="">Select organizational level</option>

                  {LEVELS.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Designation <span className="text-red-500">*</span>
                </label>

                <select
                  value={form.designation}
                  onChange={(event) =>
                    handleDesignationChange(event.target.value)
                  }
                  disabled={!form.level || designationsLoading}
                  className={inputClass}
                >
                  <option value="">
                    {designationsLoading
                      ? 'Loading designations...'
                      : !form.level
                        ? 'Select level first'
                        : 'Select designation'}
                  </option>

                  {designationList.map((designation) => (
                    <option key={designation._id} value={designation._id}>
                      {designation.name}
                      {designation.nameHi ? ` (${designation.nameHi})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {form.level &&
              !designationsLoading &&
              designationList.length === 0 && (
                <p className="mt-3 text-xs text-red-500">
                  No active designations found for this level.
                </p>
              )}

            {selectedDesignation && (
              <div className="mt-4 rounded-lg border border-orange-100 bg-orange-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500">
                      Selected Designation
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">
                      {selectedDesignation.name}
                    </p>

                    {selectedDesignation.nameHi && (
                      <p className="mt-1 text-xs text-gray-600">
                        {selectedDesignation.nameHi}
                      </p>
                    )}
                  </div>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                    Active Designation
                  </span>
                </div>

                {selectedDesignation.description && (
                  <p className="mt-3 border-t border-orange-100 pt-3 text-sm text-gray-600">
                    {selectedDesignation.description}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* LOCATION */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={MapPin}
              title="Organizational Location"
              description="Select the geographical location according to the organizational level."
            />

            {isNational ? (
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <div className="flex items-center gap-2 font-medium text-blue-800">
                  <MapPin size={17} />
                  National Level
                </div>

                <p className="mt-1 text-xs text-blue-600">
                  No state, district or local unit is required for
                  national-level designation.
                </p>
              </div>
            ) : !form.level ? (
              <div className="rounded-lg border border-dashed border-gray-300 p-5 text-center text-sm text-gray-500">
                Select organizational level first.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* STATE */}
                <div>
                  <label className={labelClass}>
                    State <span className="text-red-500">*</span>
                  </label>

                  <select
                    value={form.state}
                    onChange={(event) => handleStateChange(event.target.value)}
                    disabled={statesLoading}
                    className={inputClass}
                  >
                    <option value="">
                      {statesLoading ? 'Loading states...' : 'Select state'}
                    </option>

                    {stateList.map((state) => (
                      <option key={state._id} value={state._id}>
                        {getLocationName(state)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DISTRICT */}
                {needsDistrict && (
                  <div>
                    <label className={labelClass}>
                      District <span className="text-red-500">*</span>
                    </label>

                    <select
                      value={form.district}
                      onChange={(event) =>
                        updateForm('district', event.target.value)
                      }
                      disabled={!form.state || districtsLoading}
                      className={inputClass}
                    >
                      <option value="">
                        {!form.state
                          ? 'Select state first'
                          : districtsLoading
                            ? 'Loading districts...'
                            : 'Select district'}
                      </option>

                      {districtList.map((district) => (
                        <option key={district._id} value={district._id}>
                          {getLocationName(district)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* LOCAL UNIT NAME */}
                {isLocalLevel && (
                  <>
                    <div>
                      <label className={labelClass}>
                        {selectedLevelLabel} Name{' '}
                        <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="text"
                        value={form.localUnitName}
                        onChange={(event) =>
                          updateForm('localUnitName', event.target.value)
                        }
                        placeholder={`Enter ${selectedLevelLabel} name`}
                        className={inputClass}
                        maxLength={150}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Local Unit Code</label>

                      <input
                        type="text"
                        value={form.localUnitCode}
                        onChange={(event) =>
                          updateForm(
                            'localUnitCode',
                            event.target.value.toUpperCase()
                          )
                        }
                        placeholder="Enter unit code (optional)"
                        className={inputClass}
                        maxLength={100}
                      />
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* TENURE */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={CalendarDays}
              title="Allotment Period"
              description="Set the validity period for this designation."
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Start Date <span className="text-red-500">*</span>
                </label>

                <input
                  type="date"
                  value={form.startDate}
                  onChange={(event) => {
                    const startDate = event.target.value;

                    setForm((previous) => ({
                      ...previous,
                      startDate,
                      endDate:
                        previous.endDate && previous.endDate <= startDate
                          ? ''
                          : previous.endDate,
                    }));
                  }}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  End Date <span className="text-red-500">*</span>
                </label>

                <input
                  type="date"
                  value={form.endDate}
                  min={minimumEndDate}
                  onChange={(event) =>
                    updateForm('endDate', event.target.value)
                  }
                  className={inputClass}
                  required
                  disabled={!form.startDate}
                />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-500">
              The end date must be later than the start date.
            </p>
          </div>

          {/* APPOINTMENT DOCUMENT */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={FileText}
              title="Appointment Document"
              description="Optional document reference details."
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>Order Number</label>

                <input
                  type="text"
                  value={form.appointmentOrderNumber}
                  onChange={(event) =>
                    updateForm('appointmentOrderNumber', event.target.value)
                  }
                  placeholder="Enter order number"
                  className={inputClass}
                  maxLength={100}
                />
              </div>

              <div>
                <label className={labelClass}>Document URL</label>

                <div className="relative">
                  <LinkIcon
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="url"
                    value={form.appointmentOrderUrl}
                    onChange={(event) =>
                      updateForm('appointmentOrderUrl', event.target.value)
                    }
                    placeholder="https://example.com/document"
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* REMARKS */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={FileText}
              title="Additional Information"
              description="Optional remarks for this designation allotment."
            />

            <textarea
              rows={3}
              value={form.remarks}
              onChange={(event) => updateForm('remarks', event.target.value)}
              placeholder="Enter remarks..."
              className={inputClass}
              maxLength={1000}
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {form.remarks.length}/1000
            </p>
          </div>

          {/* ACTIONS */}
          <div className="flex flex-wrap justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <button
              type="button"
              onClick={resetForm}
              disabled={submitting}
              className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              <RotateCcw size={16} />
              Reset
            </button>

            <button
              type="submit"
              disabled={submitting || !selectedMember}
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Allotting...
                </>
              ) : (
                <>
                  <CheckCircle2 size={17} />
                  Allot Designation
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-5 xl:sticky xl:top-4">
          {/* SUMMARY */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={BadgeCheck}
              title="Allotment Summary"
              description="Review the selected information."
            />

            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500">Selected Member</p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {selectedMember
                    ? getMemberName(selectedMember)
                    : 'Not selected'}
                </p>

                {selectedMember && (
                  <p className="mt-1 text-xs text-gray-500">
                    {getMemberDetails(selectedMember)}
                  </p>
                )}
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500">Designation</p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {selectedDesignation?.name || 'Not selected'}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500">Organizational Level</p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {selectedLevelLabel || 'Not selected'}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500">Location</p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {locationSummary()}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500">Allotment Period</p>

                <p className="mt-1 text-sm font-medium text-gray-800">
                  {form.startDate || 'Start date'} –{' '}
                  {form.endDate || 'End date'}
                </p>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500">Initial Status</p>

                <span className="mt-2 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>

          {/* INFORMATION */}
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <div className="flex items-center gap-2 text-blue-800">
              <ShieldCheck size={18} />

              <h3 className="font-semibold">Important Information</h3>
            </div>

            <ul className="mt-3 space-y-2 text-xs text-blue-700">
              <li>• Only existing members can receive a designation.</li>

              <li>
                • Designations are loaded according to organizational level.
              </li>

              <li>• Location fields depend on the selected level.</li>

              <li>• Start date and end date are mandatory.</li>

              <li>
                • New allotments are created with ACTIVE status by default.
              </li>

              <li>• The authenticated admin is recorded by the backend.</li>
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AssignDesignationPage;
