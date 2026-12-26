import { useEffect, useState } from 'react';
import { Field, useFormikContext } from 'formik';
import { ArrowRight, Upload, UserRound, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { useTranslation } from '../../../i18n/useTranslation';

import {
  fetchStateList,
  fetchDistrictList,
} from '../../../redux/apis/stateDist';

const requiredFields = [
  'name',
  'phoneNumber',
  'fatherOrHusbandName',
  'password',
  'state',
  'district',
  'pinCode',
  'location',
  'address',
];

const MemberStep1 = ({ nextStep }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    setFieldValue,
    setFieldTouched,
    validateForm,
  } = useFormikContext();

  const [stateList, setStateList] = useState([]);
  const [districtList, setDistrictList] = useState([]);

  const [statesLoading, setStatesLoading] = useState(false);
  const [districtsLoading, setDistrictsLoading] = useState(false);

  const [statesLoaded, setStatesLoaded] = useState(false);
  const [districtsLoaded, setDistrictsLoaded] = useState(false);

  const [avatarPreview, setAvatarPreview] = useState('');

  const phoneValid = /^[6-9]\d{9}$/.test(values.phoneNumber || '');
  const pinValid = /^\d{6}$/.test(values.pinCode || '');

  // Create and clean up image preview URL
  useEffect(() => {
    if (!values.avatar) {
      setAvatarPreview('');
      return undefined;
    }

    const previewUrl = URL.createObjectURL(values.avatar);
    setAvatarPreview(previewUrl);

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [values.avatar]);

  const completedCount = requiredFields.filter((field) => {
    const value = values[field];

    return value !== undefined && value !== null && String(value).trim() !== '';
  }).length;

  const isStepComplete =
    requiredFields.every((field) => {
      const value = values[field];

      return (
        value !== undefined &&
        value !== null &&
        String(value).trim() !== '' &&
        !errors[field]
      );
    }) &&
    phoneValid &&
    pinValid &&
    statesLoaded &&
    districtsLoaded &&
    !statesLoading &&
    !districtsLoading;

  // Fetch states
  useEffect(() => {
    let active = true;

    const loadStates = async () => {
      try {
        setStatesLoading(true);

        const response = await dispatch(fetchStateList({ limit: 100 }));

        if (!active) return;

        if (response?.success) {
          setStateList(response.data || []);
          setStatesLoaded(true);
        } else {
          toast.error(response?.message || t('toast.loadStatesFailed'));
        }
      } catch (error) {
        if (active) {
          console.error('State loading error:', error);
          toast.error(t('toast.unableLoadStates'));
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

  // Fetch districts whenever state changes
  useEffect(() => {
    let active = true;

    const loadDistricts = async () => {
      setDistrictList([]);
      setDistrictsLoaded(false);

      if (!values.state) {
        setFieldValue('district', '', false);
        setDistrictsLoading(false);
        return;
      }

      try {
        setDistrictsLoading(true);

        const response = await dispatch(
          fetchDistrictList({
            state: values.state,
            limit: 100,
          })
        );

        if (!active) return;

        if (response?.success) {
          setDistrictList(response.data || []);
          setDistrictsLoaded(true);
        } else {
          toast.error(response?.message || t('toast.loadDistrictsFailed'));
        }
      } catch (error) {
        if (active) {
          console.error('District loading error:', error);
          toast.error(t('toast.unableLoadDistricts'));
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
  }, [values.state, dispatch, setFieldValue]);

  // State selection
  const handleStateChange = (event) => {
    const stateId = event.target.value;

    setFieldValue('state', stateId);
    setFieldValue('district', '');

    setFieldTouched('state', true, false);
    setFieldTouched('district', false, false);
  };

  // Phone number input
  const handlePhoneChange = (event) => {
    const value = event.target.value.replace(/\D/g, '').slice(0, 10);

    setFieldValue('phoneNumber', value);
  };

  // PIN code input
  const handlePinChange = (event) => {
    const value = event.target.value.replace(/\D/g, '').slice(0, 6);

    setFieldValue('pinCode', value);
  };

  // Avatar upload
  const handleAvatarChange = (event) => {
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
    setFieldTouched('avatar', true, false);
  };

  // Remove selected avatar
  const handleRemoveAvatar = () => {
    setFieldValue('avatar', null);
    setFieldTouched('avatar', false, false);

    const input = document.getElementById('member-avatar-input');

    if (input) {
      input.value = '';
    }
  };

  // {t('memberStep1.continue')} to next step
  const handleContinue = async () => {
    const validationErrors = await validateForm();

    const invalidFields = requiredFields.filter((field) => {
      const value = values[field];

      return (
        value === undefined ||
        value === null ||
        String(value).trim() === '' ||
        Boolean(validationErrors[field])
      );
    });

    invalidFields.forEach((field) => {
      setFieldTouched(field, true, false);
    });

    if (invalidFields.length > 0) {
      toast.error(t('join.completeRequired'));
      return;
    }

    if (!phoneValid) {
      setFieldTouched('phoneNumber', true);
      toast.error(t('validation.phoneInvalid10Dot'));
      return;
    }

    if (!pinValid) {
      setFieldTouched('pinCode', true);
      toast.error(t('validation.pinInvalid6'));
      return;
    }

    if (
      !statesLoaded ||
      !districtsLoaded ||
      statesLoading ||
      districtsLoading
    ) {
      toast.error(t('join.waitStateDistrict'));
      return;
    }

    nextStep();
  };

  return (
    <div className="animate-in fade-in slide-in-from-right duration-300">
      {/* Heading */}
      <div className="mb-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
            <UserRound size={21} className="text-[#FF7700]" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#631919]">
              {t('memberStep1.heading')}
            </h3>
            <p className="text-xs text-gray-500">
              {t('memberStep1.headingDesc')}
            </p>
          </div>
        </div>

        <div className="mt-5 h-1 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-1/3 rounded-full bg-[#FF7700]" />
        </div>
      </div>

      {/* Member fields */}
      <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        <InputWrapper
          label={t('join.labels.fullName')}
          required
          error={errors.name}
          touched={touched.name}
        >
          <Field
            name="name"
            type="text"
            placeholder={t('memberStep1.placeholders.fullName')}
            autoComplete="name"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        <InputWrapper
          label={t('join.labels.phone')}
          required
          error={errors.phoneNumber}
          touched={touched.phoneNumber}
        >
          <Field name="phoneNumber">
            {({ field }) => (
              <input
                {...field}
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder={t('memberStep1.placeholders.phone')}
                className="custom-input"
                onChange={handlePhoneChange}
                onBlur={handleBlur}
              />
            )}
          </Field>

          {touched.phoneNumber && values.phoneNumber && !phoneValid && (
            <FieldError>{t('validation.phoneInvalid10Dot')}</FieldError>
          )}
        </InputWrapper>

        <InputWrapper
          label={t('join.labels.fatherName')}
          required
          error={errors.fatherOrHusbandName}
          touched={touched.fatherOrHusbandName}
        >
          <Field
            name="fatherOrHusbandName"
            type="text"
            placeholder={t('memberStep1.placeholders.fatherName')}
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        <InputWrapper
          label={t('join.labels.email')}
          error={errors.email}
          touched={touched.email}
        >
          <Field
            name="email"
            type="email"
            placeholder={t('memberStep1.placeholders.email')}
            autoComplete="email"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        <InputWrapper
          label={t('join.labels.password')}
          required
          error={errors.password}
          touched={touched.password}
        >
          <Field
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder={t('memberStep1.placeholders.password')}
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        <InputWrapper
          label={t('join.labels.state')}
          required
          error={errors.state}
          touched={touched.state}
        >
          <Field
            name="state"
            as="select"
            className="custom-input"
            value={values.state}
            onChange={handleStateChange}
            onBlur={handleBlur}
            disabled={statesLoading || !statesLoaded}
          >
            <option value="">
              {statesLoading
                ? t('admin.common.loadingStates')
                : t('memberStep1.selectState')}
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
          error={errors.district}
          touched={touched.district}
        >
          <Field
            name="district"
            as="select"
            className="custom-input"
            value={values.district}
            onChange={handleChange}
            onBlur={handleBlur}
            disabled={!values.state || districtsLoading || !districtsLoaded}
          >
            <option value="">
              {!values.state
                ? t('admin.common.selectStateFirst')
                : districtsLoading
                  ? t('admin.common.loadingDistricts')
                  : t('memberStep1.selectDistrict')}
            </option>

            {districtList.map((district) => (
              <option key={district._id} value={district._id}>
                {district.nameEn} / {district.nameHi}
              </option>
            ))}
          </Field>
        </InputWrapper>

        <InputWrapper
          label={t('join.labels.pin')}
          required
          error={errors.pinCode}
          touched={touched.pinCode}
        >
          <Field name="pinCode">
            {({ field }) => (
              <input
                {...field}
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder={t('memberStep1.placeholders.pin')}
                className="custom-input"
                onChange={handlePinChange}
                onBlur={handleBlur}
              />
            )}
          </Field>

          {touched.pinCode && values.pinCode && !pinValid && (
            <FieldError>{t('editProfile.validation.pin')}</FieldError>
          )}
        </InputWrapper>

        <InputWrapper
          label={t('join.labels.city')}
          required
          error={errors.location}
          touched={touched.location}
        >
          <Field
            name="location"
            type="text"
            placeholder={t('memberStep1.placeholders.city')}
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        <div className="sm:col-span-2">
          <InputWrapper
            label={t('join.labels.address')}
            required
            error={errors.address}
            touched={touched.address}
          >
            <Field
              name="address"
              as="textarea"
              rows={3}
              placeholder={t('memberStep1.addressPlaceholder')}
              className="custom-input min-h-[100px] resize-y"
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </InputWrapper>
        </div>

        <InputWrapper label={t('memberStep1.refCodeOptional')}>
          <Field
            name="ref_code"
            type="text"
            placeholder={t('memberStep1.placeholders.refCode')}
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* Avatar upload */}
        <InputWrapper label={t('memberStep1.photoOptional')}>
          <label
            htmlFor="member-avatar-input"
            className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-dashed border-orange-300 bg-orange-50/40 px-4 py-3 transition hover:bg-orange-50"
          >
            <Upload size={18} className="shrink-0 text-[#FF7700]" />

            <span className="min-w-0 truncate text-sm text-gray-600">
              {values.avatar?.name || t('join.choosePhoto')}
            </span>

            <input
              id="member-avatar-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </label>

          <p className="mt-1 text-[10px] text-gray-400">
            {t('memberStep1.imageFormatHint')}
          </p>

          {avatarPreview && (
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-50/40 p-3">
              <img
                src={avatarPreview}
                alt={t('memberStep1.photoPreviewAlt')}
                className="h-20 w-20 rounded-xl border object-cover"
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
                  onClick={handleRemoveAvatar}
                  className="mt-2 text-xs font-semibold text-red-600 hover:text-red-700"
                >
                  {t('memberStep1.removePhoto')}
                </button>
              </div>
            </div>
          )}
        </InputWrapper>
      </div>

      {/* Bottom navigation */}
      <div className="mt-8 border-t border-gray-100 pt-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs text-gray-400">
            <span className="text-red-500">*</span>{' '}
            {t('memberStep1.requiredFields')}
          </p>

          <p className="text-xs font-semibold text-gray-500">
            {t('memberStep1.progress', {
              done: completedCount,
              total: requiredFields.length,
            })}
          </p>
        </div>

        <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-[#FF7700] transition-all duration-300"
            style={{
              width: `${(completedCount / requiredFields.length) * 100}%`,
            }}
          />
        </div>

        <button
          type="button"
          onClick={handleContinue}
          disabled={!isStepComplete}
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition-all ${
            isStepComplete
              ? 'bg-[#631919] text-white shadow-md hover:bg-[#4d1313]'
              : 'cursor-not-allowed bg-gray-200 text-gray-400'
          }`}
        >
          {t('memberStep1.continueToPrakoshth')}
          <ArrowRight size={18} />
        </button>

        {!isStepComplete && (
          <p className="mt-3 text-center text-xs text-gray-400">
            {t('memberStep1.completeToContinue')}
          </p>
        )}
      </div>
    </div>
  );
};

// Reusable input wrapper
const InputWrapper = ({
  label,
  children,
  error,
  touched,
  required = false,
}) => (
  <div className="min-w-0 space-y-1.5">
    <label className="ml-1 block text-[11px] font-bold text-gray-600">
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>

    <div className="relative">{children}</div>

    {error && touched && <FieldError>{error}</FieldError>}
  </div>
);

const FieldError = ({ children }) => (
  <p className="ml-1 mt-1 text-xs font-medium text-red-500">{children}</p>
);

export default MemberStep1;
