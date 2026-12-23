import React, { useEffect, useState } from 'react';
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

import Navbar from './components/Navbar';
import { fetchStateList, fetchDistrictList } from '../../redux/apis/stateDist';
import { fetchDesignationList } from '../../redux/apis/designation';
import {
  applyForPosition,
  fetchMyPositionApplications,
} from '../../redux/apis/positionApplication';

const LEVELS = [
  { value: 'NATIONAL', label: 'National' },
  { value: 'STATE', label: 'State' },
  { value: 'DISTRICT', label: 'District' },
  { value: 'NAGAR_NIKAY', label: 'Nagar Nikay' },
  { value: 'BLOCK', label: 'Block' },
  { value: 'GRAM_PANCHAYAT', label: 'Gram Panchayat' },
  { value: 'TEHSIL', label: 'Tehsil' },
];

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

const validationSchema = Yup.object({
  designation: Yup.string().required('Please select a designation'),
  level: Yup.string()
    .oneOf(LEVELS.map((x) => x.value))
    .required('Please select an organizational level'),
  state: Yup.string().when('level', {
    is: (level) => Boolean(level && level !== 'NATIONAL'),
    then: (schema) => schema.required('Please select a state'),
    otherwise: (schema) => schema.notRequired(),
  }),
  district: Yup.string().when('level', {
    is: (level) => districtLevels.includes(level),
    then: (schema) => schema.required('Please select a district'),
    otherwise: (schema) => schema.notRequired(),
  }),
  localUnitName: Yup.string().when('level', {
    is: (level) => localLevels.includes(level),
    then: (schema) => schema.trim().required('Local unit name is required'),
    otherwise: (schema) => schema.notRequired(),
  }),
  applicationReason: Yup.string()
    .trim()
    .min(20, 'Please write at least 20 characters')
    .max(2000)
    .required('Application reason is required'),
  experience: Yup.string().max(2000).notRequired(),
  declarationAccepted: Yup.boolean().oneOf(
    [true],
    'Please accept the declaration'
  ),
});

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
  const dispatch = useDispatch();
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
            response?.message || 'Unable to load your applications'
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
            error?.message || 'Unable to load your previous applications'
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
        else toast.error(stateResponse?.message || 'Failed to load states');
      } catch (error) {
        if (active) toast.error(error?.message || 'Unable to load form data');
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
      else toast.error(response?.message || 'Failed to load districts');
    } catch (error) {
      toast.error(error?.message || 'Unable to load districts');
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
        toast.error(
          'You have already applied for this position at this level and location.'
        );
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
        throw new Error(response?.message || 'Application submission failed');
      const application = response?.data?.application || response?.data || {};
      setSuccessData({ applicationNo: application.applicationNo || '' });
      setMyApplications((previous) => [application, ...previous]);
      resetForm();
      setDistrictList([]);
      toast.success('Position application submitted successfully.');
    } catch (error) {
      console.error('Position application error:', error);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          'Unable to submit application'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans">
      <Navbar />
      <main className="px-4 pb-10 pt-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <header className="mb-7 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#D76A23] shadow-sm">
              <Flag size={15} /> Rashtriya Adhikar Morcha
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[#631919] sm:text-3xl lg:text-4xl">
              Apply for a Position
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Select the designation and organizational area for which you want
              to apply. Your application will be reviewed by the authorized
              party office.
            </p>
          </header>

          <section className="mb-6 rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#631919]">
                  Your Previous Position Applications
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Check the posts you have already applied for.
                </p>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#A64A13]">
                {myApplications.length} Applied
              </span>
            </div>
            {applicationsLoading ? (
              <p className="py-4 text-center text-sm text-gray-500">
                Loading your applications...
              </p>
            ) : myApplications.length === 0 ? (
              <p className="rounded-xl bg-gray-50 p-4 text-center text-sm text-gray-500">
                You have not applied for any position yet.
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
                            'Position application'}
                          {designation.nameHi ? ` / ${designation.nameHi}` : ''}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {levelLabel}
                          {place ? ` • ${place}` : ''}
                        </p>
                        {application.applicationNo && (
                          <p className="mt-1 text-[11px] text-gray-400">
                            Application No: {application.applicationNo}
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
                      title="Position Details"
                      description="Choose the designation and level at which you wish to serve."
                    />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <InputWrapper
                        label="Organizational Level / संगठनात्मक स्तर"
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
                                    'Unable to load designations'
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
                                error?.message || 'Unable to load designations'
                              );
                            } finally {
                              setDesignationLoading(false);
                            }
                          }}
                        >
                          <option value="">Select level first</option>
                          {LEVELS.map((item) => (
                            <option key={item.value} value={item.value}>
                              {item.label}
                            </option>
                          ))}
                        </Field>
                      </InputWrapper>
                      <InputWrapper
                        label="Designation / पद"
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
                              ? 'Select level first'
                              : designationLoading
                                ? 'Loading designations...'
                                : 'Select designation'}
                          </option>
                          {designationList.map((item) => (
                            <option key={item._id} value={item._id}>
                              {item.nameEn ||
                                item.designationName ||
                                item.name ||
                                'Unnamed designation'}
                              {item.nameHi ? ` / ${item.nameHi}` : ''}
                            </option>
                          ))}
                        </Field>
                        {values.level &&
                          !designationLoading &&
                          designationList.length === 0 && (
                            <p className="ml-1 text-xs text-amber-600">
                              No active designations are available for this
                              level.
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
                              You have already applied for this post at the
                              selected level and location.
                            </p>
                          )}
                      </InputWrapper>
                    </div>
                  </section>

                  <div className="mb-7 border-t border-gray-100" />
                  <section className="mb-7">
                    <SectionHeading
                      icon={MapPin}
                      title="Requested Area"
                      description="Select the geographical jurisdiction for the requested position."
                    />
                    {!values.level && (
                      <div className="mb-3 rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-700">
                        Select an organizational level to see the required
                        location fields.
                      </div>
                    )}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {values.level && values.level !== 'NATIONAL' && (
                        <InputWrapper
                          label="State / राज्य"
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
                                ? 'Loading states...'
                                : 'Select state'}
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
                          label="District / जिला"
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
                                ? 'Select state first'
                                : districtsLoading
                                  ? 'Loading districts...'
                                  : 'Select district'}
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
                            label="Local Unit Name / स्थानीय इकाई का नाम"
                            required
                            name="localUnitName"
                          >
                            <Field
                              name="localUnitName"
                              className={inputClass}
                              placeholder="Enter local unit name"
                            />
                          </InputWrapper>
                          <InputWrapper
                            label="Local Unit Code / स्थानीय इकाई कोड"
                            name="localUnitCode"
                          >
                            <Field
                              name="localUnitCode"
                              className={inputClass}
                              placeholder="Code if available (optional)"
                            />
                          </InputWrapper>
                        </>
                      )}
                    </div>
                    {values.level === 'NATIONAL' && (
                      <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-700">
                        National-level applications do not require state or
                        district selection.
                      </div>
                    )}
                  </section>

                  <div className="mb-7 border-t border-gray-100" />
                  <section className="mb-7">
                    <SectionHeading
                      icon={FileText}
                      title="Application Information"
                      description="Explain why you are applying and share relevant experience."
                    />
                    <div className="space-y-4">
                      <InputWrapper
                        label="Why do you want this position? / आप इस पद के लिए आवेदन क्यों करना चाहते हैं?"
                        required
                        name="applicationReason"
                      >
                        <Field
                          as="textarea"
                          name="applicationReason"
                          rows={5}
                          maxLength={2000}
                          placeholder="Describe your motivation, contribution and plans..."
                          className={`${inputClass} resize-y`}
                        />
                        <p className="text-right text-[11px] text-gray-400">
                          {values.applicationReason.length}/2000
                        </p>
                      </InputWrapper>
                      <InputWrapper
                        label="Previous Experience / पूर्व अनुभव"
                        name="experience"
                      >
                        <Field
                          as="textarea"
                          name="experience"
                          rows={4}
                          maxLength={2000}
                          placeholder="Mention your organizational or social experience (optional)..."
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
                      title="Declaration"
                      description="Confirm that the information provided is accurate."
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
                        I declare that the information provided in this
                        application is true and correct to the best of my
                        knowledge. I understand that submitting this application
                        does not guarantee appointment to the requested position
                        and that the decision will be made by the authorized
                        party authority.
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
                      Your application will be submitted for review. You can
                      check its status from your member dashboard.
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
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={19} />
                          Submit Position Application
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-[11px] text-gray-400">
                      By submitting, you confirm that all information is
                      accurate.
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
              Application received
            </p>
            <h2 className="mb-3 text-2xl font-black text-[#631919]">
              Application submitted!
            </h2>
            <p className="mb-5 text-sm leading-6 text-gray-500">
              Your position application has been submitted successfully. The
              authorized party office will review it.
            </p>
            {successData.applicationNo && (
              <div className="mb-5 rounded-xl bg-orange-50 p-3">
                <p className="text-xs text-gray-500">Application number</p>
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
              DONE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplyForPost;
