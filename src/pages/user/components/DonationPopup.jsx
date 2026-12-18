import { useEffect, useState } from 'react';
import { X, Heart, HandHeart, ArrowRight, Users } from 'lucide-react';

export default function DonationPopup() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      setIsOpen(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/60 px-3 py-4 backdrop-blur-sm sm:px-5"
      onClick={() => setIsOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-title"
        className="donation-popup relative my-auto w-full max-w-[430px] overflow-hidden rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#d99428]/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#79142f]/10 blur-2xl" />

        {/* Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close donation popup"
          className="absolute right-3 top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-all duration-300 hover:rotate-90 hover:bg-white hover:text-[#79142f] sm:right-4 sm:top-4 sm:h-9 sm:w-9"
        >
          <X size={19} />
        </button>

        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#79142f] via-[#861a37] to-[#4c0b20] px-5 pb-6 pt-7 text-center text-white sm:px-7 sm:pb-7 sm:pt-8">
          <div className="pointer-events-none absolute -right-8 bottom-0 h-28 w-28 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -left-10 top-5 h-20 w-20 rounded-full border border-white/10" />

          <div className="relative mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#f4d27c]/50 bg-white/10 shadow-lg backdrop-blur-sm sm:mb-4 sm:h-16 sm:w-16">
            <HandHeart size={32} className="text-[#f4d27c] sm:h-9 sm:w-9" />
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#f4d27c] sm:text-xs">
            Your Support Matters
          </p>

          <h2
            id="donation-title"
            className="mt-2 text-2xl font-black leading-tight sm:text-3xl"
          >
            हमसे जुड़ें,
            <br />
            हमारा सहयोग करें!
          </h2>

          <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">
            आपके छोटे से सहयोग से हम समाज के अधिकारों और विकास की लड़ाई को और मजबूत बना
            सकते हैं।
          </p>
        </div>

        {/* Content */}
        <div className="relative px-5 pb-5 pt-5 text-center sm:px-7 sm:pb-7 sm:pt-6">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#fff6e6] sm:h-11 sm:w-11">
            <Heart size={21} className="fill-[#d99428] text-[#d99428]" />
          </div>

          <h3 className="text-lg font-extrabold text-[#79142f] sm:text-xl">
            आपका योगदान, हमारी ताकत
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">
            जनसेवा, सामाजिक कार्यों और संगठन को मजबूत बनाने में अपना योगदान दें।
          </p>

          {/* Action Buttons */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            {/* Donate Button */}
            <a
              href="/support-us"
              className="group flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#79142f] to-[#a32649] px-3 py-3 text-sm font-bold text-white shadow-md shadow-[#79142f]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#79142f]/30 sm:gap-2 sm:text-base"
            >
              <Heart size={17} className="shrink-0" />
              <span>Donate</span>
              <ArrowRight
                size={16}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            {/* Join Us Button */}
            <a
              href="/join-as-member"
              className="group flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-[#d99428] bg-gradient-to-r from-[#d99428] to-[#f0bd55] px-3 py-3 text-sm font-bold text-[#4c0b20] shadow-md shadow-[#d99428]/20 transition-all duration-300 hover:-translate-y-1 hover:from-[#e8ad3e] hover:to-[#f7d17c] hover:shadow-lg hover:shadow-[#d99428]/30 sm:gap-2 sm:text-base"
            >
              <Users size={17} className="shrink-0" />
              <span>Join Us</span>
              <ArrowRight
                size={16}
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Maybe Later */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="mt-4 text-xs font-semibold text-slate-400 transition-colors hover:text-[#79142f] sm:text-sm"
          >
            Maybe Later
          </button>

          <p className="mt-2 text-[10px] text-slate-400">
            हर सहयोग हमारे लिए महत्वपूर्ण है।
          </p>
        </div>
      </div>

      <style>{`
        .donation-popup {
          animation: donationPopupIn 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }

        @keyframes donationPopupIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .donation-popup {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
