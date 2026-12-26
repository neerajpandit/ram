import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useFormikContext } from 'formik';
import toast from 'react-hot-toast';
import { useTranslation } from '../../../i18n/useTranslation';

import { fetchPrakoshthList } from '../../../redux/apis/prakoshth';

import {
  ChevronDown,
  ChevronLeft,
  ArrowRight,
  Check,
  Search,
  LoaderCircle,
  RefreshCw,
  Layers,
  X,
} from 'lucide-react';

const MemberStep2 = ({ prevStep, nextStep }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const dropdownRef = useRef(null);

  const { values, setFieldValue, setFieldTouched } = useFormikContext();

  const [prakoshthList, setPrakoshthList] = useState([]);
  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const loadPrakoshths = async () => {
    try {
      setIsLoading(true);
      setLoadError('');

      const response = await dispatch(
        fetchPrakoshthList({ page: 1, limit: 100 })
      );

      if (!response?.success) {
        throw new Error(response?.message || t('toast.loadPrakoshthFailed'));
      }

      const list = response?.data?.prakoshths || [];

      setPrakoshthList(list.filter((item) => item.status));
    } catch (error) {
      console.error('Prakoshth loading error:', error);
      setLoadError(error?.message || t('memberStep2.loadError'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPrakoshths();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearch('');
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  const filteredList = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return prakoshthList;

    return prakoshthList.filter((item) =>
      `${item.nameEn || ''} ${item.nameHi || ''}`.toLowerCase().includes(query)
    );
  }, [prakoshthList, search]);

  const selectedPrakoshth = prakoshthList.find(
    (item) => item._id === values.prakoshth
  );

  const handleSelect = (item) => {
    setFieldValue('prakoshth', item._id, true);
    setFieldTouched('prakoshth', true, false);

    setIsOpen(false);
    setSearch('');
  };

  const handleContinue = () => {
    if (!values.prakoshth) {
      toast.error(t('join.selectPrakoshth'));
      return;
    }

    nextStep();
  };

  return (
    <div className="animate-in fade-in slide-in-from-right duration-300">
      <div className="mb-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100">
            <Layers size={23} className="text-[#FF7700]" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-[#631919]">
              {t('memberStep2.heading')}
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              {t('memberStep2.headingDesc')}
            </p>
          </div>
        </div>

        <div className="mt-5 h-1 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-2/3 rounded-full bg-[#FF7700]" />
        </div>
      </div>

      <div className="relative" ref={dropdownRef}>
        <label className="mb-2 block text-sm font-bold text-gray-700">
          {t('memberStep2.title')} <span className="text-red-500">*</span>
        </label>

        {isLoading ? (
          <div className="flex w-full items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm text-gray-400">
            <LoaderCircle size={19} className="animate-spin text-orange-500" />
            {t('join.loadingPrakoshth')}
          </div>
        ) : loadError ? (
          <div className="rounded-xl border border-red-100 bg-red-50 p-4">
            <p className="mb-3 text-sm text-red-500">{loadError}</p>

            <button
              type="button"
              onClick={loadPrakoshths}
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-600"
            >
              <RefreshCw size={15} />
              {t('memberStep2.tryAgain')}
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 bg-white px-4 py-4 text-left transition-all ${
                isOpen
                  ? 'border-orange-400 ring-2 ring-orange-100'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                  <Layers size={20} />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-gray-800">
                    {selectedPrakoshth
                      ? `${selectedPrakoshth.nameEn || ''}${
                          selectedPrakoshth.nameHi
                            ? ` / ${selectedPrakoshth.nameHi}`
                            : ''
                        }`
                      : t('memberStep2.selectPrakoshthPlaceholder')}
                  </p>

                  <p className="text-xs text-gray-400">
                    {t('memberStep2.activeCategories', {
                      count: prakoshthList.length,
                    })}
                  </p>
                </div>
              </div>

              <ChevronDown
                size={20}
                className={`shrink-0 text-gray-400 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
                <div className="border-b border-gray-100 p-3">
                  <div className="relative">
                    <Search
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="text"
                      autoFocus
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder={t('join.searchPrakoshth')}
                      className="w-full rounded-lg bg-gray-50 py-3 pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-orange-200"
                    />

                    {search && (
                      <button
                        type="button"
                        onClick={() => setSearch('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="max-h-64 overflow-y-auto p-2">
                  {filteredList.length === 0 ? (
                    <div className="py-8 text-center">
                      <Layers
                        size={28}
                        className="mx-auto mb-2 text-gray-300"
                      />
                      <p className="text-sm font-semibold text-gray-500">
                        {t('join.noPrakoshth')}
                      </p>
                    </div>
                  ) : (
                    filteredList.map((item) => {
                      const isSelected = values.prakoshth === item._id;

                      return (
                        <button
                          key={item._id}
                          type="button"
                          onClick={() => handleSelect(item)}
                          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition ${
                            isSelected
                              ? 'bg-orange-50 text-[#631919]'
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-bold">{item.nameEn}</p>
                            {item.nameHi && (
                              <p className="text-xs text-gray-500">
                                {item.nameHi}
                              </p>
                            )}
                          </div>

                          {isSelected && (
                            <Check size={19} className="text-green-600" />
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {selectedPrakoshth && (
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4">
          <Check size={20} className="shrink-0 text-green-600" />
          <div>
            <p className="text-xs font-semibold text-green-700">
              {t('memberStep2.selectedLabel')}
            </p>
            <p className="text-sm font-bold text-gray-800">
              {selectedPrakoshth.nameEn}
              {selectedPrakoshth.nameHi ? ` / ${selectedPrakoshth.nameHi}` : ''}
            </p>
          </div>
        </div>
      )}

      {/* NAVIGATION */}
      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={prevStep}
          className="flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold text-gray-500 transition hover:bg-gray-100 hover:text-[#631919]"
        >
          <ChevronLeft size={19} />
          {t('memberStep2.back')}
        </button>

        <button
          type="button"
          onClick={handleContinue}
          disabled={isLoading || Boolean(loadError) || !values.prakoshth}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#631919] px-8 py-4 font-bold text-white transition hover:bg-[#4d1313] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t('memberStep2.continueToDeclaration')}
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default MemberStep2;
