import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';

import {
  Download,
  Share2,
  Flag,
  CheckCircle2,
  LoaderCircle,
  ShieldCheck,
  Users,
  Sparkles,
  UserRound,
  MapPin,
  Layers,
  Search,
  ChevronDown,
  Upload,
  X,
  FileText,
  LockKeyhole,
  RefreshCw,
} from 'lucide-react';

import Navbar from './components/Navbar';

import { fetchStateList, fetchDistrictList } from '../../redux/apis/stateDist';

import { fetchPrakoshthList } from '../../redux/apis/prakoshth';

import { addMember, downloadMemberForm } from '../../redux/apis/member';
import { useTranslation } from '../../i18n/useTranslation';

const getTodayDate = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000).toISOString().split('T')[0];
};

const initialValues = {
  fullName: '',
  phoneNumber: '',
  password: '',
  fatherOrHusbandName: '',
  address: '',
  pinCode: '',
  state: '',
  district: '',
  prakoshth: '',
  location: '',
  formDate: '',
  declarence: '',
  ref_code: '',
  avatar: null,
  acceptedDeclaration1: false,
  acceptedDeclaration2: false,
};

const InputWrapper = ({ label, required = false, children, fullName }) => (
  <div className="min-w-0 space-y-1.5">
    <label className="ml-1 block text-xs font-bold text-gray-600">
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>

    {children}

    {fullName && (
      <ErrorMessage
        name={fullName}
        component="p"
        className="ml-1 text-xs font-medium text-red-500"
      />
    )}
  </div>
);

const SectionHeading = ({ icon: Icon, title, description }) => (
  <div className="mb-4 flex items-start gap-2.5">
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF7700]">
      <Icon size={17} />
    </div>

    <div>
      <h3 className="text-base font-bold text-[#631919]">{title}</h3>
      <p className="mt-0.5 text-[11px] text-gray-500">{description}</p>
    </div>
  </div>
);

const JoinMemberForm = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const validationSchema = useMemo(
    () =>
      Yup.object({
        fullName: Yup.string()
          .trim()
          .required(t('validation.fullNameRequired')),
        phoneNumber: Yup.string()
          .matches(/^[6-9]\d{9}$/, t('validation.phoneInvalid10'))
          .required(t('validation.phoneRequired')),
        password: Yup.string()
          .min(8, t('validation.passwordMin8'))
          .required(t('validation.passwordRequired')),
        fatherOrHusbandName: Yup.string()
          .trim()
          .required(t('validation.fatherNameRequired')),
        address: Yup.string().trim().required(t('validation.addressRequired')),
        pinCode: Yup.string()
          .matches(/^[1-9]\d{5}$/, t('validation.pinInvalid6'))
          .required(t('validation.pinRequired')),
        state: Yup.string().required(t('validation.stateRequired')),
        district: Yup.string().required(t('validation.districtRequired')),
        prakoshth: Yup.string().required(t('validation.prakoshthRequired')),
        declarence: Yup.string().required(t('validation.declarationsRequired')),
        acceptedDeclaration1: Yup.boolean().oneOf(
          [true],
          t('validation.declaration1Required')
        ),
        acceptedDeclaration2: Yup.boolean().oneOf(
          [true],
          t('validation.declaration2Required')
        ),
      }),
    [t]
  );
  const dropdownRef = useRef(null);

  const [stateList, setStateList] = useState([]);
  const [districtList, setDistrictList] = useState([]);
  const [prakoshthList, setPrakoshthList] = useState([]);

  const [statesLoading, setStatesLoading] = useState(true);
  const [districtsLoading, setDistrictsLoading] = useState(false);
  const [prakoshthLoading, setPrakoshthLoading] = useState(true);

  const [prakoshthError, setPrakoshthError] = useState('');

  const [prakoshthSearch, setPrakoshthSearch] = useState('');
  const [prakoshthOpen, setPrakoshthOpen] = useState(false);

  const [avatarPreview, setAvatarPreview] = useState('');

  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submittedMemberId, setSubmittedMemberId] = useState(null);

  const [downloading, setDownloading] = useState(false);

  // Load states
  useEffect(() => {
    let active = true;

    const loadStates = async () => {
      try {
        setStatesLoading(true);

        const response = await dispatch(fetchStateList({ limit: 100 }));

        if (!active) return;

        if (response?.success) {
          setStateList(response.data || []);
        } else {
          toast.error(response?.message || t('toast.loadStatesFailed'));
        }
      } catch (error) {
        if (active) {
          console.error(error);
          toast.error(t('toast.unableLoadStates'));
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

  // Load Prakoshth list
  const loadPrakoshths = async () => {
    try {
      setPrakoshthLoading(true);
      setPrakoshthError('');

      const response = await dispatch(
        fetchPrakoshthList({ page: 1, limit: 100 })
      );

      if (!response?.success) {
        throw new Error(response?.message || t('toast.loadPrakoshthFailed'));
      }

      const list = response?.data?.prakoshths || [];

      setPrakoshthList(list.filter((item) => item.status));
    } catch (error) {
      console.error(error);
      setPrakoshthError(error?.message || t('memberStep2.loadError'));
    } finally {
      setPrakoshthLoading(false);
    }
  };

  useEffect(() => {
    loadPrakoshths();
  }, []);

  // Close Prakoshth dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setPrakoshthOpen(false);
        setPrakoshthSearch('');
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const filteredPrakoshths = useMemo(() => {
    const query = prakoshthSearch.trim().toLowerCase();

    if (!query) return prakoshthList;

    return prakoshthList.filter((item) =>
      `${item.nameEn || ''} ${item.nameHi || ''}`.toLowerCase().includes(query)
    );
  }, [prakoshthList, prakoshthSearch]);

  // State change and district fetching are handled in Formik below.
  const loadDistricts = async (stateId, setFieldValue) => {
    setDistrictList([]);
    setFieldValue('district', '', false);

    if (!stateId) {
      setDistrictsLoading(false);
      return;
    }

    try {
      setDistrictsLoading(true);

      const response = await dispatch(
        fetchDistrictList({
          state: stateId,
          limit: 100,
        })
      );

      if (response?.success) {
        setDistrictList(response.data || []);
      } else {
        toast.error(response?.message || 'Failed to load districts');
      }
    } catch (error) {
      console.error(error);
      toast.error(t('toast.unableLoadDistricts'));
    } finally {
      setDistrictsLoading(false);
    }
  };

  const handleAvatarChange = (event, setFieldValue) => {
    const file = event.currentTarget.files?.[0];

    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      toast.error(t('join.imageTypeError'));
      event.currentTarget.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error(t('join.imageSizeError'));
      event.currentTarget.value = '';
      return;
    }

    setFieldValue('avatar', file);
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      if (!values.acceptedDeclaration1 || !values.acceptedDeclaration2) {
        toast.error(t('join.acceptBoth'));
        return;
      }

      const formData = new FormData();

      const fields = [
        'fullName',
        'phoneNumber',
        'password',
        'fatherOrHusbandName',
        'address',
        'pinCode',
        'state',
        'district',
        'prakoshth',
        'location',
        'declarence',
        'ref_code',
      ];

      fields.forEach((field) => {
        const value = values[field];

        if (value !== undefined && value !== null && value !== '') {
          formData.append(field, String(value).trim());
        }
      });

      formData.append('formDate', getTodayDate());

      if (values.avatar instanceof File) {
        formData.append('avatar', values.avatar, values.avatar.name);
      }

      const response = await dispatch(addMember(formData));

      if (!response?.success) {
        throw new Error(response?.message || 'Member registration failed');
      }

      setSubmittedName(values.fullName);

      setSubmittedMemberId(
        response.data?._id || response.data?.member?._id || null
      );

      setShowSuccess(true);

      resetForm();

      setAvatarPreview('');
      setDistrictList([]);

      toast.success(t('join.successMessage'));
    } catch (error) {
      console.error('Member registration error:', error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Submission failed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownload = async () => {
    if (!submittedMemberId) {
      toast.error(t('join.applicationIdMissing'));
      return;
    }

    try {
      setDownloading(true);
      await dispatch(downloadMemberForm(submittedMemberId));
    } catch (error) {
      console.error(error);
      toast.error(t('join.downloadFailed'));
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    if (!navigator.share) {
      toast.error(t('join.shareUnsupported'));
      return;
    }

    try {
      await navigator.share({
        title: 'Join Rashtriya Adhikar Morcha',
        text: 'Apply for membership with Rashtriya Adhikar Morcha.',
        url: window.location.href,
      });
    } catch (error) {
      if (error.name !== 'AbortError') {
        toast.error(t('join.shareFailed'));
      }
    }
  };

  const handleDeclaration = (first, second, setFieldValue, setFieldTouched) => {
    setFieldValue('acceptedDeclaration1', first);
    setFieldValue('acceptedDeclaration2', second);

    const declarationText =
      first && second
        ? `${t('join.declaration1')}\n\n${t('join.declaration2')}`
        : '';

    setFieldValue('declarence', declarationText);
    setFieldTouched('declarence', true, false);
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans">
      <Navbar />

      <main className="px-4 pb-8 pt-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* PAGE HEADER */}
          <div className="mb-5 text-center">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#D76A23] shadow-sm">
              <Flag size={15} />
              {t('join.badge')}
            </div>

            <h1 className="text-2xl font-black tracking-tight text-[#631919] sm:text-3xl lg:text-4xl">
              {t('join.title')}
            </h1>

            <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-gray-500 sm:text-sm">
              {t('join.subtitle')}
            </p>
          </div>

          {/* FORM CARD */}
          <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-[0_15px_60px_rgba(99,25,25,0.07)]">
            <div className="h-1.5 bg-gradient-to-r from-[#631919] via-[#FF7700] to-[#F7B34D]" />

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                isSubmitting,
                setFieldValue,
                setFieldTouched,
                validateForm,
                setTouched,
              }) => {
                const selectedPrakoshth = prakoshthList.find(
                  (item) => item._id === values.prakoshth
                );

                const phoneValid = /^[6-9]\d{9}$/.test(
                  values.phoneNumber || ''
                );

                const pinValid = /^[1-9]\d{5}$/.test(values.pinCode || '');

                const handleStateChange = (event) => {
                  const stateId = event.target.value;

                  setFieldValue('state', stateId);
                  setFieldTouched('state', true, false);

                  loadDistricts(stateId, setFieldValue);
                };

                const updateDeclaration = (first, second) => {
                  handleDeclaration(
                    first,
                    second,
                    setFieldValue,
                    setFieldTouched
                  );
                };

                return (
                  <Form className="p-4 sm:p-6 lg:p-8">
                    {/* PERSONAL INFORMATION */}
                    <section className="mb-6">
                      <SectionHeading
                        icon={UserRound}
                        title={t('join.personalInfo')}
                        description={t('join.personalInfoDesc')}
                      />

                      <div className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2">
                        <InputWrapper
                          label={t('join.labels.fullName')}
                          required
                        >
                          <Field
                            name="fullName"
                            type="text"
                            placeholder={t('editProfile.placeholders.fullName')}
                            autoComplete="fullName"
                            className="custom-input"
                            onChange={(event) => {
                              const value = event.target.value
                                .replace(/[^a-zA-Z\s]/g, '') // Sirf A-Z, a-z aur spaces allow karega
                                .replace(/^\s+/, ''); // Shuruat mein extra space nahi aane dega
                              setFieldValue('fullName', value);
                            }}
                          />
                        </InputWrapper>

                        <InputWrapper label={t('join.labels.phone')} required>
                          <input
                            name="phoneNumber"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            value={values.phoneNumber}
                            onChange={(event) => {
                              const value = event.target.value
                                .replace(/\D/g, '')
                                .replace(/^[0-5]+/, '')
                                .slice(0, 10);

                              setFieldValue('phoneNumber', value);
                            }}
                            onBlur={() => setFieldTouched('phoneNumber', true)}
                            placeholder={t('editProfile.placeholders.phone')}
                            className="custom-input"
                          />

                          {touched.phoneNumber &&
                            values.phoneNumber &&
                            !phoneValid && (
                              <p className="text-xs text-red-500">
                                Enter a valid 10-digit mobile number.
                              </p>
                            )}
                        </InputWrapper>

                        <InputWrapper
                          label={t('join.labels.fatherName')}
                          required
                        >
                          <Field
                            name="fatherOrHusbandName"
                            type="text"
                            placeholder={t(
                              'memberStep1.placeholders.fatherName'
                            )}
                            className="custom-input"
                            onChange={(event) => {
                              const value = event.target.value
                                .replace(/[^a-zA-Z\s]/g, '') // Sirf A-Z, a-z aur spaces allow karega
                                .replace(/^\s+/, ''); // Shuruat mein extra space nahi aane dega
                              setFieldValue('fatherOrHusbandName', value);
                            }}
                          />
                        </InputWrapper>

                        <InputWrapper
                          label={t('join.labels.password')}
                          required
                        >
                          <Field
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            placeholder={t('memberStep1.placeholders.password')}
                            className="custom-input"
                          />
                          <small
                            style={{
                              display: 'block',
                              marginTop: '4px',
                              color: '#666',
                              fontSize: '12px',
                            }}
                          >
                            Must be at least 8 characters with 1 letter, 1
                            number, and 1 special character (@, #, $, !). / कम से
                            कम 8 अक्षर, 1 संख्या और 1 विशेष चिह्न (@, #, $) आवश्यक है।
                          </small>
                        </InputWrapper>

                        {/* PHOTO UPLOAD */}
                        <div>
                          <label className="mb-1.5 ml-1 block text-xs font-bold text-gray-600">
                            {t('join.labels.photo')}
                          </label>

                          <label
                            htmlFor="member-avatar-input"
                            className="flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-dashed border-orange-300 bg-orange-50/40 px-3 py-2 transition hover:bg-orange-50"
                          >
                            <Upload
                              size={18}
                              className="shrink-0 text-[#FF7700]"
                            />

                            <span className="min-w-0 truncate text-sm text-gray-600">
                              {values.avatar?.name || t('join.choosePhoto')}
                            </span>

                            <input
                              id="member-avatar-input"
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              className="hidden"
                              onChange={(event) => {
                                handleAvatarChange(event, setFieldValue);

                                const file = event.currentTarget.files?.[0];

                                if (
                                  file &&
                                  [
                                    'image/jpeg',
                                    'image/png',
                                    'image/webp',
                                  ].includes(file.type) &&
                                  file.size <= 5 * 1024 * 1024
                                ) {
                                  const url = URL.createObjectURL(file);

                                  setAvatarPreview((previous) => {
                                    if (previous) {
                                      URL.revokeObjectURL(previous);
                                    }

                                    return url;
                                  });
                                }
                              }}
                            />
                          </label>

                          <p className="mt-1 text-[10px] text-gray-400">
                            {t('memberStep1.imageFormatHint')}
                          </p>

                          {avatarPreview && (
                            <div className="mt-2 flex items-center gap-2 rounded-lg border border-orange-100 bg-orange-50/40 p-2">
                              <img
                                src={avatarPreview}
                                alt={t('memberStep1.photoPreviewAlt')}
                                className="h-12 w-12 rounded-lg border object-cover"
                              />

                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-gray-700">
                                  {values.avatar?.name}
                                </p>

                                <p className="text-xs text-gray-500">
                                  {(values.avatar.size / 1024).toFixed(1)} KB
                                </p>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setFieldValue('avatar', null);

                                    URL.revokeObjectURL(avatarPreview);

                                    setAvatarPreview('');

                                    const input = document.getElementById(
                                      'member-avatar-input'
                                    );

                                    if (input) input.value = '';
                                  }}
                                  className="mt-1 text-xs font-semibold text-red-600"
                                >
                                  {t('memberStep1.removePhoto')}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </section>

                    <div className="mb-6 border-t border-gray-100" />

                    {/* ADDRESS INFORMATION */}
                    <section className="mb-6">
                      <SectionHeading
                        icon={MapPin}
                        title={t('join.addressInfo')}
                        description={t('join.addressInfoDesc')}
                      />

                      <div className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2">
                        <InputWrapper label={t('join.labels.state')} required>
                          <Field
                            name="state"
                            as="select"
                            value={values.state}
                            onChange={handleStateChange}
                            className="custom-input"
                            disabled={statesLoading}
                          >
                            <option value="">
                              {statesLoading
                                ? 'Loading states...'
                                : 'Select State'}
                            </option>

                            {stateList.map((state) => (
                              <option key={state._id} value={state._id}>
                                {state.nameEn} / {state.nameHi}
                              </option>
                            ))}
                          </Field>
                        </InputWrapper>

                        <InputWrapper
                          label={t('join.labels.district')}
                          required
                        >
                          <Field
                            name="district"
                            as="select"
                            className="custom-input"
                            value={values.district}
                            disabled={!values.state || districtsLoading}
                          >
                            <option value="">
                              {!values.state
                                ? 'Select state first'
                                : districtsLoading
                                  ? 'Loading districts...'
                                  : 'Select District'}
                            </option>

                            {districtList.map((district) => (
                              <option key={district._id} value={district._id}>
                                {district.nameEn} / {district.nameHi}
                              </option>
                            ))}
                          </Field>
                        </InputWrapper>

                        <InputWrapper label={t('join.labels.pin')} required>
                          <input
                            name="pinCode"
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            value={values.pinCode}
                            onChange={(event) => {
                              const value = event.target.value
                                .replace(/\D/g, '')
                                .slice(0, 6);

                              setFieldValue('pinCode', value);
                            }}
                            onBlur={() => setFieldTouched('pinCode', true)}
                            placeholder={t('memberStep1.placeholders.pin')}
                            className="custom-input"
                          />

                          {touched.pinCode && values.pinCode && !pinValid && (
                            <p className="text-xs text-red-500">
                              Enter a valid 6-digit PIN code.
                            </p>
                          )}
                        </InputWrapper>
                        <InputWrapper label={t('memberStep1.refCodeOptional')}>
                          <Field
                            name="ref_code"
                            type="text"
                            placeholder={t('memberStep1.placeholders.refCode')}
                            className="custom-input"
                            onChange={(event) => {
                              const value = event.target.value.replace(
                                /[^a-zA-Z0-9-]/g,
                                ''
                              ); // Sirf a-z, A-Z, 0-9 aur - allow karega
                              setFieldValue('ref_code', value);
                            }}
                          />
                        </InputWrapper>

                        <div className="md:col-span-2">
                          <InputWrapper
                            label={t('join.labels.address')}
                            required
                          >
                            <Field
                              name="address"
                              as="textarea"
                              rows={3}
                              placeholder={t('memberStep1.addressPlaceholder')}
                              className="custom-input min-h-[72px] resize-y"
                              onChange={(event) => {
                                const value = event.target.value
                                  .replace(/[^a-zA-Z0-9\s,./#-]/g, '') // Standard address characters allow karega
                                  .replace(/^\s+/, ''); // Shuruat mein space block karega
                                setFieldValue('address', value);
                              }}
                            />
                          </InputWrapper>
                        </div>
                      </div>
                    </section>

                    <div className="mb-6 border-t border-gray-100" />

                    {/* PRAKOSHTH */}
                    <section className="mb-6">
                      <div ref={dropdownRef} className="relative">
                        <label className="mb-2 block text-xs font-bold text-gray-600">
                          {t('join.labels.prakoshth')}
                          <span className="ml-1 text-red-500">*</span>
                        </label>

                        {prakoshthLoading ? (
                          <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-xs text-gray-400">
                            <LoaderCircle
                              size={18}
                              className="animate-spin text-orange-500"
                            />
                            {t('join.loadingPrakoshth')}
                          </div>
                        ) : prakoshthError ? (
                          <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                            <p className="mb-3 text-sm text-red-500">
                              {prakoshthError}
                            </p>

                            <button
                              type="button"
                              onClick={loadPrakoshths}
                              className="inline-flex items-center gap-2 text-sm font-bold text-orange-600"
                            >
                              <RefreshCw size={15} />
                              {t('memberStep2.tryAgain')}
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setPrakoshthOpen((previous) => !previous)
                              }
                              className={`flex w-full items-center justify-between gap-3 rounded-lg border-2 bg-white px-3 py-2.5 text-left transition ${
                                prakoshthOpen
                                  ? 'border-orange-400 ring-2 ring-orange-100'
                                  : 'border-gray-200 hover:border-orange-300'
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-orange-50 text-orange-500">
                                  <Layers size={20} />
                                </div>

                                <div className="min-w-0">
                                  <p className="truncate text-sm font-bold text-gray-800">
                                    {selectedPrakoshth
                                      ? `${selectedPrakoshth.nameEn || ''}${
                                          selectedPrakoshth.nameHi
                                            ? ` / ${selectedPrakoshth.nameHi}`
                                            : ''
                                        }`
                                      : 'Select your Prakoshth'}
                                  </p>

                                  <p className="text-xs text-gray-400">
                                    {prakoshthList.length} active categories
                                    available
                                  </p>
                                </div>
                              </div>

                              <ChevronDown
                                size={20}
                                className={`shrink-0 text-gray-400 transition ${
                                  prakoshthOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            {prakoshthOpen && (
                              <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
                                <div className="border-b border-gray-100 p-3">
                                  <div className="relative">
                                    <Search
                                      size={18}
                                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                      type="text"
                                      autoFocus
                                      value={prakoshthSearch}
                                      onChange={(event) =>
                                        setPrakoshthSearch(event.target.value)
                                      }
                                      placeholder="{t('join.searchPrakoshth')}"
                                      className="w-full rounded-lg bg-gray-50 py-3 pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-orange-200"
                                    />

                                    {prakoshthSearch && (
                                      <button
                                        type="button"
                                        onClick={() => setPrakoshthSearch('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                      >
                                        <X size={16} />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                <div className="max-h-52 overflow-y-auto p-1.5">
                                  {filteredPrakoshths.length === 0 ? (
                                    <p className="py-8 text-center text-sm text-gray-500">
                                      No Prakoshth found
                                    </p>
                                  ) : (
                                    filteredPrakoshths.map((item) => {
                                      const selected =
                                        values.prakoshth === item._id;

                                      return (
                                        <button
                                          key={item._id}
                                          type="button"
                                          onClick={() => {
                                            setFieldValue(
                                              'prakoshth',
                                              item._id
                                            );

                                            setFieldTouched(
                                              'prakoshth',
                                              true,
                                              false
                                            );

                                            setPrakoshthOpen(false);
                                            setPrakoshthSearch('');
                                          }}
                                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition ${
                                            selected
                                              ? 'bg-orange-50 text-[#631919]'
                                              : 'hover:bg-gray-50'
                                          }`}
                                        >
                                          <div>
                                            <p className="text-sm font-bold">
                                              {item.nameEn}
                                            </p>

                                            {item.nameHi && (
                                              <p className="text-xs text-gray-500">
                                                {item.nameHi}
                                              </p>
                                            )}
                                          </div>

                                          {selected && (
                                            <CheckCircle2
                                              size={19}
                                              className="text-green-600"
                                            />
                                          )}
                                        </button>
                                      );
                                    })
                                  )}
                                </div>
                              </div>
                            )}
                          </>
                        )}

                        <ErrorMessage
                          name="prakoshth"
                          component="p"
                          className="mt-2 text-xs text-red-500"
                        />
                      </div>

                      {selectedPrakoshth && (
                        <div className="mt-3 flex items-center gap-2 rounded-lg border border-green-100 bg-green-50 p-3">
                          <CheckCircle2
                            size={20}
                            className="shrink-0 text-green-600"
                          />

                          <div>
                            <p className="text-xs font-semibold text-green-700">
                              Selected Prakoshth
                            </p>

                            <p className="text-sm font-bold text-gray-800">
                              {selectedPrakoshth.nameEn}
                              {selectedPrakoshth.nameHi
                                ? ` / ${selectedPrakoshth.nameHi}`
                                : ''}
                            </p>
                          </div>
                        </div>
                      )}
                    </section>

                    <div className="mb-6 border-t border-gray-100" />

                    {/* DECLARATION */}
                    <section className="mb-6">
                      <SectionHeading
                        icon={FileText}
                        title={t('join.declarationSection')}
                        description={t('join.declarationSectionDesc')}
                      />

                      <div className="space-y-3">
                        <label
                          className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition ${
                            values.acceptedDeclaration1
                              ? 'border-green-300 bg-green-50'
                              : 'border-orange-100 bg-orange-50/40 hover:border-orange-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={values.acceptedDeclaration1}
                            onChange={(event) =>
                              updateDeclaration(
                                event.target.checked,
                                values.acceptedDeclaration2
                              )
                            }
                            className="mt-1 h-5 w-5 shrink-0 accent-[#631919]"
                          />

                          <span className="text-xs leading-5 text-gray-700">
                            {t('join.declaration1')}
                          </span>
                        </label>

                        <label
                          className={`flex cursor-pointer gap-3 rounded-xl border p-3 transition ${
                            values.acceptedDeclaration2
                              ? 'border-green-300 bg-green-50'
                              : 'border-orange-100 bg-orange-50/40 hover:border-orange-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={values.acceptedDeclaration2}
                            onChange={(event) =>
                              updateDeclaration(
                                values.acceptedDeclaration1,
                                event.target.checked
                              )
                            }
                            className="mt-1 h-5 w-5 shrink-0 accent-[#631919]"
                          />

                          <span className="text-xs leading-5 text-gray-700">
                            {t('join.declaration2')}
                          </span>
                        </label>
                      </div>

                      <ErrorMessage
                        name="declarence"
                        component="p"
                        className="mt-2 text-xs text-red-500"
                      />

                      <div className="mt-3 flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                        <ShieldCheck
                          size={20}
                          className={
                            values.acceptedDeclaration1 &&
                            values.acceptedDeclaration2
                              ? 'text-green-600'
                              : 'text-orange-500'
                          }
                        />

                        <p className="text-sm font-medium text-gray-600">
                          {values.acceptedDeclaration1 &&
                          values.acceptedDeclaration2
                            ? 'Both declarations accepted.'
                            : 'Please accept both declarations to continue.'}
                        </p>
                      </div>
                    </section>

                    {/* SUBMIT AREA */}
                    <div className="border-t border-gray-100 pt-4">
                      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-xs text-gray-400">
                          <span className="text-red-500">*</span> Required
                          fields
                        </p>

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <LockKeyhole size={14} className="text-green-600" />
                          Your information is submitted securely.
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        onClick={async (event) => {
                          const validationErrors = await validateForm();

                          if (Object.keys(validationErrors).length > 0) {
                            event.preventDefault();

                            const allTouched = Object.keys(
                              initialValues
                            ).reduce((result, key) => {
                              result[key] = true;
                              return result;
                            }, {});

                            setTouched(allTouched);

                            toast.error(
                              'Please complete all required fields correctly.'
                            );
                          }
                        }}
                        className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#631919] px-5 py-3 text-sm font-black text-white shadow-lg shadow-red-900/10 transition hover:bg-[#4d1313] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isSubmitting ? (
                          <>
                            <LoaderCircle size={19} className="animate-spin" />
                            Submitting Application...
                          </>
                        ) : (
                          <>
                            <CheckCircle2 size={19} />
                            Submit Membership Application
                          </>
                        )}
                      </button>

                      <p className="mt-3 text-center text-[11px] text-gray-400">
                        By submitting this form, you confirm that the
                        information provided is accurate.
                      </p>
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </div>

          <div className="mt-4 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Rashtriya Adhikar Morcha
          </div>
        </div>
      </main>

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto p-4">
          <div
            className="absolute inset-0 bg-[#3D0B0E]/70 backdrop-blur-md"
            onClick={() => setShowSuccess(false)}
          />

          <div className="relative my-auto w-full max-w-md overflow-hidden rounded-3xl border border-orange-100 bg-white p-7 text-center shadow-2xl sm:p-10">
            <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-[#631919] via-[#FF7700] to-[#F7B34D]" />

            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 size={42} strokeWidth={2.5} />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-green-600">
              Application received
            </p>

            <h3 className="mb-3 text-2xl font-black text-[#631919] sm:text-3xl">
              जय हिन्द, {submittedName}!
            </h3>

            <p className="mb-4 text-lg font-bold text-[#FF7700]">
              Submission Successful
            </p>

            <p className="mb-8 text-sm leading-6 text-gray-500">
              Your membership application has been submitted successfully. Thank
              you for joining Rashtriya Adhikar Morcha.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                className="w-full rounded-xl bg-[#631919] py-4 text-sm font-black tracking-wider text-white transition hover:bg-[#7a2424]"
                onClick={() => setShowSuccess(false)}
              >
                GO TO HOME
              </button>

              <div className="flex gap-3">
                {/* <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading || !submittedMemberId}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-xs font-bold text-gray-600 transition hover:border-[#FF7700] hover:text-[#631919] disabled:opacity-50"
                >
                  {downloading ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Download size={17} />
                  )}
                  DOWNLOAD
                </button> */}

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-xs font-bold text-gray-600 transition hover:border-[#FF7700] hover:text-[#631919]"
                >
                  <Share2 size={17} />
                  SHARE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JoinMemberForm;
