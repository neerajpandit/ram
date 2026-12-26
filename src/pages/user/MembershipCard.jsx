import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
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
import {
  downloadMembershipCardPdf,
  fetchMembershipCardVerificationQr,
} from '../../redux/apis/member';
import { useTranslation } from '../../i18n/useTranslation';
import apiClient from '../../utils/axois';
import {
  canDownloadMembershipCard,
  isProfilePhotoMissingForCard,
} from '../../utils/membershipCardEligibility';

const CARD_WIDTH = 856;
const CARD_HEIGHT = 580;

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
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const [cardScale, setCardScale] = useState(1);
  const previewAreaRef = useRef(null);

  // Member avatar Blob URL
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [verificationQrUrl, setVerificationQrUrl] = useState(null);

  // Declare member before using it inside useEffect.
  // This prevents "Cannot access 'member' before initialization".
  const na = t('common.na');

  const formatDate = (date) => {
    if (!date) return na;
    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) return na;
    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const member = profile?.member;

  // Fetch member profile
  const fetchProfile = async () => {
    try {
      setLoading(true);

      const res = await dispatch(currentUsers());

      if (!res?.success) {
        throw new Error(res?.message || t('membershipCard.fetchFailed'));
      }

      setProfile({
        user: res.data?.user,
        member: res.data?.member,
      });
    } catch (error) {
      console.error('Membership profile error:', error);

      toast.error(error.message || t('membershipCard.loadFailed'));

      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  // Load profile when component mounts
  useEffect(() => {
    fetchProfile();
  }, [location.key]);

  useEffect(() => {
    const handleRefresh = () => {
      if (document.visibilityState === 'visible') {
        fetchProfile();
      }
    };

    document.addEventListener('visibilitychange', handleRefresh);

    return () => {
      document.removeEventListener('visibilitychange', handleRefresh);
    };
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
        const cacheKey = encodeURIComponent(
          member.updatedAt || member.avatar || Date.now()
        );
        const imageUrl = `${baseUrl}/files/${avatarFilename}?v=${cacheKey}`;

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
  }, [member?.avatar, member?.updatedAt]);

  useEffect(() => {
    let active = true;

    const loadVerificationQr = async () => {
      setVerificationQrUrl(null);

      if (member?.membershipStatus !== 'APPROVED') {
        return;
      }

      try {
        const response = await dispatch(fetchMembershipCardVerificationQr());

        if (!active) {
          return;
        }

        if (response?.success && response?.data?.qrDataUrl) {
          setVerificationQrUrl(response.data.qrDataUrl);
        }
      } catch (error) {
        if (active) {
          console.error('Verification QR preview error:', error);
        }
      }
    };

    loadVerificationQr();

    return () => {
      active = false;
    };
  }, [dispatch, member?.membershipStatus]);

  // Zoom controls
  const zoomIn = () => {
    setCardScale((prev) => Math.min(1.5, +(prev + 0.1).toFixed(1)));
  };

  const zoomOut = () => {
    setCardScale((prev) => Math.max(0.5, +(prev - 0.1).toFixed(1)));
  };

  const fitCardToContainer = useCallback(() => {
    const container = previewAreaRef.current;

    if (!container) {
      return;
    }

    const availableWidth = container.clientWidth;

    if (availableWidth <= 0) {
      return;
    }

    const fitScale = Math.min(1, availableWidth / CARD_WIDTH);
    setCardScale(Math.max(0.5, Math.floor(fitScale * 100) / 100));
  }, []);

  const resetZoom = () => {
    fitCardToContainer();
  };

  useEffect(() => {
    if (!profile?.member) {
      return undefined;
    }

    fitCardToContainer();

    window.addEventListener('resize', fitCardToContainer);

    return () => {
      window.removeEventListener('resize', fitCardToContainer);
    };
  }, [profile?.member, fitCardToContainer]);

  const downloadCard = async () => {
    if (downloading) {
      return;
    }

    try {
      setDownloading(true);

      const result = await dispatch(downloadMembershipCardPdf());

      if (!result?.success) {
        throw new Error(result?.message || t('membershipCard.downloadFailed'));
      }

      toast.success(t('membershipCard.downloadSuccess'));
    } catch (error) {
      console.error('Card download error:', error);
      toast.error(error.message || t('membershipCard.downloadFailed'));
    } finally {
      setDownloading(false);
    }
  };

  // Initial fetch: global Loader (HomePage / Redux) handles UI; avoid duplicate spinners.
  if (loading) {
    return null;
  }

  // Profile unavailable state
  if (!profile?.member || !profile?.user) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-8">
        <CreditCard size={45} className="text-gray-300" />

        <p className="text-gray-600">{t('membershipCard.unavailable')}</p>

        <button
          onClick={fetchProfile}
          className="flex items-center gap-2 rounded-lg bg-[#ff9933] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e67e00]"
        >
          <RefreshCw size={16} />
          {t('membershipCard.tryAgain')}
        </button>
      </div>
    );
  }

  const { user } = profile;

  const name =
    member.fullName || user.fullName || t('membershipCard.memberLabel');
  const status = (member.membershipStatus || 'PENDING').toUpperCase();
  const downloadEnabled = canDownloadMembershipCard(member);
  const photoMissing = isProfilePhotoMissingForCard(member);

  return (
    <div className="min-h-screen space-y-7 bg-gray-50 p-4 sm:p-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {t('membershipCard.title')}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            {t('membershipCard.subtitle')}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-8">
        <div className="sticky top-0 z-20 -mx-4 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 py-3 sm:-mx-8 sm:px-8">
          <div>
            <h2 className="font-bold text-gray-800">
              {t('membershipCard.cardPreview')}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {t('membershipCard.cardFormat')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={downloadCard}
              disabled={downloading || !downloadEnabled}
              title={
                !downloadEnabled
                  ? photoMissing
                    ? t('membershipCard.photoRequired')
                    : t('membershipCard.downloadNotReady')
                  : undefined
              }
              className="flex items-center justify-center gap-2 rounded-lg bg-[#ff9933] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e67e00] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {downloading ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Download size={18} />
              )}

              {downloading
                ? t('membershipCard.downloading')
                : t('membershipCard.download')}
            </button>
            <div className="flex items-center gap-1 rounded-lg border border-gray-200 p-1">
              <button
                onClick={zoomOut}
                disabled={cardScale <= 0.5}
                className="rounded-md p-2 text-gray-600 transition hover:bg-orange-50 hover:text-[#ff9933] disabled:cursor-not-allowed disabled:opacity-40"
                title={t('membershipCard.zoomOut')}
                aria-label={t('membershipCard.zoomOut')}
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
                title={t('membershipCard.zoomIn')}
                aria-label={t('membershipCard.zoomIn')}
              >
                <ZoomIn size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={resetZoom}
              className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-[#e67e00] transition hover:bg-orange-100"
            >
              {t('membershipCard.reset')}
            </button>
          </div>
        </div>

        <div ref={previewAreaRef} className="w-full overflow-x-auto pb-4">
          <div
            className="mx-auto transition-[width,height] duration-200"
            style={{
              width: CARD_WIDTH * cardScale,
              height: CARD_HEIGHT * cardScale,
            }}
          >
            <div
              style={{
                width: CARD_WIDTH,
                height: CARD_HEIGHT,
                transform: `scale(${cardScale})`,
                transformOrigin: 'top left',
              }}
            >
              <div
                className="relative overflow-hidden rounded-[26px] bg-white font-sans shadow-xl"
                style={{
                  width: CARD_WIDTH,
                  height: CARD_HEIGHT,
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

                <div
                  className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
                  aria-hidden="true"
                >
                  <div className="absolute -left-1/4 top-[8%] w-[220%] -rotate-[32deg] text-center text-[21px] font-bold leading-[46px] text-[#e67e00] opacity-[0.06]">
                    {Array.from({ length: 8 }, (_, index) => (
                      <span key={index} className="block whitespace-nowrap">
                        RASHTRIYA ADHIKAR MORCHA • OFFICIAL MEMBERSHIP •
                        NON-TRANSFERABLE •
                      </span>
                    ))}
                  </div>
                </div>

                {/* Top Orange Strip */}
                <div className="absolute left-0 top-0 h-[15px] w-full bg-[#ff9933]" />

                {/* Card Content */}
                <div className="relative z-10 flex h-full flex-col p-10">
                  {/* Organization Header */}
                  <div className="flex items-start justify-between gap-6 border-b border-orange-200 pb-6">
                    <div className="flex min-w-0 flex-1 items-center gap-5">
                      {/* Party Logo */}
                      <div className="flex h-[60px] w-[90px] shrink-0 items-center justify-center rounded-2xl bg-white p-1 shadow-md">
                        <img
                          src="/ram.jpg"
                          alt="Rashtriya Adhikar Morcha Logo"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div>
                        <h2 className="text-[28px] font-extrabold leading-tight tracking-wide text-[#111827]">
                          RASHTRIYA ADHIKAR MORCHA
                        </h2>

                        <p className="mt-1 text-[14px] font-semibold uppercase tracking-[3px] text-[#e67e00]">
                          {t('membershipCard.identitySubtitle')}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-[13px] font-semibold uppercase tracking-widest text-gray-400">
                        {t('membershipCard.memberSince')}
                      </p>

                      <p className="mt-2 text-[20px] font-bold text-gray-800">
                        {formatDate(member.createdAt)}
                      </p>
                    </div>
                  </div>

                  {/* Member Details */}
                  <div className="flex min-h-0 flex-1 items-center gap-9 py-5">
                    {/* Member Photo — square 1:1, no caption */}
                    <div className="w-[160px] shrink-0 rounded-2xl border-2 border-orange-200 bg-orange-50 p-2">
                      <div className="aspect-square w-full overflow-hidden rounded-xl border-2 border-orange-200 bg-white shadow-sm">
                        {avatarUrl ? (
                          <img
                            src={avatarUrl}
                            alt=""
                            className="block h-full w-full object-cover object-center"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#ff9933] text-[38px] font-bold text-white">
                            {getInitials(name)}
                          </div>
                        )}
                      </div>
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
                            {t('membershipCard.applicationNumber')}
                          </p>

                          <p className="mt-1 text-[17px] font-bold text-gray-800">
                            {member.applicationNo || na}
                          </p>
                        </div>

                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-400">
                            {t('membershipCard.phoneNumber')}
                          </p>

                          <p className="mt-1 text-[17px] font-bold text-gray-800">
                            {member.phoneNumber || user.phoneNumber || na}
                          </p>
                        </div>

                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-400">
                            {t('membershipCard.prakoshthCell')}
                          </p>

                          <p className="mt-1 text-[16px] font-bold text-gray-800">
                            {member.prakoshth?.nameEn || na}
                          </p>
                        </div>

                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-wider text-gray-400">
                            {t('membershipCard.districtState')}
                          </p>

                          <p className="mt-1 text-[16px] font-bold text-gray-800">
                            {member.district?.nameEn || na},{' '}
                            {member.state?.nameEn || na}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="grid shrink-0 grid-cols-[1fr_auto_auto] items-end gap-7 border-t border-orange-200 pt-4">
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold uppercase tracking-widest text-gray-400">
                        {t('membershipCard.registeredLocation')}
                      </p>

                      <p className="mt-1 flex items-start gap-2 text-[15px] font-bold text-gray-700">
                        <MapPin
                          size={16}
                          className="mt-0.5 shrink-0 text-[#ff9933]"
                        />
                        <span className="leading-snug">
                          {member.location || member.address || 'India'}
                        </span>
                      </p>
                    </div>

                    {verificationQrUrl ? (
                      <div className="text-center">
                        <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
                          {t('membershipCard.scanToVerify')}
                        </p>
                        <div className="rounded-xl border border-orange-200 bg-white p-1.5 shadow-sm">
                          <img
                            src={verificationQrUrl}
                            alt={t('membershipCard.scanToVerify')}
                            className="h-[76px] w-[76px]"
                          />
                        </div>
                      </div>
                    ) : (
                      <div />
                    )}

                    <div className="min-w-[200px] text-right">
                      <p className="text-[12px] font-semibold uppercase tracking-widest text-gray-400">
                        {t('membershipCard.membershipId')}
                      </p>

                      <p className="mt-1 text-[16px] font-extrabold tracking-wider text-[#e67e00]">
                        {member.applicationNo || na}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {photoMissing && member.membershipStatus === 'APPROVED' && (
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-amber-900">
              {t('membershipCard.photoRequired')}
            </p>
            <Link
              to="/my-profile"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#ff9933] px-4 py-2 text-sm font-semibold text-white hover:bg-[#e67e00]"
            >
              {t('membershipCard.goToProfile')}
            </Link>
          </div>
        )}

        {/* Card Information */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-orange-50 p-4">
          <CreditCard size={20} className="text-[#e67e00]" />

          <p className="text-sm text-gray-700">
            {t('membershipCard.generatedNote')}{' '}
            {t('membershipCard.secureDownloadNote')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MembershipCard;
