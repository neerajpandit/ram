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

  // Frontend-only declaration checkbox states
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

  // Submit membership application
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

      // Generate date automatically at submission time
      formData.append('formDate', getTodayDate());

      // Append photograph as a file
      if (values.avatar instanceof File) {
        formData.append('avatar', values.avatar, values.avatar.name);
      }

      // Debug: inspect submitted field names (remove after testing)
      // for (const [key, value] of formData.entries()) {
      //   console.log(key, value);
      // }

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

  // Download membership application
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

  // Share registration page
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

  return (
    <div className="relative min-h-screen bg-[#FFFBF5] font-sans">
      <Navbar />

      <div className="flex min-h-screen flex-col pt-20 lg:flex-row">
        {/* LEFT SIDEBAR */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-[#631919] p-8 text-white sm:p-12 lg:w-2/5 lg:p-20">
          <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-orange-400">
              <Flag size={14} />
              New Membership
            </div>

            <h2 className="text-4xl font-black leading-tight lg:text-6xl">
              राष्ट्र प्रथम,
              <span className="mt-2 block text-[#FF7700] md:mt-6">
                सदस्य सदैव।
              </span>
            </h2>

            <p className="max-w-md text-lg leading-relaxed text-red-100/70">
              Become a verified member of RAM and lead the change in your
              constituency.
            </p>

            <div className="space-y-4 pt-4">
              {['Merit-based Opportunity', 'Legal Rights Protection'].map(
                (item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#FF7700]" />
                    <span className="font-bold">{item}</span>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-20 -left-20 select-none text-[20rem] font-black text-white/5">
            RAM
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="flex items-center justify-center p-4 sm:p-8 lg:w-3/5 lg:p-12 xl:p-20">
          <div className="w-full max-w-2xl rounded-[2rem] border border-orange-50 bg-white p-5 shadow-2xl sm:rounded-[3rem] sm:p-10 md:p-12">
            {/* FORM HEADER */}
            <div className="mb-8">
              <h1 className="text-2xl font-black text-[#631919]">
                Membership Registration
              </h1>

              <p className="mt-1 text-sm text-gray-400">
                Complete all three steps to become a RAM member.
              </p>
            </div>

            {/* THREE-STEP INDICATOR */}
            <div className="relative mx-auto mb-10 flex max-w-xs items-center justify-between">
              <div className="absolute left-0 right-0 top-5 h-0.5 bg-gray-100" />

              <div
                className="absolute left-0 top-5 h-0.5 bg-[#FF7700] transition-all duration-300"
                style={{
                  width: `${((step - 1) / 2) * 100}%`,
                }}
              />

              {[1, 2, 3].map((number) => (
                <div
                  key={number}
                  className={`z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 font-black transition-all ${
                    step >= number
                      ? 'border-orange-100 bg-[#FF7700] text-white'
                      : 'border-gray-100 bg-white text-gray-300'
                  }`}
                >
                  {number}
                </div>
              ))}
            </div>

            {/* FORMIK */}
            <Formik initialValues={initialValues} onSubmit={handleSubmit}>
              {({ isSubmitting }) => (
                <Form>
                  {step === 1 && <MemberStep1 nextStep={() => setStep(2)} />}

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
      </div>

      {/* SUCCESS MODAL */}
      {showSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#631919]/60 backdrop-blur-md"
            onClick={() => setShowSuccess(false)}
          />

          <div className="relative w-full max-w-md rounded-[2.5rem] border-4 border-[#F49D1A] bg-white p-8 text-center shadow-2xl sm:p-10">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 size={40} strokeWidth={3} />
            </div>

            <h3 className="mb-2 text-3xl font-black text-[#631919]">
              जय हिन्द, {submittedName}!
            </h3>

            <p className="mb-4 text-lg font-bold text-[#FF7700]">
              Submission Successful
            </p>

            <p className="mb-8 text-sm text-gray-500">
              Your membership application has been submitted successfully.
            </p>

            <div className="space-y-3">
              <button
                type="button"
                className="w-full rounded-2xl bg-[#631919] py-4 font-black text-white hover:bg-[#7a2424]"
                onClick={() => setShowSuccess(false)}
              >
                GO TO HOME
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading || !submittedMemberId}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-gray-100 py-3 font-bold text-gray-600 disabled:opacity-50"
                >
                  {downloading ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <Download size={18} />
                  )}
                  DOWNLOAD
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-gray-100 py-3 font-bold text-gray-600"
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
