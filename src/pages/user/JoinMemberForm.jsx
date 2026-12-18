import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Formik, Form } from 'formik';
import toast from 'react-hot-toast';

import {
  Download,
  Share2,
  Flag,
  CheckCircle2,
  LoaderCircle,
  ShieldCheck,
  Users,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

import Navbar from './components/Navbar';
import MemberStep1 from './components/MemberStep1';
import MemberStep2 from './components/MemberStep2';
import MemberStep3 from './components/MemberStep3';

import { addMember, downloadMemberForm } from '../../redux/apis/member';

const getTodayDate = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(date.getTime() - offset * 60000).toISOString().split('T')[0];
};

const initialValues = {
  name: '',
  phoneNumber: '',
  password: '',
  email: '',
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

const JoinMemberForm = () => {
  const dispatch = useDispatch();

  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submittedMemberId, setSubmittedMemberId] = useState(null);
  const [downloading, setDownloading] = useState(false);

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      if (!values.prakoshth) {
        toast.error('Please select a Prakoshth.');
        setStep(2);
        return;
      }

      if (
        !values.acceptedDeclaration1 ||
        !values.acceptedDeclaration2 ||
        !values.declarence?.trim()
      ) {
        toast.error('Please accept both declarations.');
        setStep(3);
        return;
      }

      const formData = new FormData();

      const fields = [
        'name',
        'phoneNumber',
        'password',
        'email',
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
        throw new Error(response?.message || 'Member registration failed.');
      }

      setSubmittedName(values.name);
      setSubmittedMemberId(
        response.data?._id || response.data?.member?._id || null
      );

      setShowSuccess(true);
      setStep(1);
      resetForm();

      toast.success('Membership application submitted successfully.');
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
      toast.error('Application ID not found.');
      return;
    }

    try {
      setDownloading(true);
      await dispatch(downloadMemberForm(submittedMemberId));
    } catch (error) {
      console.error('Download error:', error);
      toast.error('Unable to download application.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    if (!navigator.share) {
      toast.error('Sharing is not supported on this browser.');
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
        toast.error('Unable to share application.');
      }
    }
  };

  const steps = [
    { number: 1, label: 'Personal Details' },
    { number: 2, label: 'Address Details' },
    { number: 3, label: 'Declaration' },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans">
      <Navbar />

      {/* MAIN LAYOUT */}
      <main className="pt-20 lg:h-[100dvh] lg:overflow-hidden">
        <div className="flex flex-col lg:h-[calc(100dvh-5rem)] lg:flex-row">
          {/* LEFT INFORMATION PANEL */}

          <aside className="relative isolate hidden overflow-hidden bg-gradient-to-br from-[#4D1014] via-[#631919] to-[#861F20] text-white lg:sticky lg:top-20 lg:block lg:h-full lg:w-[42%] lg:shrink-0 lg:px-12 lg:py-12 xl:px-16">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -left-20 -top-20 -z-10 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-48 -right-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#FF7700]/10 blur-3xl" />

            <div className="relative mx-auto flex h-full max-w-xl flex-col justify-between gap-10">
              <div>
                {/* Label */}
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-200 backdrop-blur-sm">
                  <Flag size={14} className="text-[#FF7700]" />
                  RAM Membership
                </div>

                {/* Heading */}
                <h1 className="text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl xl:text-6xl">
                  राष्ट्र प्रथम,
                  <span className="mt-2 block text-[#FF8A32]">सदस्य सदैव।</span>
                </h1>

                <p className="mt-6 max-w-md text-base leading-8 text-red-100/80 sm:text-lg">
                  Become a part of Rashtriya Adhikar Morcha. Join our mission
                  and contribute towards a stronger, empowered and responsible
                  society.
                </p>
              </div>

              {/* Decorative membership visual */}
              <div className="relative mx-auto flex w-full max-w-sm items-center justify-center py-2">
                <div className="absolute h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute h-48 w-48 rounded-full border border-white/10" />

                <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-orange-300/30 bg-gradient-to-br from-[#FF9B43] to-[#D84A16] shadow-[0_20px_70px_rgba(255,119,0,0.3)]">
                  <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border border-white/30 bg-[#631919]/90">
                    <span className="text-5xl font-black tracking-tighter text-white">
                      RAM
                    </span>
                    <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.3em] text-orange-200">
                      Together We Rise
                    </span>
                  </div>
                </div>

                <div className="absolute right-2 top-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
                  <Sparkles className="text-[#FF9B43]" size={23} />
                </div>

                <div className="absolute bottom-3 left-2 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
                  <Users className="text-orange-200" size={23} />
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-orange-200/70">
                  Be a part of the movement
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#FF8A32]"
                    />
                    <span className="text-sm font-semibold">
                      Merit-based Opportunity
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-4 backdrop-blur-sm">
                    <ShieldCheck
                      size={20}
                      className="shrink-0 text-[#FF8A32]"
                    />
                    <span className="text-sm font-semibold">
                      Legal Rights Protection
                    </span>
                  </div>
                </div>

                <p className="pt-3 text-xs text-red-100/50">
                  Rashtriya Adhikar Morcha · Official Membership Registration
                </p>
              </div>
            </div>
          </aside>

          {/* RIGHT FORM PANEL - ONLY THIS AREA SCROLLS ON DESKTOP */}
          <section className="min-h-screen flex-1 px-4 py-8 sm:px-8 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:px-10 lg:py-10 xl:px-16">
            <div className="mx-auto w-full max-w-3xl">
              {/* Form heading */}
              <div className="mb-8">
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#D76A23]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF7700]" />
                  Become a member
                </div>

                <h2 className="text-3xl font-black tracking-tight text-[#631919] sm:text-4xl">
                  Membership Registration
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                  Complete the following steps to submit your membership
                  application with Rashtriya Adhikar Morcha.
                </p>
              </div>

              {/* FORM CARD */}
              <div className="overflow-hidden rounded-3xl border border-orange-100/80 bg-white shadow-[0_15px_60px_rgba(99,25,25,0.07)]">
                {/* Card top accent */}
                <div className="h-1.5 bg-gradient-to-r from-[#631919] via-[#FF7700] to-[#F7B34D]" />

                <div className="p-5 sm:p-8 md:p-10">
                  {/* Step indicator */}
                  <div className="mb-10">
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                          Application progress
                        </p>
                        <p className="mt-1 text-sm font-bold text-[#631919]">
                          Step {step} of 3
                        </p>
                      </div>

                      <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#C65C20]">
                        {Math.round((step / 3) * 100)}% Completed
                      </span>
                    </div>

                    <div className="relative flex items-start justify-between">
                      <div className="absolute left-5 right-5 top-5 h-1 rounded-full bg-gray-100" />

                      <div
                        className="absolute left-5 top-5 h-1 rounded-full bg-[#FF7700] transition-all duration-500"
                        style={{
                          width: `${(step - 1) * 50}%`,
                          maxWidth: 'calc(100% - 40px)',
                        }}
                      />

                      {steps.map((item) => (
                        <div
                          key={item.number}
                          className="relative z-10 flex w-1/3 flex-col items-center"
                        >
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full border-4 text-sm font-black transition-all duration-300 ${
                              step >= item.number
                                ? 'border-orange-100 bg-[#FF7700] text-white shadow-md shadow-orange-200'
                                : 'border-gray-100 bg-white text-gray-400'
                            }`}
                          >
                            {step > item.number ? (
                              <CheckCircle2 size={18} />
                            ) : (
                              item.number
                            )}
                          </div>

                          <span
                            className={`mt-3 text-center text-[10px] font-bold sm:text-xs ${
                              step >= item.number
                                ? 'text-[#631919]'
                                : 'text-gray-400'
                            }`}
                          >
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Formik */}
                  <Formik initialValues={initialValues} onSubmit={handleSubmit}>
                    {({ isSubmitting }) => (
                      <Form>
                        {step === 1 && (
                          <MemberStep1 nextStep={() => setStep(2)} />
                        )}

                        {step === 2 && (
                          <MemberStep2
                            prevStep={() => setStep(1)}
                            nextStep={() => setStep(3)}
                          />
                        )}

                        {step === 3 && (
                          <MemberStep3
                            prevStep={() => setStep(2)}
                            isSubmitting={isSubmitting}
                          />
                        )}
                      </Form>
                    )}
                  </Formik>
                </div>
              </div>

              {/* Bottom information */}
              <div className="mt-6 flex flex-col items-center justify-between gap-3 pb-6 text-center sm:flex-row sm:text-left">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <ShieldCheck size={15} className="text-green-600" />
                  Your application details are submitted securely.
                </div>

                <span className="text-xs font-semibold text-[#631919]/60">
                  © {new Date().getFullYear()} Rashtriya Adhikar Morcha
                </span>
              </div>
            </div>
          </section>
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
                <button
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
                </button>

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
