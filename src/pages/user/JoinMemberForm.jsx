// import React, { useState } from 'react';
// import { Formik, Form } from 'formik';
// import { useDispatch } from 'react-redux';
// import { Link } from 'react-router-dom';
// import toast from 'react-hot-toast';
// import { User, ShieldCheck, CheckCircle2, Menu, X, Flag,ArrowLeft , UserPlus } from 'lucide-react';

// import MemberStep1 from './components/MemberStep1';
// import MemberStep2 from './components/MemberStep2';
// import { addMember } from '../../redux/apis/member';

// const JoinMemberForm = () => {
//   const dispatch = useDispatch();
//   const [step, setStep] = useState(1);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const initialValues = {
//     name: '', phoneNumber: '', voterId: '', fatherOrHusbandName: '',
//     age: '', address: '', pinCode: '', state: '', district: '',
//     constituency: '', pollingStation: '', prakoshth: '', location: '',
//     formDate: new Date().toISOString().split('T')[0],
//   };

//   const handleSubmit = (values, { setSubmitting, resetForm }) => {
//     dispatch(addMember(values)).then((res) => {
//       if (res.success) {
//         toast.success(res.message || 'Welcome to the RAM Family!');
//         resetForm();
//         setStep(1);
//       } else {
//         toast.error(res.message || 'Submission failed');
//       }
//       setSubmitting(false);
//     });
//   };
//   const theme = {
//     maroon: 'bg-[#631919]',
//     maroonText: 'text-[#631919]',
//     maroonBorder: 'border-[#631919]',
//     saffron: 'bg-[#FF7700]', // Vibrant orange from your logo top bar
//     saffronText: 'text-[#FF7700]',
//     goldText: 'text-[#D4AF37]', // Gold color from the bow/wreath
//   };

//   return (
//     <div className="min-h-screen bg-[#FFFBF5] font-sans">
//       {/* --- SHARED NAVBAR FROM LANDING PAGE --- */}
//       <nav className="fixed w-full z-[100] bg-white/90 backdrop-blur-md border-b-2 border-[#FF7700] shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between h-20 items-center">
//             {/* Logo Section */}
//             <div className="flex items-center gap-3">
//               <div
//                 className={`w-12 h-12 ${theme.maroon} rounded-lg flex items-center justify-center border-2 border-[#D4AF37] shadow-md`}
//               >
//                 <img src="/logo_ram.png" alt="" />
//                 <br />
//                 {/* <span className="text-white">RAM</span> */}
//               </div>
//               <div className="hidden sm:block">
//                 <h1
//                   className={`text-xl font-black ${theme.maroonText} leading-none`}
//                 >
//                   राष्ट्रीय अधिकार मोर्चा
//                 </h1>
//                 {/* <p className="text-[12px] uppercase tracking-widest font-bold text-orange-600">
//                        RAM
//                      </p> */}
//               </div>
//             </div>

//             {/* Desktop Menu */}
//             <div className="hidden md:flex items-center gap-8 font-bold text-gray-700">
//               <a
//                 href="/"
//                 className="hover:text-orange-600 transition-colors"
//               >
//                 Home
//               </a>
//               <a
//                 href="#vision"
//                 className="hover:text-orange-600 transition-colors"
//               >
//                 Our Vision
//               </a>
//               <a
//                 href="#initiatives"
//                 className="hover:text-orange-600 transition-colors"
//               >
//                 Initiatives
//               </a>

//               <button
//                 onClick={() => navigate('/join-as-member')}
//                 className={`${theme.maroon} text-white px-6 py-2.5 rounded-full flex items-center gap-2 hover:shadow-lg active:scale-95 transition-all`}
//               >
//                 <UserPlus size={18} /> Join Now
//               </button>
//             </div>

//             {/* Mobile Toggle */}
//             <div className="md:hidden">
//               <button
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 className="p-2 text-gray-600"
//               >
//                 {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile Menu Dropdown */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-white border-b border-gray-200 p-4 space-y-4 shadow-xl">
//             <a href="#vision" className="block font-bold text-gray-800">
//               Our Vision
//             </a>
//             <a href="#initiatives" className="block font-bold text-gray-800">
//               Initiatives
//             </a>
//             <button
//               onClick={() => navigate('/join-as-member')}
//               className={`w-full ${theme.maroon} text-white py-3 rounded-xl font-bold`}
//             >
//               Become a Member
//             </button>
//           </div>
//         )}
//       </nav>

//       {/* --- PAGE CONTENT --- */}
//       <div className="flex flex-col lg:flex-row pt-20 min-h-screen">
//         {/* LEFT SIDE: Identity & Vision (Sticky on Desktop) */}
//         <div className="lg:w-2/5 bg-[#631919] p-8 lg:p-16 flex flex-col justify-center text-white relative overflow-hidden">
//           <div className="relative z-10 space-y-8">
//             <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-orange-400 text-xs font-black tracking-widest uppercase border border-white/10">
//               <Flag size={14} /> Join the Movement
//             </div>
//             <h2 className="text-4xl lg:text-6xl font-black leading-[1.1]">
//               शक्तिशाली <span className="text-[#FF7700]">नेतृत्व</span>,<br />
//               सशक्त भारत।
//             </h2>
//             <p className="text-lg text-red-100/70 max-w-md leading-relaxed">
//               Complete your registration to get your digital membership ID and
//               connect with your local constituency leaders.
//             </p>

//             <div className="space-y-4 pt-4">
//               <BenefitItem text="Direct access to party events" />
//               <BenefitItem text="Official digital ID card" />
//               <BenefitItem text="Vote in internal policy surveys" />
//             </div>
//           </div>
//           {/* Background Decorative RAM text */}
//           <div className="absolute -bottom-10 -left-10 text-[15rem] font-black text-white/5 select-none pointer-events-none">
//             RAM
//           </div>
//         </div>

//         {/* RIGHT SIDE: Responsive Form Container */}
//         <div className="lg:w-3/5 p-4 md:p-12 lg:p-20 flex items-center justify-center">
//           <div className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl shadow-maroon/5 p-6 md:p-10 border border-orange-50">
//             {/* Step Progress Bar */}
//             <div className="flex items-center justify-between mb-12 max-w-xs mx-auto relative">
//               <div className="absolute top-5 left-0 w-full h-0.5 bg-gray-100 -z-0"></div>
//               <StepIndicator active={step >= 1} number="1" label="Details" />
//               <StepIndicator active={step === 2} number="2" label="Prakoshth" />
//             </div>

//             <Formik initialValues={initialValues} onSubmit={handleSubmit}>
//               {({ isSubmitting }) => (
//                 <Form className="space-y-6">
//                   {step === 1 && <MemberStep1 nextStep={() => setStep(2)} />}
//                   {step === 2 && (
//                     <MemberStep2
//                       prevStep={() => setStep(1)}
//                       isSubmitting={isSubmitting}
//                     />
//                   )}
//                 </Form>
//               )}
//             </Formik>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const BenefitItem = ({ text }) => (
//   <div className="flex items-center gap-3">
//     <div className="bg-[#FF7700] p-1 rounded-full"><CheckCircle2 size={14} className="text-white" /></div>
//     <span className="font-bold text-sm text-red-50">{text}</span>
//   </div>
// );

// const StepIndicator = ({ active, number, label }) => (
//   <div className="flex flex-col items-center gap-2 relative z-10">
//     <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black border-4 transition-all duration-300 ${
//       active ? 'bg-[#FF7700] border-orange-100 text-white shadow-lg' : 'bg-white border-gray-50 text-gray-300'
//     }`}>
//       {number}
//     </div>
//     <span className={`text-[10px] font-black uppercase tracking-widest ${active ? 'text-[#631919]' : 'text-gray-300'}`}>
//       {label}
//     </span>
//   </div>
// );

// export default JoinMemberForm;


import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Formik, Form } from 'formik';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
      <nav className="fixed w-full z-[100] bg-white/90 backdrop-blur-md border-b-2 border-[#FF7700] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo Section */}
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 ${theme.maroon} rounded-lg flex items-center justify-center border-2 border-[#D4AF37] shadow-md`}
              >
                <img src="/logo_ram.png" alt="RAM Logo" />
              </div>
              <div className="">
                <h1
                  className={`text-xl font-black ${theme.maroonText} leading-none`}
                >
                  राष्ट्रीय अधिकार मोर्चा
                </h1>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 font-bold text-gray-700">
              <a href="/" className="hover:text-orange-600 transition-colors">
                Home
              </a>
              <a
                href="#vision"
                className="hover:text-orange-600 transition-colors"
              >
                Our Vision
              </a>
              <a
                href="#initiatives"
                className="hover:text-orange-600 transition-colors"
              >
                Initiatives
              </a>

              <button
                onClick={() => navigate('/join-as-member')}
                className={`${theme.maroon} text-white px-6 py-2.5 rounded-full flex items-center gap-2 hover:shadow-lg active:scale-95 transition-all`}
              >
                <UserPlus size={18} /> Join Now
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-gray-600"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 p-4 space-y-4 shadow-xl">
            <a href="/" className="block font-bold text-gray-800">
              Home
            </a>
            <a href="#vision" className="block font-bold text-gray-800">
              Our Vision
            </a>
            <a href="#initiatives" className="block font-bold text-gray-800">
              Initiatives
            </a>
            <button
              onClick={() => navigate('/join-as-member')}
              className={`w-full ${theme.maroon} text-white py-3 rounded-xl font-bold`}
            >
              Become a Member
            </button>
          </div>
        )}
      </nav>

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