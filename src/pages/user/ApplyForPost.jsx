import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from '../../i18n/useTranslation';
import { useDispatch } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import {
  Flag,
  BriefcaseBusiness,
  MapPin,
  FileText,
  ShieldCheck,
  CheckCircle2,
  LoaderCircle,
  Info,
} from 'lucide-react';

import { fetchStateList, fetchDistrictList } from '../../redux/apis/stateDist';
import { fetchDesignationList } from '../../redux/apis/designation';
import {
  applyForPosition,
  fetchMyPositionApplications,
} from '../../redux/apis/positionApplication';

const initialValues = {
  designation: '',
  level: '',
  state: '',
  district: '',
  localUnitName: '',
  localUnitCode: '',
  applicationReason: '',
  experience: '',
  declarationAccepted: false,
};

const localLevels = ['NAGAR_NIKAY', 'BLOCK', 'GRAM_PANCHAYAT', 'TEHSIL'];
const districtLevels = ['DISTRICT', ...localLevels];

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100 disabled:cursor-not-allowed disabled:bg-gray-50';

const InputWrapper = ({ label, required = false, name, children }) => (
  <div className="min-w-0 space-y-1.5">
    <label className="ml-1 block text-xs font-bold text-gray-600">
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
    {children}
    {name && (
      <ErrorMessage
        name={name}
        component="p"
        className="ml-1 text-xs font-medium text-red-500"
      />
    )}
  </div>
);

const SectionHeading = ({ icon: Icon, title, description }) => (
  <div className="mb-4 flex items-start gap-2.5">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF7700]">
      <Icon size={18} />
    </div>
    <div>
      <h2 className="text-base font-bold text-[#631919]">{title}</h2>
      <p className="mt-0.5 text-xs text-gray-500">{description}</p>
    </div>
  </div>
);

const ApplyForPost = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const LEVELS = useMemo(
    () => [
      { value: 'NATIONAL', label: t('applyForPost.levels.national') },
      { value: 'STATE', label: t('applyForPost.levels.state') },
      { value: 'DISTRICT', label: t('applyForPost.levels.district') },
      { value: 'NAGAR_NIKAY', label: t('applyForPost.levels.nagarNikay') },
      { value: 'BLOCK', label: t('applyForPost.levels.block') },
      {
        value: 'GRAM_PANCHAYAT',
        label: t('applyForPost.levels.gramPanchayat'),
      },
      { value: 'TEHSIL', label: t('applyForPost.levels.tehsil') },
    ],
    [t]
  );

  const validationSchema = useMemo(
    () =>
      Yup.object({
        designation: Yup.string().required(t('applyForPost.selectDesignation')),
        level: Yup.string()
          .oneOf(LEVELS.map((x) => x.value))
          .required(t('applyForPost.selectLevel')),
        state: Yup.string().when('level', {
          is: (level) => Boolean(level && level !== 'NATIONAL'),
          then: (schema) => schema.required(t('applyForPost.selectState')),
          otherwise: (schema) => schema.notRequired(),
        }),
        district: Yup.string().when('level', {
          is: (level) => districtLevels.includes(level),
          then: (schema) => schema.required(t('applyForPost.selectDistrict')),
          otherwise: (schema) => schema.notRequired(),
        }),
        localUnitName: Yup.string().when('level', {
          is: (level) => localLevels.includes(level),
          then: (schema) =>
            schema.trim().required(t('applyForPost.localUnitRequired')),
          otherwise: (schema) => schema.notRequired(),
        }),
        applicationReason: Yup.string()
          .trim()
          .min(20, t('applyForPost.reasonMin20'))
          .max(2000)
          .required(t('applyForPost.reasonRequired')),
        experience: Yup.string().max(2000).notRequired(),
        declarationAccepted: Yup.boolean().oneOf(
          [true],
          t('applyForPost.acceptDeclaration')
        ),
      }),
    [t, LEVELS]
  );
  const [designationList, setDesignationList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [districtList, setDistrictList] = useState([]);
  const [designationLoading, setDesignationLoading] = useState(false);
  const [statesLoading, setStatesLoading] = useState(true);
  const [districtsLoading, setDistrictsLoading] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [myApplications, setMyApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadMyApplications = async () => {
      try {
        const response = await dispatch(
          fetchMyPositionApplications({ page: 1, limit: 100 })
        );
        if (!active) return;
        if (!response?.success)
          throw new Error(
            response?.message || t('applyForPost.loadApplicationsFailed')
          );
        const list =
          response?.data?.applications ||
          response?.data?.data ||
          response?.data ||
          [];
        setMyApplications(Array.isArray(list) ? list : []);
      } catch (error) {
        if (active)
          toast.error(
            error?.message || t('applyForPost.loadPreviousApplicationsFailed')
          );
      } finally {
        if (active) setApplicationsLoading(false);
      }
    };
    loadMyApplications();
    return () => {
      active = false;
    };
  }, [dispatch]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const stateResponse = await dispatch(fetchStateList({ limit: 100 }));
        if (!active) return;
        if (stateResponse?.success) setStateList(stateResponse.data || []);
        else toast.error(stateResponse?.message || t('toast.loadStatesFailed'));
      } catch (error) {
        if (active)
          toast.error(error?.message || t('toast.loadFormDataFailed'));
      } finally {
        if (active) setStatesLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [dispatch]);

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
        fetchDistrictList({ state: stateId, limit: 100 })
      );
      if (response?.success) setDistrictList(response.data || []);
      else toast.error(response?.message || t('toast.loadDistrictsFailed'));
    } catch (error) {
      toast.error(error?.message || t('toast.unableLoadDistricts'));
    } finally {
      setDistrictsLoading(false);
    }
  };

  const getId = (value) =>
    typeof value === 'string' ? value : value?._id || value?.id || '';

  const getApplicationLocationKey = (application) => {
    const location = application?.location || {};
    return [
      getId(location.state),
      getId(location.district),
      (location.localUnitName || '').trim().toLowerCase(),
    ].join('|');
  };

  const isAlreadyApplied = (designationId, level, location) => {
    const targetLocationKey = [
      getId(location?.state),
      getId(location?.district),
      (location?.localUnitName || '').trim().toLowerCase(),
    ].join('|');
    return myApplications.some((application) => {
      const status = String(application?.status || '').toUpperCase();
      if (['REJECTED', 'WITHDRAWN', 'CANCELLED'].includes(status)) return false;
      return (
        getId(application?.designation) === designationId &&
        String(application?.level || '').toUpperCase() === level &&
        getApplicationLocationKey(application) === targetLocationKey
      );
    });
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const needsDistrict = districtLevels.includes(values.level);
      const needsLocal = localLevels.includes(values.level);
      const selectedLocation = {
        state: values.level === 'NATIONAL' ? null : values.state,
        district: needsDistrict ? values.district : null,
        localUnitName: needsLocal ? values.localUnitName.trim() : null,
      };
      if (
        isAlreadyApplied(values.designation, values.level, selectedLocation)
      ) {
        toast.error(t('applyForPost.alreadyApplied'));
        return;
      }
      const payload = {
        designation: values.designation,
        level: values.level,
        location: {
          state: values.level === 'NATIONAL' ? null : values.state,
          district: needsDistrict ? values.district : null,
          localUnitName: needsLocal ? values.localUnitName.trim() : null,
          localUnitCode: needsLocal
            ? values.localUnitCode.trim() || null
            : null,
        },
        applicationReason: values.applicationReason.trim(),
        experience: values.experience.trim(),
        declarationAccepted: values.declarationAccepted,
      };
      const response = await dispatch(applyForPosition(payload));
      if (!response?.success)
        throw new Error(
          response?.message || t('applyForPost.submissionFailed')
        );
      const application = response?.data?.application || response?.data || {};
      setSuccessData({ applicationNo: application.applicationNo || '' });
      setMyApplications((previous) => [application, ...previous]);
      resetForm();
      setDistrictList([]);
      toast.success(t('applyForPost.submitSuccess'));
    } catch (error) {
      console.error('Position application error:', error);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          t('applyForPost.submitFailed')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans">
      <main className="px-4 pb-10 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <section className="mb-6 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#631919]">
                  {t('applyForPost.previousApplications')}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {t('applyForPost.previousApplicationsDesc')}
                </p>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#A64A13]">
                {t('applyForPost.appliedCount', {
                  count: myApplications.length,
                })}
              </span>
            </div>
            {applicationsLoading &&
            myApplications.length === 0 ? null : myApplications.length === 0 ? (
              <p className="rounded-xl bg-gray-50 p-4 text-center text-sm text-gray-500">
                {t('applyForPost.noApplicationsYet')}
              </p>
            ) : (
              <div className="space-y-3">
                {myApplications.map((application) => {
                  const designation = application.designation || {};
                  const levelLabel =
                    LEVELS.find((item) => item.value === application.level)
                      ?.label ||
                    application.level ||
                    '—';
                  const location = application.location || {};
                  const stateName =
                    location.state?.nameEn || location.state?.name || '';
                  const districtName =
                    location.district?.nameEn || location.district?.name || '';
                  const place = [
                    stateName,
                    districtName,
                    location.localUnitName,
                  ]
                    .filter(Boolean)
                    .join(' • ');
                  const status = String(
                    application.status || 'PENDING'
                  ).replaceAll('_', ' ');
                  return (
                    <div
                      key={application._id || application.applicationNo}
                      className="flex flex-col gap-2 rounded-xl border border-gray-100 bg-[#FFFBF5] p-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#631919]">
                          {designation.nameEn ||
                            designation.designationName ||
                            designation.name ||
                            t('applyForPost.positionFallback')}
                          {designation.nameHi ? ` / ${designation.nameHi}` : ''}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {levelLabel}
                          {place ? ` • ${place}` : ''}
                        </p>
                        {application.applicationNo && (
                          <p className="mt-1 text-[11px] text-gray-400">
                            {t('applyForPost.applicationNo')}{' '}
                            {application.applicationNo}
                          </p>
                        )}
                      </div>
                      <span
                        className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold ${String(application.status).toUpperCase() === 'APPROVED' ? 'bg-green-100 text-green-700' : String(application.status).toUpperCase() === 'REJECTED' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}
                      >
                        {status}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-[0_15px_60px_rgba(99,25,25,0.07)]">
            <div className="h-1.5 bg-gradient-to-r from-[#631919] via-[#FF7700] to-[#F7B34D]" />
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({
                values,
                setFieldValue,
                setFieldTouched,
                isSubmitting,
                touched,
                errors,
              }) => (
                <Form className="p-4 sm:p-6 lg:p-8">
                  <section className="mb-7">
                    <SectionHeading
                      icon={BriefcaseBusiness}
                      title={t('applyForPost.positionDetails')}
                      description={t('applyForPost.designationDesc')}
                    />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <InputWrapper
                        label={t('applyForPost.levelLabel')}
                        required
                        name="level"
                      >
                        <Field
                          as="select"
                          name="level"
                          className={inputClass}
                          onChange={async (event) => {
                            const selectedLevel = event.target.value;
                            setFieldValue('level', selectedLevel);
                            setFieldValue('designation', '');
                            setFieldValue('state', '');
                            setFieldValue('district', '');
                            setFieldValue('localUnitName', '');
                            setFieldValue('localUnitCode', '');
                            setDistrictList([]);
                            setDesignationList([]);
                            if (!selectedLevel) return;
                            try {
                              setDesignationLoading(true);
                              const response = await dispatch(
                                fetchDesignationList({
                                  page: 1,
                                  limit: 100,
                                  level: selectedLevel,
                                })
                              );
                              if (!response?.success)
                                throw new Error(
                                  response?.message ||
                                    t('applyForPost.loadDesignationsFailed')
                                );
                              const list =
                                response?.data?.designations ||
                                response?.data?.data ||
                                response?.data ||
                                [];
                              setDesignationList(
                                Array.isArray(list)
                                  ? list.filter(
                                      (item) =>
                                        item.status !== false &&
                                        item.isActive !== false
                                    )
                                  : []
                              );
                            } catch (error) {
                              toast.error(
                                error?.message ||
                                  t('applyForPost.loadDesignationsFailed')
                              );
                            } finally {
                              setDesignationLoading(false);
                            }
                          }}
                        >
                          <option value="">
                            {t('applyForPost.selectLevelFirst')}
                          </option>
                          {LEVELS.map((item) => (
                            <option key={item.value} value={item.value}>
                              {item.label}
                            </option>
                          ))}
                        </Field>
                      </InputWrapper>
                      <InputWrapper
                        label={t('applyForPost.designationLabel')}
                        required
                        name="designation"
                      >
                        <Field
                          as="select"
                          name="designation"
                          className={inputClass}
                          disabled={!values.level || designationLoading}
                        >
                          <option value="">
                            {!values.level
                              ? t('applyForPost.selectLevelFirst')
                              : designationLoading
                                ? t('applyForPost.loadingDesignations')
                                : t('applyForPost.selectDesignationOption')}
                          </option>
                          {designationList.map((item) => (
                            <option key={item._id} value={item._id}>
                              {item.nameEn ||
                                item.designationName ||
                                item.name ||
                                t('applyForPost.unnamedDesignation')}
                              {item.nameHi ? ` / ${item.nameHi}` : ''}
                            </option>
                          ))}
                        </Field>
                        {values.level &&
                          !designationLoading &&
                          designationList.length === 0 && (
                            <p className="ml-1 text-xs text-amber-600">
                              {t('applyForPost.noDesignationsForLevel')}
                            </p>
                          )}
                        {values.designation &&
                          isAlreadyApplied(values.designation, values.level, {
                            state:
                              values.level === 'NATIONAL' ? null : values.state,
                            district: districtLevels.includes(values.level)
                              ? values.district
                              : null,
                            localUnitName: localLevels.includes(values.level)
                              ? values.localUnitName
                              : null,
                          }) && (
                            <p className="ml-1 text-xs font-semibold text-red-600">
                              {t('applyForPost.alreadyAppliedInline')}
                            </p>
                          )}
                      </InputWrapper>
                    </div>
                  </section>

                  <div className="mb-7 border-t border-gray-100" />
                  <section className="mb-7">
                    <SectionHeading
                      icon={MapPin}
                      title={t('applyForPost.requestedArea')}
                      description={t('applyForPost.jurisdictionDesc')}
                    />
                    {!values.level && (
                      <div className="mb-3 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-700">
                        {t('applyForPost.selectLevelForLocation')}
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {values.level && values.level !== 'NATIONAL' && (
                        <InputWrapper
                          label={t('applyForPost.stateLabel')}
                          required
                          name="state"
                        >
                          <Field
                            as="select"
                            name="state"
                            className={inputClass}
                            disabled={statesLoading}
                            onChange={(event) => {
                              const id = event.target.value;
                              setFieldValue('state', id);
                              setFieldTouched('state', true, false);
                              loadDistricts(id, setFieldValue);
                            }}
                          >
                            <option value="">
                              {statesLoading
                                ? t('admin.common.loadingStates')
                                : t('admin.common.selectState')}
                            </option>
                            {stateList.map((item) => (
                              <option key={item._id} value={item._id}>
                                {item.nameEn}
                                {item.nameHi ? ` / ${item.nameHi}` : ''}
                              </option>
                            ))}
                          </Field>
                        </InputWrapper>
                      )}
                      {districtLevels.includes(values.level) && (
                        <InputWrapper
                          label={t('applyForPost.districtLabel')}
                          required
                          name="district"
                        >
                          <Field
                            as="select"
                            name="district"
                            className={inputClass}
                            disabled={!values.state || districtsLoading}
                          >
                            <option value="">
                              {!values.state
                                ? t('admin.common.selectStateFirst')
                                : districtsLoading
                                  ? t('admin.common.loadingDistricts')
                                  : t('admin.common.selectDistrict')}
                            </option>
                            {districtList.map((item) => (
                              <option key={item._id} value={item._id}>
                                {item.nameEn}
                                {item.nameHi ? ` / ${item.nameHi}` : ''}
                              </option>
                            ))}
                          </Field>
                        </InputWrapper>
                      )}
                      {localLevels.includes(values.level) && (
                        <>
                          <InputWrapper
                            label={t('applyForPost.localUnitNameLabel')}
                            required
                            name="localUnitName"
                          >
                            <Field
                              name="localUnitName"
                              className={inputClass}
                              placeholder={t(
                                'applyForPost.localUnitPlaceholder'
                              )}
                            />
                          </InputWrapper>
                          <InputWrapper
                            label={t('applyForPost.localUnitCodeLabel')}
                            name="localUnitCode"
                          >
                            <Field
                              name="localUnitCode"
                              className={inputClass}
                              placeholder={t(
                                'applyForPost.localUnitCodePlaceholder'
                              )}
                            />
                          </InputWrapper>
                        </>
                      )}
                    </div>
                    {values.level === 'NATIONAL' && (
                      <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-700">
                        {t('applyForPost.nationalNoLocation')}
                      </div>
                    )}
                  </section>

                  <div className="mb-7 border-t border-gray-100" />
                  <section className="mb-7">
                    <SectionHeading
                      icon={FileText}
                      title={t('applyForPost.applicationInfo')}
                      description={t('applyForPost.motivationPlaceholder')}
                    />
                    <div className="space-y-4">
                      <InputWrapper
                        label={t('applyForPost.reasonLabel')}
                        required
                        name="applicationReason"
                      >
                        <Field
                          as="textarea"
                          name="applicationReason"
                          rows={5}
                          maxLength={2000}
                          placeholder={t('applyForPost.reasonPlaceholder')}
                          className={`${inputClass} resize-y`}
                        />
                        <p className="text-right text-[11px] text-gray-400">
                          {values.applicationReason.length}/2000
                        </p>
                      </InputWrapper>
                      <InputWrapper
                        label={t('applyForPost.experienceLabel')}
                        name="experience"
                      >
                        <Field
                          as="textarea"
                          name="experience"
                          rows={4}
                          maxLength={2000}
                          placeholder={t('applyForPost.experiencePlaceholder')}
                          className={`${inputClass} resize-y`}
                        />
                        <p className="text-right text-[11px] text-gray-400">
                          {values.experience.length}/2000
                        </p>
                      </InputWrapper>
                    </div>
                  </section>

                  <div className="mb-7 border-t border-gray-100" />
                  <section className="mb-7">
                    <SectionHeading
                      icon={ShieldCheck}
                      title={t('applyForPost.declarationTitle')}
                      description={t('applyForPost.declarationDesc')}
                    />
                    <label
                      className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition ${values.declarationAccepted ? 'border-green-300 bg-green-50' : 'border-orange-100 bg-orange-50/40 hover:border-orange-300'}`}
                    >
                      <Field
                        type="checkbox"
                        name="declarationAccepted"
                        className="mt-1 h-5 w-5 shrink-0 accent-[#631919]"
                      />
                      <span className="text-xs leading-6 text-gray-700">
                        {t('applyForPost.declarationText')}
                      </span>
                    </label>
                    {touched.declarationAccepted &&
                      errors.declarationAccepted && (
                        <p className="mt-2 text-xs text-red-500">
                          {errors.declarationAccepted}
                        </p>
                      )}
                  </section>

                  <div className="border-t border-gray-100 pt-5">
                    <div className="mb-4 flex items-start gap-2 rounded-xl bg-gray-50 p-3 text-xs leading-5 text-gray-500">
                      <Info
                        size={17}
                        className="mt-0.5 shrink-0 text-orange-500"
                      />
                      {t('applyForPost.reviewHint')}
                    </div>
                    <button
                      type="submit"
                      disabled={
                        isSubmitting ||
                        applicationsLoading ||
                        !values.level ||
                        designationLoading ||
                        designationList.length === 0 ||
                        isAlreadyApplied(values.designation, values.level, {
                          state:
                            values.level === 'NATIONAL' ? null : values.state,
                          district: districtLevels.includes(values.level)
                            ? values.district
                            : null,
                          localUnitName: localLevels.includes(values.level)
                            ? values.localUnitName
                            : null,
                        })
                      }
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#631919] px-5 py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-[#4d1313] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <LoaderCircle size={19} className="animate-spin" />
                          {t('applyForPost.submitting')}
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={19} />
                          {t('applyForPost.submitButton')}
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-[11px] text-gray-400">
                      {t('applyForPost.submitAccurate')}
                    </p>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
          <p className="mt-5 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Rashtriya Adhikar Morcha
          </p>
        </div>
      </main>

      {successData && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[#3D0B0E]/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-orange-100 bg-white p-7 text-center shadow-2xl sm:p-9">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 size={42} strokeWidth={2.5} />
            </div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-green-600">
              {t('applyForPost.successEyebrow')}
            </p>
            <h2 className="mb-3 text-2xl font-black text-[#631919]">
              {t('applyForPost.successTitle')}
            </h2>
            <p className="mb-5 text-sm leading-6 text-gray-500">
              {t('applyForPost.successMessage')}
            </p>
            {successData.applicationNo && (
              <div className="mb-5 rounded-xl bg-orange-50 p-3">
                <p className="text-xs text-gray-500">
                  {t('applyForPost.successApplicationNo')}
                </p>
                <p className="mt-1 font-bold text-[#631919]">
                  {successData.applicationNo}
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSuccessData(null)}
              className="w-full rounded-xl bg-[#631919] py-3.5 text-sm font-black text-white transition hover:bg-[#7a2424]"
            >
              {t('applyForPost.successDone')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplyForPost;
