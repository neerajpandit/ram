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
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const AMOUNTS = [100, 500, 1000, 2000, 5000, 10000];

const BANK_DETAILS = [
  ['Account Holder', 'RASHTRIYA ADHIKAR MORCHA'],
  ['Account Number', '192201000019103'],
  ['IFSC Code', 'IOBA0001922'],
  ['Bank Name', 'INDIAN OVERSEAS BANK'],
  ['Branch', 'RAJ BHAWAN LUCKNOW (1922)'],
];

export default function SupportUs() {
  const [amount, setAmount] = useState(500);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedAmount = customAmount ? Number(customAmount) : amount;

  // Connect this function with your existing Razorpay
  // order creation and checkout implementation.
  const handleDonate = async (e) => {
    e.preventDefault();

    if (!name.trim() || !/^[6-9]\d{9}$/.test(phone)) {
      alert('Please enter your name and valid mobile number.');
      return;
    }

    if (!Number.isFinite(selectedAmount) || selectedAmount < 1) {
      alert('Please enter a valid donation amount.');
      return;
    }

    try {
      setLoading(true);

      // Replace with your existing Razorpay integration.
      // await initiateRazorpayPayment({
      //   name, email, phone, amount: selectedAmount
      // });

      console.log({
        name,
        email,
        phone,
        amount: selectedAmount,
      });
    } catch (error) {
      console.error('Donation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      alert('Copied successfully');
    } catch {
      alert('Unable to copy');
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div
              className="mx-auto w-14 h-14 rounded-2xl
            bg-orange-100 text-orange-600 flex items-center
            justify-center mb-4"
            >
              <Heart size={28} />
            </div>

            <p
              className="text-orange-600 font-semibold text-sm
            uppercase tracking-widest"
            >
              Support Our Mission
            </p>

            <h1
              className="text-3xl md:text-4xl font-bold
            text-slate-900 mt-2"
            >
              Support Us
            </h1>

            <h2 className="text-xl font-semibold text-slate-700 mt-2">
              राष्ट्र निर्माण में अपना सहयोग दें
            </h2>

            <p className="text-slate-500 mt-3 max-w-2xl mx-auto">
              Your contribution helps support the activities and initiatives of
              Rashtriya Adhikar Morcha.
            </p>
          </div>

          {/* Payment methods */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Razorpay donation */}
            <section
              className="bg-white rounded-2xl border
            border-slate-200 shadow-sm p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl bg-orange-100
                text-orange-600 flex items-center justify-center"
                >
                  <CreditCard size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    Donate Online
                  </h3>
                  <p className="text-sm text-slate-500">
                    Secure payment via Razorpay
                  </p>
                </div>
              </div>

              <form onSubmit={handleDonate} className="space-y-5">
                <div>
                  <label
                    className="block text-sm font-medium
                  text-slate-700 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-slate-300
                    px-4 py-3 outline-none focus:border-orange-500
                    focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium
                  text-slate-700 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-slate-300
                    px-4 py-3 outline-none focus:border-orange-500
                    focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium
                  text-slate-700 mb-2"
                  >
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, ''))
                    }
                    placeholder="10-digit mobile number"
                    required
                    className="w-full rounded-xl border border-slate-300
                    px-4 py-3 outline-none focus:border-orange-500
                    focus:ring-2 focus:ring-orange-100"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium
                  text-slate-700 mb-3"
                  >
                    Select Donation Amount
                  </label>

                  <div className="grid grid-cols-3 gap-3">
                    {AMOUNTS.map((value) => (
                      <button
                        type="button"
                        key={value}
                        onClick={() => {
                          setAmount(value);
                          setCustomAmount('');
                        }}
                        className={`rounded-xl border py-3 font-semibold
                        transition ${
                          amount === value && !customAmount
                            ? 'border-orange-500 bg-orange-50 text-orange-700'
                            : 'border-slate-300 text-slate-700 hover:border-orange-400'
                        }`}
                      >
                        ₹{value.toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>

                  <input
                    type="number"
                    min="1"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Enter custom amount (₹)"
                    className="w-full mt-3 rounded-xl border
                    border-slate-300 px-4 py-3 outline-none
                    focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-gradient-to-r
                  from-orange-600 to-orange-500 text-white
                  font-bold py-4 shadow-lg shadow-orange-200
                  hover:from-orange-700 hover:to-orange-600
                  disabled:opacity-60 transition"
                >
                  {loading
                    ? 'Please wait...'
                    : `Donate ₹${selectedAmount.toLocaleString('en-IN')}`}
                </button>

                <div
                  className="flex items-center justify-center
                gap-2 text-xs text-slate-500"
                >
                  <ShieldCheck size={16} className="text-green-600" />
                  Secure payment powered by Razorpay
                </div>
              </form>
            </section>

            {/* QR payment */}
            <section
              className="bg-white rounded-2xl border
            border-slate-200 shadow-sm p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-11 h-11 rounded-xl bg-orange-100
                text-orange-600 flex items-center justify-center"
                >
                  <QrCode size={23} />
                </div>

                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    Scan & Pay
                  </h3>
                  <p className="text-sm text-slate-500">
                    Donate directly using UPI
                  </p>
                </div>
              </div>

              <div
                className="rounded-2xl bg-orange-50
              border border-orange-100 p-5 text-center"
              >
                <p className="font-bold text-slate-800 mb-4">
                  RASHTRIYA ADHIKAR MORCHA
                </p>

                <div
                  className="bg-white rounded-xl p-4
                shadow-sm inline-block"
                >
                  <img
                    src="/ram-partyqr.png"
                    alt="RAM Donation UPI QR Code"
                    className="w-58 h-58 object-contain"
                  />
                </div>

                <p className="text-xs text-slate-500 mt-3">
                  Scan this QR code using any supported UPI app
                </p>

                <div
                  className="flex justify-center gap-4
                flex-wrap mt-5 text-slate-600"
                >
                  <span className="text-xs font-semibold">BHIM UPI</span>
                  <span className="text-xs font-semibold">GPay</span>
                  <span className="text-xs font-semibold">PhonePe</span>
                  <span className="text-xs font-semibold">Paytm</span>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm text-slate-500 mb-2">UPI ID</p>

                <div
                  className="flex items-center justify-between
                gap-2 rounded-xl bg-slate-50 border p-3"
                >
                  <span
                    className="text-sm font-semibold
                  text-slate-800 break-all"
                  >
                    2804RASTRIYAADHIKARMORCHA@iob
                  </span>

                  <button
                    type="button"
                    onClick={() => copyText('2804RASTRIYAADHIKARMORCHA@iob')}
                    className="text-orange-600 hover:text-orange-700"
                    aria-label="Copy UPI ID"
                  >
                    <Copy size={19} />
                  </button>
                </div>
              </div>

              <div
                className="mt-5 flex items-start gap-2
              text-sm text-slate-500"
              >
                <Smartphone size={19} className="shrink-0 text-orange-500" />
                Open your UPI application, scan the QR code and complete your
                payment.
              </div>
            </section>
          </div>

          {/* Bank details */}
          <section
            className="bg-white rounded-2xl border
          border-slate-200 shadow-sm p-6 md:p-8 mt-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-11 h-11 rounded-xl bg-orange-100
              text-orange-600 flex items-center justify-center"
              >
                <Landmark size={23} />
              </div>

              <div>
                <h3 className="font-bold text-lg text-slate-900">
                  Bank Account Details
                </h3>
                <p className="text-sm text-slate-500">Direct bank transfer</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {BANK_DETAILS.map(([label, value]) => (
                <div
                  key={label}
                  className="bg-slate-50
                rounded-xl p-4 border border-slate-100"
                >
                  <p className="text-xs text-slate-500 mb-1">{label}</p>
                  <p
                    className="font-semibold text-sm
                  text-slate-800 break-all"
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer */}
          <div className="text-center mt-8">
            <div
              className="flex justify-center items-center
            gap-2 text-green-700 text-sm font-medium"
            >
              <CheckCircle2 size={17} />
              Thank you for your support
            </div>

            <p className="text-xs text-slate-400 mt-3">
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
