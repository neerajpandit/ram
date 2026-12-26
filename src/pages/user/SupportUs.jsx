import { useState } from 'react';
import {
  Heart,
  CreditCard,
  QrCode,
  Landmark,
  ShieldCheck,
  Copy,
  CheckCircle2,
  Smartphone,
  ArrowUpRight,
  IndianRupee,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useTranslation } from '../../i18n/useTranslation';

const AMOUNTS = [100, 500, 1000, 2000, 5000, 10000];

const BANK_DETAILS = [
  ['Account Holder', 'RASHTRIYA ADHIKAR MORCHA'],
  ['Account Number', '192201000019103'],
  ['IFSC Code', 'IOBA0001922'],
  ['Bank Name', 'INDIAN OVERSEAS BANK'],
  ['Branch', 'RAJ BHAWAN LUCKNOW (1922)'],
];

const UPI_ID = '2804RASTRIYAADHIKARMORCHA@iob';

export default function SupportUs() {
  const [amount, setAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedAmount =
    customAmount.trim() !== '' ? Number(customAmount) : amount;

  const formattedAmount = Number.isFinite(selectedAmount)
    ? selectedAmount.toLocaleString('en-IN')
    : '0';

  const handleDonate = async (e) => {
    e.preventDefault();

    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone)) {
      alert('Please enter your name and valid mobile number.');
      return;
    }

    if (!Number.isSafeInteger(selectedAmount) || selectedAmount < 1) {
      alert('Please enter a valid donation amount.');
      return;
    }

    try {
      setLoading(true);

      // Connect your existing Razorpay integration here.
      // await initiateRazorpayPayment({
      //   name,
      //   phone,
      //   amount: selectedAmount,
      // });

      // console.log({
      //   name: name.trim(),
      //   phone,
      //   amount: selectedAmount,
      // });
    } catch (error) {
      console.error('Donation error:', error);
      alert('Unable to initiate donation. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Unable to copy. Please copy manually.');
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen overflow-hidden bg-[#f8f9fc] pt-[76px]">
        {/* Page Header */}
        <section className="relative border-b border-slate-200/70 bg-white">
          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 rounded-full bg-orange-100/60 blur-3xl" />

          <div className="relative mx-auto max-w-6xl px-4 pb-9 pt-10 text-center sm:px-6 sm:pb-12 sm:pt-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 ring-1 ring-orange-100 sm:h-14 sm:w-14">
              <Heart size={26} strokeWidth={2} />
            </div>

            <p className="text-xs font-bold uppercase tracking-[2px] text-[#b77924] sm:text-sm">
              Support Our Mission
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              {t('supportUs.title')}
            </h1>

            <h2 className="mt-3 text-lg font-semibold text-[#79142f] sm:text-xl">
              राष्ट्र निर्माण में अपना सहयोग दें
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Your contribution helps support the activities and initiatives of
              Rashtriya Adhikar Morcha.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
          {/* Donation & QR Cards */}
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
            {/* Online Donation */}
            <section className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <CreditCard size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {t('supportUs.donateOnline')}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                    Secure payment via Razorpay
                  </p>
                </div>
              </div>

              <form onSubmit={handleDonate} className="flex flex-1 flex-col">
                <div className="space-y-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="donorName"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="donorName"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('supportUs.placeholders.fullName')}
                      autoComplete="name"
                      maxLength={150}
                      required
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label
                      htmlFor="donorPhone"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Mobile Number <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="donorPhone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                      }
                      placeholder={t('supportUs.placeholders.mobile')}
                      autoComplete="tel-national"
                      required
                      className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                    />
                  </div>

                  {/* Donation Amount */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-slate-700">
                      Select Donation Amount
                    </label>

                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {AMOUNTS.map((value) => {
                        const isSelected = amount === value && !customAmount;

                        return (
                          <button
                            type="button"
                            key={value}
                            aria-pressed={isSelected}
                            onClick={() => {
                              setAmount(value);
                              setCustomAmount('');
                            }}
                            className={`
                              flex min-h-11 items-center justify-center
                              rounded-xl border px-2 py-3
                              text-sm font-bold transition-all duration-200
                              focus-visible:outline-none
                              focus-visible:ring-2 focus-visible:ring-orange-500
                              focus-visible:ring-offset-2
                              ${
                                isSelected
                                  ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-orange-400 hover:bg-orange-50/50'
                              }
                            `}
                          >
                            ₹{value.toLocaleString('en-IN')}
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative mt-3">
                      <IndianRupee
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder={t('supportUs.placeholders.customAmount')}
                        aria-label={t('supportUs.customAmount')}
                        className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-100"
                      />
                    </div>
                  </div>
                </div>

                {/* Donate Button */}
                <div className="mt-auto pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-[#e87916] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-orange-200/60 transition-all duration-300 hover:-translate-y-0.5 hover:from-orange-700 hover:to-orange-600 hover:shadow-orange-300/60 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      'Please wait...'
                    ) : (
                      <>
                        Donate ₹{formattedAmount}
                        <ArrowUpRight size={18} />
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                    <ShieldCheck
                      size={16}
                      className="shrink-0 text-green-600"
                    />
                    Secure payment powered by Razorpay
                  </div>
                </div>
              </form>
            </section>

            {/* UPI QR Payment */}
            <section className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <QrCode size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Scan & Pay
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                    Donate directly using UPI
                  </p>
                </div>
              </div>

              {/* QR Container */}
              <div className="flex flex-1 flex-col rounded-2xl border border-orange-100 bg-gradient-to-b from-orange-50 to-[#fffaf3] p-4 text-center sm:p-6">
                <p className="mb-4 text-sm font-bold tracking-wide text-slate-800">
                  RASHTRIYA ADHIKAR MORCHA
                </p>

                <div className="mx-auto flex w-full max-w-[290px] items-center justify-center rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                  <img
                    src="/ram-partyqr.png"
                    alt="Rashtriya Adhikar Morcha donation UPI QR code"
                    className="aspect-square w-full object-contain"
                  />
                </div>

                <p className="mt-4 text-xs leading-5 text-slate-500">
                  Scan this QR code using any supported UPI application
                </p>

                {/* UPI Apps */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-semibold text-slate-600">
                  <span>BHIM UPI</span>
                  <span>GPay</span>
                  <span>PhonePe</span>
                  <span>Paytm</span>
                </div>
              </div>

              {/* UPI ID */}
              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  UPI ID
                </label>

                <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <span className="min-w-0 flex-1 break-all text-xs font-semibold text-slate-800 sm:text-sm">
                    {UPI_ID}
                  </span>

                  <button
                    type="button"
                    onClick={() => copyText(UPI_ID)}
                    aria-label={t('supportUs.copyUpi')}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-orange-600 transition hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                  >
                    {copied ? (
                      <CheckCircle2 size={19} className="text-green-600" />
                    ) : (
                      <Copy size={19} />
                    )}
                  </button>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {copied
                    ? 'UPI ID copied successfully!'
                    : 'Tap the copy icon to copy UPI ID.'}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 text-xs leading-6 text-slate-500">
                <Smartphone
                  size={19}
                  className="mt-0.5 shrink-0 text-orange-500"
                />
                <p>
                  Open your UPI application, scan the QR code and complete your
                  payment.
                </p>
              </div>
            </section>
          </div>

          {/* Bank Details */}
          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:mt-6 sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Landmark size={22} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Bank Account Details
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Direct bank transfer
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BANK_DETAILS.map(([label, value]) => (
                <div
                  key={label}
                  className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/80 p-4 transition hover:border-orange-100 hover:bg-orange-50/30"
                >
                  <p className="mb-1.5 text-xs font-medium text-slate-500">
                    {label}
                  </p>

                  <p className="break-all text-sm font-bold leading-6 text-slate-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Thank You */}
          <div className="py-8 text-center">
            <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-green-700">
              <CheckCircle2 size={18} />
              Thank you for your support
            </div>

            <p className="mt-3 text-xs text-slate-400">
              © {new Date().getFullYear()} Rashtriya Adhikar Morcha. All rights
              reserved.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
