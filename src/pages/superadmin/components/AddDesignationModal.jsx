import { useEffect, useState } from 'react';
import { X, Plus } from 'lucide-react';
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

const INITIAL_FORM = {
  name: '',
  nameHi: '',
  code: '',
  level: 'DISTRICT',
  maxMembers: 1,
  tenureMonths: 36,
  description: '',
  displayOrder: 0,
};

const AddDesignationModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setFormData(INITIAL_FORM);
      setErrors({});
      setSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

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
      newErrors.name = 'Name must contain at least 2 characters';
    }

    if (!formData.code.trim()) {
      newErrors.code = 'Designation code is required';
    } else if (!/^[A-Z0-9_]{3,100}$/.test(formData.code.trim().toUpperCase())) {
      newErrors.code =
        'Use at least 3 characters: uppercase letters, numbers or underscores';
    }

    if (
      !Number.isInteger(Number(formData.maxMembers)) ||
      Number(formData.maxMembers) < 1
    ) {
      newErrors.maxMembers = 'Maximum members must be at least 1';
    }

    if (
      !Number.isInteger(Number(formData.tenureMonths)) ||
      Number(formData.tenureMonths) < 1
    ) {
      newErrors.tenureMonths = 'Tenure must be at least 1 month';
    }

    if (
      !Number.isInteger(Number(formData.displayOrder)) ||
      Number(formData.displayOrder) < 0
    ) {
      newErrors.displayOrder = 'Display order cannot be negative';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const payload = {
      name: formData.name.trim(),
      nameHi: formData.nameHi.trim(),
      code: formData.code.trim().toUpperCase(),
      level: formData.level,
      maxMembers: Number(formData.maxMembers),
      tenureMonths: Number(formData.tenureMonths),
      description: formData.description.trim(),
      displayOrder: Number(formData.displayOrder),
    };

    try {
      setSubmitting(true);

      const success = await onSubmit(payload);

      if (success) {
        setFormData(INITIAL_FORM);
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
              Add New Designation
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Create a designation for the party organization.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Designation Name <span className="text-red-500">*</span>
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. District President"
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
                value={formData.nameHi}
                onChange={handleChange}
                placeholder="जिला अध्यक्ष"
                className={inputClass}
                maxLength={100}
              />
            </div>

            {/* Code */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Designation Code <span className="text-red-500">*</span>
              </label>

              <input
                name="code"
                value={formData.code}
                onChange={(e) =>
                  handleChange({
                    target: {
                      name: 'code',
                      value: e.target.value.toUpperCase().replace(/\s/g, '_'),
                    },
                  })
                }
                placeholder="e.g. DISTRICT_PRESIDENT"
                className={inputClass}
                maxLength={100}
              />

              {errors.code && <p className={errorClass}>{errors.code}</p>}

              <p className="mt-1 text-xs text-gray-400">
                Use uppercase letters, numbers and underscores.
              </p>
            </div>

            {/* Level */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Organizational Level <span className="text-red-500">*</span>
              </label>

              <select
                name="level"
                value={formData.level}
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
                Maximum Members <span className="text-red-500">*</span>
              </label>

              <input
                type="number"
                name="maxMembers"
                min="1"
                step="1"
                value={formData.maxMembers}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.maxMembers && (
                <p className={errorClass}>{errors.maxMembers}</p>
              )}

              <p className="mt-1 text-xs text-gray-400">
                Maximum people who can hold this designation in one unit.
              </p>
            </div>

            {/* Tenure */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Tenure (Months) <span className="text-red-500">*</span>
              </label>

              <input
                type="number"
                name="tenureMonths"
                min="1"
                step="1"
                value={formData.tenureMonths}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.tenureMonths && (
                <p className={errorClass}>{errors.tenureMonths}</p>
              )}

              <p className="mt-1 text-xs text-gray-400">
                Example: 36 months = 3 years.
              </p>
            </div>

            {/* Display Order */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Display Order
              </label>

              <input
                type="number"
                name="displayOrder"
                min="0"
                step="1"
                value={formData.displayOrder}
                onChange={handleChange}
                className={inputClass}
              />

              {errors.displayOrder && (
                <p className={errorClass}>{errors.displayOrder}</p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              maxLength={500}
              placeholder="Describe the responsibilities of this designation..."
              className={`${inputClass} resize-none`}
            />

            <p className="mt-1 text-right text-xs text-gray-400">
              {formData.description.length}/500
            </p>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Plus size={16} />
              {submitting ? 'Creating...' : 'Create Designation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDesignationModal;
