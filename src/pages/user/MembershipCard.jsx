import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

import {
  Download,
  LoaderCircle,
  RefreshCw,
  MapPin,
  CreditCard,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

import { currentUsers } from '../../redux/apis/user';
import apiClient from '../../utils/axois';

const formatDate = (date) => {
  if (!date) return 'N/A';

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 'N/A';
  }

  return parsedDate.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const getInitials = (name) => {
  if (!name) return 'U';

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
};

const MembershipCard = () => {
  const dispatch = useDispatch();
  const cardRef = useRef(null);

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  // Card preview zoom
  const [cardScale, setCardScale] = useState(1);

  // Member avatar Blob URL
  const [avatarUrl, setAvatarUrl] = useState(null);

  // Declare member before using it inside useEffect.
  // This prevents "Cannot access 'member' before initialization".
  const member = profile?.member;

  // Fetch member profile
  const fetchProfile = async () => {
    try {
      setLoading(true);

      const res = await dispatch(currentUsers());

      if (!res?.success) {
        throw new Error(res?.message || 'Unable to fetch membership details');
      }

      setProfile({
        user: res.data?.user,
        member: res.data?.member,
      });
    } catch (error) {
      console.error('Membership profile error:', error);

      toast.error(error.message || 'Failed to load membership card');

      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  // Load profile when component mounts
  useEffect(() => {
    fetchProfile();
  }, []);

  // Fetch protected member avatar using authenticated API client
  useEffect(() => {
    let objectUrl = null;
    let cancelled = false;

    const loadAvatar = async () => {
      setAvatarUrl(null);

      if (!member?.avatar) {
        return;
      }

      try {
        const baseUrl = import.meta.env.VITE_BASE_URL?.replace(/\/+$/, '');

        if (!baseUrl) {
          throw new Error('VITE_BASE_URL is not configured');
        }

        const avatarFilename = encodeURIComponent(member.avatar);

        // The file route is at /files/:filename, outside /api/v1.
        // Use an absolute URL so apiClient's /api/v1 baseURL is overridden.
        const imageUrl = `${baseUrl}/files/${avatarFilename}`;

        const response = await apiClient.get(imageUrl, {
          responseType: 'blob',
        });

        if (cancelled) {
          return;
        }

        objectUrl = URL.createObjectURL(response.data);

        setAvatarUrl(objectUrl);
      } catch (error) {
        if (!cancelled) {
          console.error('Avatar loading failed:', error);
          setAvatarUrl(null);
        }
      }
    };

    loadAvatar();

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [member?.avatar]);

  // Zoom controls
  const zoomIn = () => {
    setCardScale((prev) => Math.min(1.5, +(prev + 0.1).toFixed(1)));
  };

  const zoomOut = () => {
    setCardScale((prev) => Math.max(0.5, +(prev - 0.1).toFixed(1)));
  };

  const resetZoom = () => {
    setCardScale(1);
  };

  // Download membership card as PDF
  const downloadCard = async () => {
    if (!cardRef.current) {
      toast.error('Membership card is not ready');
      return;
    }

    try {
      setDownloading(true);

      // Wait for the member image to load before capturing the card.
      const images = Array.from(cardRef.current.querySelectorAll('img'));

      await Promise.all(
        images.map((img) => {
          if (img.complete) {
            return Promise.resolve();
          }

          return new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        })
      );

      const canvas = await html2canvas(cardRef.current, {
        scale: 3,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const image = canvas.toDataURL('image/png');

      // Standard ID card size: 85.6mm x 54mm
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [85.6, 54],
      });

      pdf.addImage(image, 'PNG', 0, 0, 85.6, 54);

      const applicationNo = profile?.member?.applicationNo || 'membership';

      pdf.save(`${applicationNo}-card.pdf`);

      toast.success('Membership card downloaded successfully');
    } catch (error) {
      console.error('Card download error:', error);

      toast.error('Unable to download membership card');
    } finally {
      setDownloading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
        <LoaderCircle className="animate-spin text-[#ff9933]" size={36} />

        <p className="text-sm text-gray-500">Loading membership card...</p>
      </div>
    );
  }

  // Profile unavailable state
  if (!profile?.member || !profile?.user) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-8">
        <CreditCard size={45} className="text-gray-300" />

        <p className="text-gray-600">Membership information not available.</p>

        <button
          onClick={fetchProfile}
          className="flex items-center gap-2 rounded-lg bg-[#ff9933] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e67e00]"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  const { user } = profile;

  const name = member.name || user.fullName || 'Member';
  const status = member.status || 'pending';

  return (
    <div className="min-h-screen space-y-7 bg-gray-50 p-4 sm:p-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Membership <span className="text-[#ff9933]">Card</span>
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and download your membership identity card.
          </p>
        </div>

        <button
          onClick={downloadCard}
          disabled={downloading}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#ff9933] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e67e00] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {downloading ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <Download size={18} />
          )}

          {downloading ? 'Generating PDF...' : 'Download Card'}
        </button>
      </div>

      {/* Card Preview */}
      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8">
        {/* Preview Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-gray-800">Card Preview</h2>

            <p className="mt-1 text-xs text-gray-500">
              Standard ID card format · Landscape
            </p>
          </div>

          {/* Zoom Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 p-1">
              <button
                onClick={zoomOut}
                disabled={cardScale <= 0.5}
                className="rounded-md p-2 text-gray-600 transition hover:bg-orange-50 hover:text-[#ff9933] disabled:cursor-not-allowed disabled:opacity-40"
                title="Zoom out"
                aria-label="Zoom out"
              >
                <ZoomOut size={18} />
              </button>

              <span className="min-w-[45px] text-center text-xs font-semibold text-gray-600">
                {Math.round(cardScale * 100)}%
              </span>

              <button
                onClick={zoomIn}
                disabled={cardScale >= 1.5}
                className="rounded-md p-2 text-gray-600 transition hover:bg-orange-50 hover:text-[#ff9933] disabled:cursor-not-allowed disabled:opacity-40"
                title="Zoom in"
                aria-label="Zoom in"
              >
                <ZoomIn size={18} />
              </button>
            </div>

            <button
              onClick={resetZoom}
              disabled={cardScale === 1}
              className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-[#e67e00] transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Responsive Preview Wrapper */}
        <div className="overflow-auto pb-3">
          <div
            className="mx-auto w-[856px] max-w-none origin-top transition-transform duration-200"
            style={{
              transform: `scale(${cardScale})`,
              marginBottom: `${(cardScale - 1) * 540}px`,
            }}
          >
            {/* Downloadable Card */}
            <div
              ref={cardRef}
              className="relative h-[540px] w-[856px] overflow-hidden rounded-[26px] bg-white font-sans shadow-xl"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #fffaf4 0%, #ffffff 55%, #fff3e5 100%)',
              }}
            >
              {/* Decorative Background */}
              <div
                className="absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full opacity-10"
                style={{ backgroundColor: '#ff9933' }}
              />

              <div
                className="absolute -bottom-48 -left-24 h-[380px] w-[550px] rounded-full opacity-10"
                style={{ backgroundColor: '#ff9933' }}
              />

              {/* Top Orange Strip */}
              <div className="absolute left-0 top-0 h-[15px] w-full bg-[#ff9933]" />

              {/* Card Content */}
              <div className="relative z-10 flex h-full flex-col p-10">
                {/* Organization Header */}
                <div className="flex items-center justify-between border-b border-orange-200 pb-6">
                  <div className="flex items-center gap-5">
                    {/* Party Logo */}
                    <div className="flex h-[60px] w-[90px] shrink-0 items-center justify-center rounded-2xl bg-white p-1 shadow-md">
                      <img
                        src="/ram.jpg"
                        alt="Rashtriya Adhikar Morcha Logo"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div>
                      <h2 className="text-[30px] font-extrabold tracking-wide text-gray-900">
                        RASHTRIYA ADHIKAR MORCHA
                      </h2>

                      <p className="mt-1 text-[15px] font-semibold uppercase tracking-[3px] text-[#e67e00]">
                        Membership Identity Card
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[13px] font-semibold uppercase tracking-widest text-gray-400">
                      Member Since
                    </p>

                    <p className="mt-2 text-[20px] font-bold text-gray-800">
                      {formatDate(member.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Member Details */}
                <div className="flex flex-1 items-center gap-9 py-7">
                  {/* Member Photo */}
                  <div className="flex h-[190px] w-[160px] shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-orange-200 bg-orange-50 p-3">
                    {avatarUrl ? (
                      <img
                        src={avatarUrl}
                        alt={name}
                        className="h-[125px] w-[125px] rounded-full border-4 border-orange-200 object-cover shadow-md"
                      />
                    ) : (
                      <div className="flex h-[105px] w-[105px] items-center justify-center rounded-full bg-[#ff9933] text-[38px] font-bold text-white shadow-md">
                        {getInitials(name)}
                      </div>
                    )}

                    <p className="mt-4 text-[12px] font-bold uppercase tracking-widest text-[#b96b15]">
                      Member
                    </p>
                  </div>

                  {/* Member Details */}
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[34px] font-extrabold text-gray-900">
                      {name}
                    </h3>

                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff9933]" />

                      <span className="text-[14px] font-bold uppercase tracking-wide text-[#a85c0b]">
                        {status}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5">
                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-400">
                          Application Number
                        </p>

                        <p className="mt-1 text-[17px] font-bold text-gray-800">
                          {member.applicationNo || 'N/A'}
                        </p>
                      </div>

                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-400">
                          Phone Number
                        </p>

                        <p className="mt-1 text-[17px] font-bold text-gray-800">
                          {member.phoneNumber || user.phoneNumber || 'N/A'}
                        </p>
                      </div>

                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-400">
                          Prakoshth / Cell
                        </p>

                        <p className="mt-1 text-[16px] font-bold text-gray-800">
                          {member.prakoshth?.nameEn || 'N/A'}
                        </p>
                      </div>

                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-400">
                          District & State
                        </p>

                        <p className="mt-1 text-[16px] font-bold text-gray-800">
                          {member.district?.nameEn || 'N/A'},{' '}
                          {member.state?.nameEn || 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-orange-200 pt-5">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-widest text-gray-400">
                      Registered Location
                    </p>

                    <p className="mt-1 flex items-center gap-2 text-[15px] font-bold text-gray-700">
                      <MapPin size={16} className="text-[#ff9933]" />
                      {member.location || member.address || 'India'}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[12px] font-semibold uppercase tracking-widest text-gray-400">
                      Membership ID
                    </p>

                    <p className="mt-1 text-[16px] font-extrabold tracking-wider text-[#e67e00]">
                      {member.applicationNo || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Information */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-orange-50 p-4">
          <CreditCard size={20} className="text-[#e67e00]" />

          <p className="text-sm text-gray-700">
            Your membership card is generated using your registered account
            details.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MembershipCard;
