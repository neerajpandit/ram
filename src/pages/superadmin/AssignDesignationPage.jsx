import { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
  UserRound,
  UserPlus,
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
  Phone,
  Mail,
  Lock,
  Building2,
  Users,
} from 'lucide-react';

import { fetchMemberList } from '../../redux/apis/member';
import { fetchStateList, fetchDistrictList } from '../../redux/apis/stateDist';
import { fetchDesignationsByLevel } from '../../redux/apis/designation';
import { createPositionAssignment } from '../../redux/apis/positionAssignment';

// Add this thunk in your Prakoshth Redux API file.
import { fetchPrakoshthList } from '../../redux/apis/prakoshth';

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
  memberType: 'EXISTING',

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

const INITIAL_NEW_MEMBER = {
  name: '',
  phoneNumber: '',
  email: '',
  password: '',
  fatherOrHusbandName: '',
  age: '',
  address: '',
  pinCode: '',
  prakoshth: '',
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

const extractList = (response, key) => {
  const data = response?.data ?? response?.payload?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];

  return [];
};

const getResponseData = (result) => {
  if (result?.error) {
    throw new Error(
      result.payload?.message || result.error?.message || 'Request failed'
    );
  }

  return result?.payload ?? result;
};

// --------------------------------------------------
// SECTION HEADER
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
// INPUT FIELD
// --------------------------------------------------

const FormField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  required = false,
  icon: Icon,
  maxLength,
  min,
  disabled = false,
  autoComplete,
}) => (
  <div>
    <label htmlFor={name} className={labelClass}>
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>

    <div className="relative">
      {Icon && (
        <Icon
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
      )}

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        min={min}
        disabled={disabled}
        autoComplete={autoComplete}
        className={`${inputClass} ${Icon ? 'pl-9' : ''}`}
      />
    </div>
  </div>
);

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

const AssignDesignationPage = () => {
  const dispatch = useDispatch();

  const [form, setForm] = useState(INITIAL_FORM);
  const [newMember, setNewMember] = useState(INITIAL_NEW_MEMBER);

  // Existing member
  const [memberSearch, setMemberSearch] = useState('');
  const [memberList, setMemberList] = useState([]);
  const [selectedMember, setSelectedMember] = useState(null);
  const [memberDropdownOpen, setMemberDropdownOpen] = useState(false);
  const [membersLoading, setMembersLoading] = useState(false);

  // Designations
  const [designationList, setDesignationList] = useState([]);
  const [selectedDesignation, setSelectedDesignation] = useState(null);
  const [designationsLoading, setDesignationsLoading] = useState(false);

  // Location dropdowns
  const [stateList, setStateList] = useState([]);
  const [districtList, setDistrictList] = useState([]);
  const [statesLoading, setStatesLoading] = useState(false);
  const [districtsLoading, setDistrictsLoading] = useState(false);

  // Prakoshth dropdown
  const [prakoshthList, setPrakoshthList] = useState([]);
  const [prakoshthLoading, setPrakoshthLoading] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  // --------------------------------------------------
  // DERIVED VALUES
  // --------------------------------------------------

  const isExistingMember = form.memberType === 'EXISTING';
  const isNewMember = form.memberType === 'NEW';

  const isNational = form.level === 'NATIONAL';
  const isState = form.level === 'STATE';

  const isLocalLevel = [
    'NAGAR_NIKAY',
    'BLOCK',
    'GRAM_PANCHAYAT',
    'TEHSIL',
  ].includes(form.level);

  const needsDistrict = form.level === 'DISTRICT' || isLocalLevel;

  const selectedLevelLabel = useMemo(
    () => LEVELS.find((item) => item.value === form.level)?.label || '',
    [form.level]
  );

  const selectedState = stateList.find((item) => item._id === form.state);

  const selectedDistrict = districtList.find(
    (item) => item._id === form.district
  );

  const selectedPrakoshth = prakoshthList.find(
    (item) => item._id === newMember.prakoshth
  );

  const minimumEndDate = form.startDate || undefined;

  // --------------------------------------------------
  // FORM HELPERS
  // --------------------------------------------------

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateNewMember = (field, value) => {
    setNewMember((previous) => ({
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

        const result = await dispatch(fetchStateList({ limit: 100 }));

        const response = getResponseData(result);

        if (!active) return;

        if (response?.success) {
          setStateList(extractList(response, 'states'));
        } else {
          toast.error(response?.message || 'Unable to load states');
        }
      } catch (error) {
        if (active) {
          console.error('State loading error:', error);
          toast.error(error.message || 'Unable to load states');
        }
      } finally {
        if (active) setStatesLoading(false);
      }
    };

    loadStates();

    return () => {
      active = false;
    };
  }, [dispatch]);

  // --------------------------------------------------
  // LOAD PRAKOSHTH
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadPrakoshth = async () => {
      try {
        setPrakoshthLoading(true);

        const result = await dispatch(
          fetchPrakoshthList({ limit: 100, status: true })
        );

        const response = getResponseData(result);

        if (!active) return;

        if (response?.success) {
          setPrakoshthList(extractList(response, 'prakoshths'));
        } else {
          toast.error(response?.message || 'Unable to load Prakoshth');
        }
      } catch (error) {
        if (active) {
          console.error('Prakoshth loading error:', error);
          toast.error(error.message || 'Unable to load Prakoshth');
        }
      } finally {
        if (active) setPrakoshthLoading(false);
      }
    };

    loadPrakoshth();

    return () => {
      active = false;
    };
  }, [dispatch]);

  // --------------------------------------------------
  // SEARCH EXISTING MEMBERS
  // --------------------------------------------------

  useEffect(() => {
    if (!isExistingMember) {
      setMemberList([]);
      setMembersLoading(false);
      return;
    }

    let active = true;

    const timer = setTimeout(async () => {
      try {
        setMembersLoading(true);

        const result = await dispatch(
          fetchMemberList({
            search: memberSearch.trim(),
            page: 1,
            limit: 20,
            sortBy: 'createdAt',
            sortOrder: '-1',
          })
        );

        const response = getResponseData(result);

        if (!active) return;

        if (response?.success) {
          setMemberList(extractList(response, 'members'));
        } else {
          setMemberList([]);
        }
      } catch (error) {
        if (active) {
          console.error('Member search error:', error);
          setMemberList([]);
        }
      } finally {
        if (active) setMembersLoading(false);
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [dispatch, memberSearch, isExistingMember]);

  // --------------------------------------------------
  // LOAD DESIGNATIONS BY LEVEL
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadDesignations = async () => {
      setDesignationList([]);
      setSelectedDesignation(null);
      updateForm('designation', '');

      if (!form.level) return;

      try {
        setDesignationsLoading(true);

        const result = await dispatch(fetchDesignationsByLevel(form.level));

        const response = getResponseData(result);

        if (!active) return;

        if (response?.success) {
          setDesignationList(extractList(response, 'designations'));
        } else {
          toast.error(response?.message || 'Unable to load designations');
        }
      } catch (error) {
        if (active) {
          console.error('Designation loading error:', error);
          toast.error(error.message || 'Unable to load designations');
        }
      } finally {
        if (active) setDesignationsLoading(false);
      }
    };

    loadDesignations();

    return () => {
      active = false;
    };
  }, [dispatch, form.level]);

  // --------------------------------------------------
  // LOAD DISTRICTS BY ADMIN-SELECTED STATE
  // --------------------------------------------------

  useEffect(() => {
    let active = true;

    const loadDistricts = async () => {
      setDistrictList([]);

      if (!form.state || !needsDistrict) return;

      try {
        setDistrictsLoading(true);

        const result = await dispatch(
          fetchDistrictList({
            state: form.state,
            limit: 100,
          })
        );

        const response = getResponseData(result);

        if (!active) return;

        if (response?.success) {
          setDistrictList(extractList(response, 'districts'));
        } else {
          toast.error(response?.message || 'Unable to load districts');
        }
      } catch (error) {
        if (active) {
          console.error('District loading error:', error);
          toast.error(error.message || 'Unable to load districts');
        }
      } finally {
        if (active) setDistrictsLoading(false);
      }
    };

    loadDistricts();

    return () => {
      active = false;
    };
  }, [dispatch, form.state, needsDistrict]);

  // --------------------------------------------------
  // MEMBER TYPE
  // --------------------------------------------------

  const handleMemberTypeChange = (type) => {
    setForm((previous) => ({
      ...previous,
      memberType: type,
      member: '',
    }));

    setSelectedMember(null);
    setMemberSearch('');
    setMemberDropdownOpen(false);

    setNewMember(INITIAL_NEW_MEMBER);
  };

  // --------------------------------------------------
  // EXISTING MEMBER SELECTION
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
  // LOCATION SELECTION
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
  // VALIDATION
  // --------------------------------------------------

  const validateNewMember = () => {
    if (!newMember.name.trim()) {
      toast.error('Member name is required');
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(newMember.phoneNumber.trim())) {
      toast.error('Enter a valid 10-digit Indian mobile number');
      return false;
    }

    if (
      newMember.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newMember.email.trim())
    ) {
      toast.error('Enter a valid email address');
      return false;
    }

    if (newMember.password.length < 8) {
      toast.error('Temporary password must be at least 8 characters');
      return false;
    }

    if (newMember.age) {
      const age = Number(newMember.age);

      if (!Number.isInteger(age) || age < 18 || age > 120) {
        toast.error('Enter a valid age between 18 and 120');
        return false;
      }
    }

    if (newMember.pinCode && !/^[1-9]\d{5}$/.test(newMember.pinCode.trim())) {
      toast.error('Enter a valid PIN code');
      return false;
    }

    return true;
  };

  const validateDates = () => {
    if (!form.startDate || !form.endDate) {
      toast.error('Start date and end date are required');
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

  const validateForm = () => {
    if (isExistingMember) {
      if (!selectedMember || !form.member) {
        toast.error('Please select an existing member');
        return false;
      }
    }

    if (isNewMember && !validateNewMember()) {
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
      toast.error('Please select organizational state');
      return false;
    }

    if (needsDistrict && !form.district) {
      toast.error('Please select organizational district');
      return false;
    }

    if (isLocalLevel && !form.localUnitName.trim()) {
      toast.error('Please enter local unit name');
      return false;
    }

    if (!validateDates()) return false;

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
  // BUILD BACKEND LOCATION
  // --------------------------------------------------

  const buildLocation = () => {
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

    return location;
  };

  // --------------------------------------------------
  // BUILD BACKEND PAYLOAD
  // --------------------------------------------------

  const buildPayload = () => {
    const commonPayload = {
      designation: form.designation,
      level: form.level,
      location: buildLocation(),

      startDate: form.startDate,
      endDate: form.endDate,

      appointmentOrderNumber: form.appointmentOrderNumber.trim() || null,

      appointmentOrderUrl: form.appointmentOrderUrl.trim() || null,

      remarks: form.remarks.trim() || null,
    };

    if (isExistingMember) {
      return {
        ...commonPayload,
        memberType: 'EXISTING',
        member: form.member,
      };
    }

    return {
      ...commonPayload,
      memberType: 'NEW',
      newMember: {
        name: newMember.name.trim(),
        phoneNumber: newMember.phoneNumber.trim(),
        email: newMember.email.trim() || undefined,
        password: newMember.password,

        fatherOrHusbandName: newMember.fatherOrHusbandName.trim() || undefined,

        age: newMember.age ? Number(newMember.age) : undefined,

        address: newMember.address.trim() || undefined,
        pinCode: newMember.pinCode.trim() || undefined,

        prakoshth: newMember.prakoshth || undefined,
      },
    };
  };

  // --------------------------------------------------
  // SUBMIT
  // --------------------------------------------------

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting || !validateForm()) return;

    try {
      setSubmitting(true);

      const payload = buildPayload();

      const result = await dispatch(createPositionAssignment(payload));

      const response = getResponseData(result);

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
  // RESET
  // --------------------------------------------------

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setNewMember(INITIAL_NEW_MEMBER);

    setSelectedMember(null);
    setMemberSearch('');
    setMemberList([]);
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

  const displayMemberName = isExistingMember
    ? selectedMember
      ? getMemberName(selectedMember)
      : 'Not selected'
    : newMember.name || 'New member';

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
            Assign organizational positions to existing or new members.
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
          {/* MEMBER TYPE */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={Users}
              title="Member Type"
              description="Choose whether to assign a position to an existing member or create a new member."
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => handleMemberTypeChange('EXISTING')}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  isExistingMember
                    ? 'border-primary bg-orange-50 ring-1 ring-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div
                  className={`rounded-lg p-2 ${
                    isExistingMember
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <UserRound size={21} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800">Existing Member</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Select an already registered member.
                  </p>
                </div>

                {isExistingMember && (
                  <CheckCircle2
                    size={18}
                    className="ml-auto shrink-0 text-primary"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleMemberTypeChange('NEW')}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  isNewMember
                    ? 'border-primary bg-orange-50 ring-1 ring-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div
                  className={`rounded-lg p-2 ${
                    isNewMember
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <UserPlus size={21} />
                </div>

                <div>
                  <p className="font-semibold text-gray-800">
                    Create New Member
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Create a member account and assign a position.
                  </p>
                </div>

                {isNewMember && (
                  <CheckCircle2
                    size={18}
                    className="ml-auto shrink-0 text-primary"
                  />
                )}
              </button>
            </div>
          </div>

          {/* EXISTING MEMBER SEARCH */}
          {isExistingMember && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <SectionHeader
                icon={UserRound}
                title="Select Existing Member"
                description="Search by member name, phone number or application number."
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
                      memberList.map((item) => (
                        <button
                          type="button"
                          key={item._id}
                          onClick={() => handleSelectMember(item)}
                          className="flex w-full items-center gap-3 border-b border-gray-100 px-4 py-3 text-left transition hover:bg-orange-50"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-primary">
                            <UserRound size={18} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-gray-800">
                              {getMemberName(item)}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              {getMemberDetails(item) || 'Registered member'}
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
          )}

          {/* NEW MEMBER DETAILS */}
          {isNewMember && (
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <SectionHeader
                icon={UserPlus}
                title="New Member Details"
                description="Enter the new member's personal and account information."
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  label="Full Name"
                  name="new-name"
                  value={newMember.name}
                  onChange={(e) => updateNewMember('name', e.target.value)}
                  placeholder="Enter full name"
                  icon={UserRound}
                  required
                  maxLength={100}
                />

                <FormField
                  label="Phone Number"
                  name="new-phone"
                  value={newMember.phoneNumber}
                  onChange={(e) =>
                    updateNewMember(
                      'phoneNumber',
                      e.target.value.replace(/\D/g, '').slice(0, 10)
                    )
                  }
                  placeholder="10-digit mobile number"
                  icon={Phone}
                  required
                  maxLength={10}
                />

                <FormField
                  label="Email Address"
                  name="new-email"
                  value={newMember.email}
                  onChange={(e) => updateNewMember('email', e.target.value)}
                  placeholder="Enter email address"
                  icon={Mail}
                  type="email"
                />

                <FormField
                  label="Temporary Password"
                  name="new-password"
                  value={newMember.password}
                  onChange={(e) => updateNewMember('password', e.target.value)}
                  placeholder="Minimum 8 characters"
                  icon={Lock}
                  type="password"
                  required
                  autoComplete="new-password"
                />

                <FormField
                  label="Father / Husband Name"
                  name="new-father"
                  value={newMember.fatherOrHusbandName}
                  onChange={(e) =>
                    updateNewMember('fatherOrHusbandName', e.target.value)
                  }
                  placeholder="Enter father or husband name"
                  icon={UserRound}
                />

                <FormField
                  label="Age"
                  name="new-age"
                  value={newMember.age}
                  onChange={(e) =>
                    updateNewMember(
                      'age',
                      e.target.value.replace(/\D/g, '').slice(0, 3)
                    )
                  }
                  placeholder="Enter age"
                  type="number"
                  min={18}
                />

                <FormField
                  label="PIN Code"
                  name="new-pin"
                  value={newMember.pinCode}
                  onChange={(e) =>
                    updateNewMember(
                      'pinCode',
                      e.target.value.replace(/\D/g, '').slice(0, 6)
                    )
                  }
                  placeholder="6-digit PIN code"
                  maxLength={6}
                />

                <div>
                  <label className={labelClass}>Prakoshth</label>

                  <select
                    value={newMember.prakoshth}
                    onChange={(e) =>
                      updateNewMember('prakoshth', e.target.value)
                    }
                    disabled={prakoshthLoading}
                    className={inputClass}
                  >
                    <option value="">
                      {prakoshthLoading
                        ? 'Loading Prakoshth...'
                        : 'Select Prakoshth'}
                    </option>

                    {prakoshthList.map((item) => (
                      <option key={item._id} value={item._id}>
                        {item.nameEn}
                        {item.nameHi ? ` (${item.nameHi})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Residential Address</label>

                  <textarea
                    rows={3}
                    value={newMember.address}
                    onChange={(e) => updateNewMember('address', e.target.value)}
                    placeholder="Enter member's residential address"
                    className={inputClass}
                    maxLength={500}
                  />
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs leading-5 text-blue-700">
                <ShieldCheck size={15} className="mr-1 inline" />
                The new member's account will automatically receive role 2. The
                organizational location below is selected separately by the
                admin.
              </div>
            </div>
          )}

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
                  onChange={(e) => handleLevelChange(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Select organizational level</option>

                  {LEVELS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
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
                  onChange={(e) => handleDesignationChange(e.target.value)}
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

                  {designationList.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                      {item.nameHi ? ` (${item.nameHi})` : ''}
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

          {/* ORGANIZATIONAL LOCATION */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <SectionHeader
              icon={MapPin}
              title="Organizational Location"
              description="The admin selects where this designation will be assigned. Member residential location is not used."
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
                <div>
                  <label className={labelClass}>
                    State <span className="text-red-500">*</span>
                  </label>

                  <select
                    value={form.state}
                    onChange={(e) => handleStateChange(e.target.value)}
                    disabled={statesLoading}
                    className={inputClass}
                  >
                    <option value="">
                      {statesLoading ? 'Loading states...' : 'Select state'}
                    </option>

                    {stateList.map((item) => (
                      <option key={item._id} value={item._id}>
                        {getLocationName(item)}
                      </option>
                    ))}
                  </select>
                </div>

                {needsDistrict && (
                  <div>
                    <label className={labelClass}>
                      District <span className="text-red-500">*</span>
                    </label>

                    <select
                      value={form.district}
                      onChange={(e) => updateForm('district', e.target.value)}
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

                      {districtList.map((item) => (
                        <option key={item._id} value={item._id}>
                          {getLocationName(item)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {isLocalLevel && (
                  <>
                    <FormField
                      label={`${selectedLevelLabel} Name`}
                      name="localUnitName"
                      value={form.localUnitName}
                      onChange={(e) =>
                        updateForm('localUnitName', e.target.value)
                      }
                      placeholder={`Enter ${selectedLevelLabel} name`}
                      required
                      maxLength={150}
                    />

                    <FormField
                      label="Local Unit Code"
                      name="localUnitCode"
                      value={form.localUnitCode}
                      onChange={(e) =>
                        updateForm(
                          'localUnitCode',
                          e.target.value.toUpperCase()
                        )
                      }
                      placeholder="Enter unit code (optional)"
                      maxLength={100}
                    />
                  </>
                )}
              </div>
            )}

            <div className="mt-4 rounded-lg border border-orange-100 bg-orange-50 p-3 text-xs leading-5 text-orange-800">
              <MapPin size={15} className="mr-1 inline" />
              This location is the organizational assignment location. It does
              not change the member's residential address or registered
              district.
            </div>
          </div>

          {/* APPOINTMENT PERIOD */}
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
                  onChange={(e) => {
                    const startDate = e.target.value;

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
                  onChange={(e) => updateForm('endDate', e.target.value)}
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
              <FormField
                label="Order Number"
                name="appointmentOrderNumber"
                value={form.appointmentOrderNumber}
                onChange={(e) =>
                  updateForm('appointmentOrderNumber', e.target.value)
                }
                placeholder="Enter order number"
                maxLength={100}
              />

              <FormField
                label="Document URL"
                name="appointmentOrderUrl"
                value={form.appointmentOrderUrl}
                onChange={(e) =>
                  updateForm('appointmentOrderUrl', e.target.value)
                }
                placeholder="https://example.com/document"
                icon={LinkIcon}
                type="url"
              />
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
              onChange={(e) => updateForm('remarks', e.target.value)}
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
              disabled={submitting}
              className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Creating Assignment...
                </>
              ) : (
                <>
                  <CheckCircle2 size={17} />
                  {isNewMember ? 'Create Member & Assign' : 'Allot Designation'}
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
                <p className="text-xs text-gray-500">Member Type</p>

                <span className="mt-1 inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-primary">
                  {isNewMember ? 'NEW MEMBER' : 'EXISTING MEMBER'}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500">Member</p>

                <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                  {displayMemberName}
                </p>

                {isExistingMember && selectedMember && (
                  <p className="mt-1 text-xs text-gray-500">
                    {getMemberDetails(selectedMember)}
                  </p>
                )}

                {isNewMember && newMember.phoneNumber && (
                  <p className="mt-1 text-xs text-gray-500">
                    {newMember.phoneNumber}
                  </p>
                )}
              </div>

              {isNewMember && selectedPrakoshth && (
                <div className="border-t border-gray-100 pt-3">
                  <p className="text-xs text-gray-500">Prakoshth</p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedPrakoshth.nameEn}
                  </p>
                </div>
              )}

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
                <p className="text-xs text-gray-500">Organizational Location</p>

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

            <ul className="mt-3 space-y-2 text-xs leading-5 text-blue-700">
              <li>• Existing members use their registered account.</li>
              <li>• New members receive an account with role 2.</li>
              <li>• New member password is entered as a temporary password.</li>
              <li>
                • Designations are loaded according to organizational level.
              </li>
              <li>
                • Admin selects the organizational location in both cases.
              </li>
              <li>• Residential location is never used for assignment.</li>
              <li>• Appointment dates are mandatory.</li>
              <li>• The authenticated admin is recorded by the backend.</li>
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AssignDesignationPage;
