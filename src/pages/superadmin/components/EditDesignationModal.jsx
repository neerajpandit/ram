import { useEffect, useState } from 'react';
import { X, Save } from 'lucide-react';
import { useTranslation } from '../../../i18n/useTranslation';

const LEVELS = [
  { value: 'NATIONAL', label: 'National' },
  { value: 'STATE', label: 'State' },
  { value: 'DISTRICT', label: 'District' },
  { value: 'NAGAR_NIKAY', label: 'Nagar Nikay' },
  { value: 'BLOCK', label: 'Block' },
  { value: 'GRAM_PANCHAYAT', label: 'Gram Panchayat' },
  { value: 'TEHSIL', label: 'Tehsil' },
];

const EditDesignationModal = ({ isOpen, designation, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen && designation) {
      setFormData({
        name: designation.name || '',
        nameHi: designation.nameHi || '',
        code: designation.code || '',
        level: designation.level || 'DISTRICT',
        maxMembers: designation.maxMembers ?? 1,
        tenureMonths: designation.tenureMonths ?? 36,
        description: designation.description || '',
        displayOrder: designation.displayOrder ?? 0,
        isActive: designation.isActive ?? true,
      });

      setErrors({});
      setSubmitting(false);
    }
  }, [isOpen, designation]);

  if (!isOpen || !designation) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Designation name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Minimum 2 characters required';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'Designation code is required';
    } else if (!/^[A-Z0-9_]{3,100}$/.test(formData.code.trim().toUpperCase())) {
      newErrors.code = 'Invalid designation code';
    }

    if (
      !Number.isInteger(Number(formData.maxMembers)) ||
      Number(formData.maxMembers) < 1
    ) {
      newErrors.maxMembers = 'Minimum 1 member required';
    }

    if (
      !Number.isInteger(Number(formData.tenureMonths)) ||
      Number(formData.tenureMonths) < 1
    ) {
      newErrors.tenureMonths = 'Minimum 1 month required';
    }

    if (
      !Number.isInteger(Number(formData.displayOrder)) ||
      Number(formData.displayOrder) < 0
    ) {
      newErrors.displayOrder = 'Display order must be 0 or greater';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const payload = {
      id: designation._id,
      name: formData.name.trim(),
      nameHi: formData.nameHi.trim(),
      code: formData.code.trim().toUpperCase(),
      level: formData.level,
      maxMembers: Number(formData.maxMembers),
      tenureMonths: Number(formData.tenureMonths),
      description: formData.description.trim(),
      displayOrder: Number(formData.displayOrder),
      isActive: formData.isActive,
    };

    try {
      setSubmitting(true);

      const success = await onSubmit(payload);

      if (success) {
        onClose();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100';

  const errorClass = 'mt-1 text-xs text-red-500';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !submitting) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Edit Designation
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Update designation details and organizational settings.
            </p>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Designation Name *
              </label>

              <input
                name="name"
                value={formData.name || ''}
                onChange={handleChange}
                className={inputClass}
                maxLength={100}
              />

              {errors.name && <p className={errorClass}>{errors.name}</p>}
            </div>

            {/* Hindi Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Designation Name (Hindi)
              </label>

              <input
                name="nameHi"
                value={formData.nameHi || ''}
                onChange={handleChange}
                placeholder="जिला अध्यक्ष"
                className={inputClass}
                maxLength={100}
              />
            </div>

            {/* Code */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Designation Code *
              </label>

              <input
                name="code"
                value={formData.code || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    code: e.target.value.toUpperCase().replace(/\s/g, '_'),
                  }))
                }
                className={inputClass}
                maxLength={100}
              />

              {errors.code && <p className={errorClass}>{errors.code}</p>}
            </div>

            {/* Level */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Organizational Level *
              </label>

              <select
                name="level"
                value={formData.level || 'DISTRICT'}
                onChange={handleChange}
                className={inputClass}
              >
                {LEVELS.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Max Members */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Maximum Members *
              </label>

              <input
                type="number"
                min="1"
                step="1"
                name="maxMembers"
                value={formData.maxMembers ?? 1}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.maxMembers && (
                <p className={errorClass}>{errors.maxMembers}</p>
              )}
            </div>

            {/* Tenure */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Tenure (Months) *
              </label>

              <input
                type="number"
                min="1"
                step="1"
                name="tenureMonths"
                value={formData.tenureMonths ?? 36}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.tenureMonths && (
                <p className={errorClass}>{errors.tenureMonths}</p>
              )}
            </div>

            {/* Display Order */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Display Order
              </label>

              <input
                type="number"
                min="0"
                step="1"
                name="displayOrder"
                value={formData.displayOrder ?? 0}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.displayOrder && (
                <p className={errorClass}>{errors.displayOrder}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Status
              </label>

              <select
                name="isActive"
                value={String(formData.isActive)}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isActive: e.target.value === 'true',
                  }))
                }
                className={inputClass}
              >
                <option value="true">{t('admin.common.active')}</option>
                <option value="false">{t('admin.common.inactive')}</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              rows={3}
              maxLength={500}
              value={formData.description || ''}
              onChange={handleChange}
              placeholder="Designation responsibilities..."
              className={`${inputClass} resize-none`}
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {(formData.description || '').length}/500
            </p>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              disabled={submitting}
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {submitting ? 'Updating...' : 'Update Designation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDesignationModal;
