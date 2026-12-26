import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, ShieldAlert, LoaderCircle } from 'lucide-react';

import { useTranslation } from '../../i18n/useTranslation';

const VerifyMembershipPage = () => {
  const { t } = useTranslation();
  const { token } = useParams();
  const [loading, setLoading] = useState(true);
  const [payload, setPayload] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const verify = async () => {
      setLoading(true);
      setError('');
      setPayload(null);

      try {
        const baseUrl = import.meta.env.VITE_BASE_URL?.replace(/\/+$/, '');

        if (!baseUrl) {
          throw new Error('API base URL is not configured');
        }

        const response = await fetch(
          `${baseUrl}/api/v1/public/verify-membership/${token}`,
          { method: 'GET', credentials: 'omit' }
        );

        const json = await response.json();
        const data = json?.data ?? json;

        if (!active) {
          return;
        }

        if (!response.ok && !data?.verificationResult) {
          throw new Error(json?.message || t('verifyMembership.failed'));
        }

        setPayload(data);
      } catch (err) {
        if (active) {
          setError(err.message || t('verifyMembership.failed'));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    if (token) {
      verify();
    } else {
      setLoading(false);
      setError(t('verifyMembership.failed'));
    }

    return () => {
      active = false;
    };
  }, [token, t]);

  const isValid = payload?.verificationResult === 'VALID';

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white px-4 py-10">
      <div className="mx-auto max-w-2xl rounded-3xl border border-orange-100 bg-white p-6 shadow-lg sm:p-10">
        <div className="mb-8 flex items-center gap-4">
          <img
            src="/ram.jpg"
            alt="Rashtriya Adhikar Morcha"
            className="h-16 w-16 rounded-xl border border-orange-100 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
              {t('verifyMembership.title')}
            </h1>
            <p className="text-sm text-gray-500">
              {t('verifyMembership.subtitle')}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center gap-3 py-16 text-gray-500">
            <LoaderCircle className="animate-spin text-[#ff9933]" size={36} />
            <p>{t('verifyMembership.verifying')}</p>
          </div>
        ) : error && !payload ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-red-50 p-8 text-center">
            <ShieldAlert className="text-red-500" size={40} />
            <p className="font-semibold text-red-700">{error}</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div
              className={`flex items-start gap-3 rounded-2xl p-5 ${
                isValid ? 'bg-green-50' : 'bg-amber-50'
              }`}
            >
              {isValid ? (
                <ShieldCheck className="mt-0.5 text-green-600" size={28} />
              ) : (
                <ShieldAlert className="mt-0.5 text-amber-600" size={28} />
              )}
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {payload?.verificationMessage || t('verifyMembership.failed')}
                </p>
                <p className="mt-1 text-sm text-gray-600">
                  {t('verifyMembership.verifiedAt')}{' '}
                  {payload?.verifiedAt
                    ? new Date(payload.verifiedAt).toLocaleString()
                    : t('common.na')}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  {t('verifyMembership.fullName')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {payload?.fullName || t('common.na')}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  {t('verifyMembership.applicationNo')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {payload?.applicationNo || t('common.na')}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  {t('verifyMembership.status')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {payload?.membershipStatus || t('common.na')}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  {t('verifyMembership.designation')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {payload?.designation || t('common.na')}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                  {t('verifyMembership.location')}
                </p>
                <p className="mt-1 font-semibold text-gray-900">
                  {[payload?.district, payload?.state]
                    .filter(Boolean)
                    .join(', ') || t('common.na')}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            to="/landingpage"
            className="text-sm font-semibold text-[#e67e00] hover:underline"
          >
            {t('verifyMembership.backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyMembershipPage;
