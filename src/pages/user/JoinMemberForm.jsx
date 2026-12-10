import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Navbar from './components/Navbar';
import {
  Download,
  Share2,
  UserPlus,
  Flag,
  X,
  Menu,
  CheckCircle2,
} from 'lucide-react';

import { addMember } from '../../redux/apis/member';
import { downloadMemberForm } from '../../redux/apis/member';
import MemberStep1 from './components/MemberStep1';
import MemberStep2 from './components/MemberStep2';

const JoinMemberForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [submittedMemberId, setSubmittedMemberId] = useState(null);

  const initialValues = {
    name: '',
    phoneNumber: '',
    voterId: '',
    fatherOrHusbandName: '',
    age: '',
    address: '',
    pinCode: '',
    state: '',
    district: '',
    constituency: '',
    pollingStation: '',
    prakoshth: '',
    location: '',
    formDate: new Date().toISOString().split('T')[0],
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    dispatch(addMember(values)).then((res) => {
      if (res.success) {
        setSubmittedName(values.name);
        setSubmittedMemberId(res.data?._id); // Save memberId for download
        setShowSuccess(true);
        resetForm();
        setStep(1);
      } else {
        toast.error(res.message || 'Submission failed');
      }
      setSubmitting(false);
    });
  };

  const theme = {
    maroon: 'bg-[#631919]',
    maroonText: 'text-[#631919]',
    maroonBorder: 'border-[#631919]',
    saffron: 'bg-[#FF7700]',
    saffronText: 'text-[#FF7700]',
    goldText: 'text-[#D4AF37]',
  };

  //   const { loading } = useSelector((state) => state.loading);

  const handleDownload = () => {
    if (!submittedMemberId) {
      toast.error('No member selected for download');
      return;
    }
    dispatch(downloadMemberForm(submittedMemberId));
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Join Our Platform',
      text: 'Check this out!',
      url: window.location.href, // or your specific page URL
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        console.log('Shared successfully');
      } catch (err) {
        console.log('Share cancelled or failed', err);
      }
    } else {
      alert('Sharing not supported on this browser');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans relative">
      {/* --- NAVIGATION --- */}
      <Navbar />

      {/* --- FORM LAYOUT --- */}
      <div className="flex flex-col lg:flex-row pt-20 min-h-screen">
        {/* Left Branding Sidebar */}
        <div className="lg:w-2/5 bg-[#631919] p-10 lg:p-20 flex flex-col justify-center text-white relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-orange-400 text-xs font-black tracking-widest uppercase border border-white/10">
              <Flag size={14} /> New Membership
            </div>
            <h2 className="text-4xl lg:text-6xl font-black leading-[1.1]">
              राष्ट्र प्रथम, <br />
              <span className="text-[#FF7700] block mt-2 md:mt-6">
                सदस्य सदैव।
              </span>
            </h2>
            <p className="text-lg text-red-100/70 max-w-md leading-relaxed">
              Become a verified member of RAM and lead the change in your
              constituency.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-[#FF7700]" />
                <span className="font-bold">Merit-based Opportunity</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-[#FF7700]" />
                <span className="font-bold">Legal Rights Protection</span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-20 -left-20 text-[20rem] font-black text-white/5 select-none pointer-events-none">
            RAM
          </div>
        </div>

        {/* Right Form Area */}
        <div className="lg:w-3/5 p-4 md:p-12 lg:p-20 flex items-center justify-center">
          <div className="w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl p-6 md:p-12 border border-orange-50">
            <div className="flex items-center justify-between mb-12 max-w-xs mx-auto relative">
              <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-100 -z-0"></div>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-black z-10 border-4 transition-all ${step >= 1 ? 'bg-[#FF7700] border-orange-100 text-white' : 'bg-white border-gray-100 text-gray-300'}`}
              >
                1
              </div>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-black z-10 border-4 transition-all ${step === 2 ? 'bg-[#FF7700] border-orange-100 text-white' : 'bg-white border-gray-100 text-gray-300'}`}
              >
                2
              </div>
            </div>

            <Formik initialValues={initialValues} onSubmit={handleSubmit}>
              {({ isSubmitting }) => (
                <Form>
                  {step === 1 && <MemberStep1 nextStep={() => setStep(2)} />}
                  {step === 2 && (
                    <MemberStep2
                      prevStep={() => setStep(1)}
                      isSubmitting={isSubmitting}
                    />
                  )}
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>

      {/* --- SUCCESS POPUP --- */}
      {showSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#631919]/60 backdrop-blur-md animate-in fade-in"
            onClick={() => setShowSuccess(false)}
          ></div>
          <div className="relative bg-white w-full max-w-md rounded-[3rem] p-10 text-center shadow-2xl border-4 border-[#F49D1A] animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} strokeWidth={3} />
            </div>
            <h3 className="text-3xl font-black text-[#631919] mb-2">
              जय हिन्द, {submittedName}!
            </h3>
            <p className="text-[#FF7700] font-bold text-lg mb-4">
              Submission Successful
            </p>
            <p className="text-gray-500 text-sm mb-8 italic">
              "Building a stronger nation, together."
            </p>
            <div className="space-y-3">
              <button
                className="w-full bg-[#631919] text-white py-4 rounded-2xl font-black"
                onClick={() => setShowSuccess(false)}
              >
                GO TO HOME
              </button>
              <div className="flex gap-2">
                <button
                  onClick={handleDownload}
                  //   disabled={loading || !submittedMemberId}
                  className="flex-1 border-2 border-gray-100 py-3 rounded-xl font-bold text-gray-500 flex items-center justify-center gap-2"
                >
                  <Download size={18} />{' '}
                  {/* {loading ? 'Downloading...' : 'Download'} */}
                </button>
                <button
                  onClick={handleShare}
                  className="flex-1 border-2 border-gray-100 py-3 rounded-xl font-bold text-gray-500 flex items-center justify-center gap-2"
                >
                  <Share2 size={16} /> SHARE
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
