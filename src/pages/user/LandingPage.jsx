// import React, { useState } from 'react';
// import {
//   UserPlus,
//   Flag,
//   ShieldCheck,
//   Users,
//   ChevronRight,
//   Menu,
//   X,
//   ArrowRight,
//   MapPin,
//   Calendar
// } from 'lucide-react';

// const LandingPage = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Custom RAM Theme Colors
//   const theme = {
//     maroon: 'bg-[#631919]',
//     maroonText: 'text-[#631919]',
//     maroonBorder: 'border-[#631919]',
//     saffron: 'bg-[#FF7700]', // Vibrant orange from your logo top bar
//     saffronText: 'text-[#FF7700]',
//     goldText: 'text-[#D4AF37]', // Gold color from the bow/wreath
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 font-sans selection:bg-orange-200">
//       {/* --- NAVIGATION --- */}
//       <nav className="fixed w-full z-[100] bg-white/90 backdrop-blur-md border-b-2 border-[#FF7700] shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between h-20 items-center">
//             {/* Logo Section */}
//             <div className="flex items-center gap-3">
//               <div
//                 className={`w-12 h-12 ${theme.maroon} rounded-lg flex items-center justify-center border-2 border-[#D4AF37] shadow-md`}
//               >
//                 <span className="text-white font-bold text-xl">RAM</span>
//               </div>
//               <div className="hidden sm:block">
//                 <h1
//                   className={`text-xl font-black ${theme.maroonText} leading-none`}
//                 >
//                   राष्ट्रीय अधिकार मोर्चा
//                 </h1>
//                 <p className="text-[10px] uppercase tracking-widest font-bold text-orange-600">
//                   RAM Political Party
//                 </p>
//               </div>
//             </div>

//             {/* Desktop Menu */}
//             <div className="hidden md:flex items-center gap-8 font-bold text-gray-700">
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
//               className={`w-full ${theme.maroon} text-white py-3 rounded-xl font-bold`}
//             >
//               Become a Member
//             </button>
//           </div>
//         )}
//       </nav>

//       {/* --- HERO SECTION --- */}
//       <section className="relative pt-32 pb-20 lg:pt-52 lg:pb-40 px-4 overflow-hidden">
//         {/* Background Accents */}
//         <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-orange-50 -z-10 skew-x-[-12deg] translate-x-32 hidden lg:block"></div>

//         <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
//           <div className="text-center lg:text-left space-y-8">
//             <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-orange-100 text-orange-600 text-sm font-black tracking-wide">
//               <Flag size={16} /> नवनिर्माण की ओर अग्रसर
//             </div>
//             <h2
//               className={`text-5xl md:text-7xl lg:text-8xl font-black ${theme.maroonText} leading-[1]`}
//             >
//               शौर्य, सेवा, <br />
//               <span className={theme.saffronText}>समर्पण।</span>
//             </h2>
//             <p className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
//               Join the <b>Rashtriya Adarsh Mission (RAM)</b>. We are a movement
//               dedicated to the empowerment of every citizen through justice and
//               rights.
//             </p>

//             <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
//               <button
//                 className={`group bg-[#FF7700] text-white px-10 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-orange-200 hover:bg-orange-600 transition-all active:scale-95`}
//               >
//                 BECOME A MEMBER
//                 <ChevronRight className="group-hover:translate-x-1 transition-transform" />
//               </button>
//               <button
//                 className={`px-10 py-5 rounded-2xl font-bold text-lg border-2 ${theme.maroonBorder} ${theme.maroonText} hover:bg-red-50 transition-colors`}
//               >
//                 Our Manifesto
//               </button>
//             </div>
//           </div>

//           {/* Visual Element */}
//           <div className="relative group">
//             <div className="absolute -inset-4 bg-gradient-to-tr from-orange-400 to-red-800 rounded-[3rem] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity"></div>
//             <div className="relative bg-white p-4 rounded-[3rem] shadow-2xl border border-white">
//               <img
//                 src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1000"
//                 alt="Community Leadership"
//                 className="rounded-[2.5rem] w-full h-[350px] md:h-[500px] object-cover"
//               />
//               <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden sm:flex items-center gap-4">
//                 <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center text-white">
//                   <Users size={28} />
//                 </div>
//                 <div>
//                   <p className="text-2xl font-black text-gray-900">10L+</p>
//                   <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
//                     Global Supporters
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* --- FEATURES BENTO GRID --- */}
//       <section className="py-24 px-4 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className={`text-4xl font-black ${theme.maroonText} mb-4`}>
//               Our Core Pillars
//             </h2>
//             <div className="w-24 h-2 bg-orange-500 mx-auto rounded-full"></div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
//             {/* Main Feature */}
//             <div className="md:col-span-8 bg-slate-900 rounded-[2.5rem] p-10 text-white flex flex-col justify-end relative overflow-hidden h-[400px]">
//               <div className="absolute top-0 right-0 p-10 opacity-20">
//                 <ShieldCheck size={200} />
//               </div>
//               <div className="relative z-10">
//                 <span className="text-orange-400 font-bold tracking-widest uppercase text-sm">
//                   Transparency
//                 </span>
//                 <h3 className="text-4xl font-black mt-2 mb-4">
//                   Digital Rights & Security
//                 </h3>
//                 <p className="text-slate-400 text-lg max-w-md">
//                   Every member's voice is protected. We use advanced digital
//                   tools to ensure internal party democracy.
//                 </p>
//               </div>
//             </div>

//             {/* Small Feature 1 */}
//             <div className="md:col-span-4 bg-orange-500 rounded-[2.5rem] p-8 text-white flex flex-col justify-between">
//               <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
//                 <MapPin size={24} />
//               </div>
//               <div>
//                 <h3 className="text-2xl font-black mb-2">Booth Level</h3>
//                 <p className="font-medium opacity-90">
//                   Micro-management at every polling station.
//                 </p>
//               </div>
//             </div>

//             {/* Small Feature 2 */}
//             <div className="md:col-span-4 bg-white border border-gray-200 rounded-[2.5rem] p-8 shadow-sm flex flex-col justify-between">
//               <div
//                 className={`w-12 h-12 ${theme.maroon} text-white rounded-xl flex items-center justify-center`}
//               >
//                 <Calendar size={24} />
//               </div>
//               <div>
//                 <h3 className={`text-2xl font-black ${theme.maroonText} mb-2`}>
//                   Events
//                 </h3>
//                 <p className="text-gray-500 font-medium">
//                   Join our daily rallies and public discussions.
//                 </p>
//               </div>
//             </div>

//             {/* Action Feature */}
//             <div className="md:col-span-8 bg-[#fdf2f2] rounded-[2.5rem] p-10 border border-red-100 group">
//               <div className="flex flex-col md:flex-row items-center justify-between gap-8">
//                 <div className="space-y-4">
//                   <h3 className={`text-3xl font-black ${theme.maroonText}`}>
//                     Ready to fill the form?
//                   </h3>
//                   <p className="text-gray-600">
//                     It takes less than 2 minutes to become a verified member.
//                   </p>
//                   <button
//                     className={`${theme.maroon} text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 group-hover:gap-4 transition-all`}
//                   >
//                     Start Membership Form <ArrowRight size={20} />
//                   </button>
//                 </div>
//                 <div className="text-9xl font-black text-red-100 select-none">
//                   RAM
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* --- FOOTER --- */}
//       <footer className={`${theme.maroon} text-white py-20 px-4`}>
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
//           <div className="max-w-xs space-y-6">
//             <div className="flex items-center gap-3">
//               <div className="w-10 h-10 bg-white rounded flex items-center justify-center font-bold text-[#631919]">
//                 R
//               </div>
//               <span className="text-2xl font-black tracking-tighter">
//                 RAM PARTY
//               </span>
//             </div>
//             <p className="text-red-100/60 leading-relaxed font-medium">
//               Dedicated to building an ideal society based on the principles of
//               justice, rights, and equality.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
//             <div className="space-y-4">
//               <h4 className="text-orange-400 font-black uppercase text-xs tracking-widest">
//                 Connect
//               </h4>
//               <ul className="space-y-2 opacity-80 text-sm font-bold">
//                 <li>Facebook</li>
//                 <li>Twitter (X)</li>
//                 <li>WhatsApp</li>
//               </ul>
//             </div>
//             <div className="space-y-4">
//               <h4 className="text-orange-400 font-black uppercase text-xs tracking-widest">
//                 Links
//               </h4>
//               <ul className="space-y-2 opacity-80 text-sm font-bold">
//                 <li>About Mission</li>
//                 <li>Leadership</li>
//                 <li>Media Kit</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center md:text-left">
//           <p className="text-xs font-bold text-red-200/40 uppercase tracking-[0.2em]">
//             © 2026 राष्ट्रीय अधिकार मोर्चा (RAM). All Rights Reserved.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default LandingPage;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import {
  UserPlus,
  Flag,
  ShieldCheck,
  Users,
  ChevronRight,
  Menu,
  X,
  ShieldAlert,
  BookOpen ,
  GraduationCap, 
  Scale,
  ArrowRight,
  MapPin,
  Calendar,
} from 'lucide-react';
import {
  fetchStateList,
} from '../../redux/apis/stateDist';
import { useDispatch } from 'react-redux';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
const navigate = useNavigate();
const dispatch = useDispatch();
  // Custom RAM Theme Colors
  const theme = {
    maroon: 'bg-[#631919]',
    maroonText: 'text-[#631919]',
    maroonBorder: 'border-[#631919]',
    saffron: 'bg-[#FF7700]', // Vibrant orange from your logo top bar
    saffronText: 'text-[#FF7700]',
    goldText: 'text-[#D4AF37]', // Gold color from the bow/wreath
  };

    const loadStates = () => {
      dispatch(fetchStateList({ limit: 100 })).then((res) => {
        if (res.success){}
      });
    };

      useEffect(() => {
        loadStates();
      }, []);
    

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-orange-200">
      {/* --- NAVIGATION --- */}
      <nav className="fixed w-full z-[100] bg-white/90 backdrop-blur-md border-b-2 border-[#FF7700] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo Section */}
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 ${theme.maroon} rounded-lg flex items-center justify-center border-2 border-[#D4AF37] shadow-md`}
              >
                <img src="/logo_ram.png" alt="" />
                <br />
                {/* <span className="text-white">RAM</span> */}
              </div>
              <div className="">
                <h1
                  className={`text-xl font-black ${theme.maroonText} leading-none`}
                >
                  राष्ट्रीय अधिकार मोर्चा
                </h1>
                {/* <p className="text-[12px] uppercase tracking-widest font-bold text-orange-600">
                  RAM
                </p> */}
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

      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-50 -z-10 skew-x-[-12deg] translate-x-32 hidden lg:block"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow border border-orange-100 text-orange-600 text-xs sm:text-sm font-bold">
              <Flag size={16} /> नवनिर्माण की ओर अग्रसर
            </div>

            <h2
              className={`font-black leading-tight 
        text-4xl sm:text-5xl md:text-6xl lg:text-7xl ${theme.maroonText}`}
            >
              शौर्य, सेवा,
              <br />
              <span className={`block mt-2 md:mt-4 ${theme.saffronText}`}>
                समर्पण।
              </span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg mx-auto lg:mx-0">
              Join the <b>राष्ट्रीय अधिकार मोर्चा (RAM)</b>. We are a movement
              dedicated to the empowerment of every citizen through justice and
              rights.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => navigate('/join-as-member')}
                className="group bg-[#FF7700] text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-orange-600 transition"
              >
                BECOME A MEMBER
                <ChevronRight className="group-hover:translate-x-1 transition" />
              </button>

              <button
                className={`px-8 py-4 rounded-xl font-bold border-2 ${theme.maroonBorder} ${theme.maroonText} hover:bg-red-50 transition`}
              >
                Our Manifesto
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE SLIDER */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-orange-400 to-red-800 rounded-3xl opacity-20 blur-2xl"></div>

            <div className="relative bg-white p-3 rounded-3xl shadow-xl">
              <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 2500, disableOnInteraction: false }}
                loop
                className="rounded-2xl"
              >
                <SwiperSlide>
                  <img
                    src="https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1000"
                    className="w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[480px] object-cover rounded-2xl"
                    alt=""
                  />
                </SwiperSlide>

                <SwiperSlide>
                  <img
                    src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=1000"
                    className="w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[480px] object-cover rounded-2xl"
                    alt=""
                  />
                </SwiperSlide>

                <SwiperSlide>
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000"
                    className="w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[480px] object-cover rounded-2xl"
                    alt=""
                  />
                </SwiperSlide>
              </Swiper>

              {/* Support Card */}
              <div className="absolute -bottom-5 left-4 md:left-6 bg-white px-4 py-3 rounded-xl shadow-lg border flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white">
                  <Users size={20} />
                </div>

                <div>
                  <p className="text-lg font-black text-gray-900">10L+</p>
                  <p className="text-[10px] uppercase font-bold text-gray-400">
                    Global Supporters
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES BENTO GRID --- */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl font-black ${theme.maroonText} mb-4`}>
              Our Core Pillars
            </h2>
            <div className="w-24 h-2 bg-orange-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Main Feature */}
            <div className="md:col-span-8 bg-slate-900 rounded-[2.5rem] p-10 text-white flex flex-col justify-end relative overflow-hidden h-[400px]">
              <div className="absolute top-0 right-0 p-10 opacity-20">
                <ShieldCheck size={200} />
              </div>
              <div className="relative z-10">
                <span className="text-orange-400 font-bold tracking-widest uppercase text-sm">
                  Transparency
                </span>
                <h3 className="text-4xl font-black mt-2 mb-4">
                  Digital Rights & Security
                </h3>
                <p className="text-slate-400 text-lg max-w-md">
                  Every member's voice is protected. We use advanced digital
                  tools to ensure internal party democracy.
                </p>
              </div>
            </div>

            {/* Small Feature 1 */}
            <div className="md:col-span-4 bg-orange-500 rounded-[2.5rem] p-8 text-white flex flex-col justify-between">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-black mb-2">Booth Level</h3>
                <p className="font-medium opacity-90">
                  Micro-management at every polling station.
                </p>
              </div>
            </div>

            {/* Small Feature 2 */}
            <div className="md:col-span-4 bg-white border border-gray-200 rounded-[2.5rem] p-8 shadow-sm flex flex-col justify-between">
              <div
                className={`w-12 h-12 ${theme.maroon} text-white rounded-xl flex items-center justify-center`}
              >
                <Calendar size={24} />
              </div>
              <div>
                <h3 className={`text-2xl font-black ${theme.maroonText} mb-2`}>
                  Events
                </h3>
                <p className="text-gray-500 font-medium">
                  Join our daily rallies and public discussions.
                </p>
              </div>
            </div>

            {/* Action Feature */}
            <div className="md:col-span-8 bg-[#fdf2f2] rounded-[2.5rem] p-10 border border-red-100 group">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-4">
                  <h3 className={`text-3xl font-black ${theme.maroonText}`}>
                    Ready to fill the form?
                  </h3>
                  <p className="text-gray-600">
                    It takes less than 2 minutes to become a verified member.
                  </p>
                  <button
                    className={`${theme.maroon} text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 group-hover:gap-4 transition-all`}
                  >
                    Start Membership Form <ArrowRight size={20} />
                  </button>
                </div>
                <div className="text-9xl font-black text-red-100 select-none">
                  RAM
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- ADVOCACY & POLICY SECTION --- */}
      <section className="py-24 px-4 bg-[#fdf2f2] relative overflow-hidden">
        {/* Decorative Background Icon */}
        <div className="absolute -right-20 top-20 text-[#631919] opacity-[0.03] rotate-12">
          <Scale size={600} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h3 className="text-[#FF7700] font-bold tracking-[0.2em] uppercase mb-4 text-sm">
                Legal & Educational Vision
              </h3>
              <h2
                className={`text-4xl md:text-5xl font-black ${theme.maroonText}`}
              >
                Standing for Justice & Merit
              </h2>
            </div>
            <button
              className={`flex items-center gap-2 font-bold ${theme.maroonText} border-b-2 ${theme.maroonBorder} pb-1 hover:text-orange-600 hover:border-orange-600 transition-all`}
            >
              Read Our Full Whitepaper <ArrowRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Policy Card: SC/ST Act */}
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-red-900/5 border border-red-100 relative overflow-hidden group">
              <div
                className={`absolute top-0 left-0 w-2 h-full ${theme.maroon}`}
              ></div>
              <div className="flex items-start gap-6 mb-8">
                <div
                  className={`w-16 h-16 rounded-2xl ${theme.maroon} flex items-center justify-center text-white shrink-0 shadow-lg shadow-red-900/20`}
                >
                  <Scale size={32} />
                </div>
                <div>
                  <h4
                    className={`text-2xl font-black ${theme.maroonText} mb-2`}
                  >
                    Preventing SC/ST Act Misuse
                  </h4>
                  <div className="h-1 w-20 bg-orange-400 rounded-full"></div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                RAM advocates for strict amendments to prevent the{' '}
                <b>misuse of the SC/ST Act</b>. While we stand for protection,
                we demand <b>preliminary inquiries</b> before registration of
                FIRs to ensure that the law is not used as a tool for personal
                vendetta or extortion.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-bold text-gray-800">
                  <ShieldAlert className="text-orange-500" size={20} />{' '}
                  Accountability for false complaints
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-800">
                  <ShieldAlert className="text-orange-500" size={20} />{' '}
                  Protection of innocent citizens
                </li>
              </ul>
            </div>

            {/* Policy Card: UGC & Education */}
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-red-900/5 border border-red-100 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-2 h-full bg-orange-500"></div>
              <div className="flex items-start gap-6 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-orange-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-900/20">
                  <BookOpen size={32} />
                </div>
                <div>
                  <h4
                    className={`text-2xl font-black ${theme.maroonText} mb-2`}
                  >
                    UGC & Educational Reform
                  </h4>
                  <div className="h-1 w-20 bg-[#631919] rounded-full"></div>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                The <b>UGC</b> needs a radical overhaul. RAM envisions a
                merit-based educational framework that bridges the gap between{' '}
                <b>Degree and Employment</b>. We propose autonomy for performing
                institutions and a standardized curriculum that honors our
                national heritage.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-bold text-gray-800">
                  <GraduationCap className="text-[#631919]" size={20} />{' '}
                  Skill-linked higher education
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-800">
                  <GraduationCap className="text-[#631919]" size={20} />{' '}
                  Transparency in research grants
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className={`${theme.maroon} text-white py-20 px-4`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded flex items-center justify-center font-bold text-[#631919]">
                <img src="/logo_ram.png" alt="" />
              </div>
              <span className="text-2xl font-black tracking-tighter">
                राष्ट्रीय अधिकार मोर्चा (RAM)
              </span>
            </div>
            <p className="text-red-100/60 leading-relaxed font-medium">
              Dedicated to building an ideal society based on the principles of
              justice, rights, and equality.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h4 className="text-orange-400 font-black uppercase text-xs tracking-widest">
                Connect
              </h4>
              <ul className="space-y-2 opacity-80 text-sm font-bold">
                <li>Facebook</li>
                <li>Twitter (X)</li>
                <li>WhatsApp</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-orange-400 font-black uppercase text-xs tracking-widest">
                Links
              </h4>
              <ul className="space-y-2 opacity-80 text-sm font-bold">
                <li>About Mission</li>
                <li>Leadership</li>
                <li>Media Kit</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 text-center md:text-left">
          <p className="text-xs font-bold text-red-200/40 uppercase tracking-[0.2em]">
            © 2026 राष्ट्रीय अधिकार मोर्चा (RAM). All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;