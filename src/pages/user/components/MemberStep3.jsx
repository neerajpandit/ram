import { useFormikContext } from 'formik';
import { ArrowLeft, CheckCircle2, LoaderCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const DECLARATION_1 =
  'I have true faith and allegiance to the Constitution of India and being influenced by the objectives of Rashtriya Adhikar Morcha (R.A.M.) and having faith in its constitution, I wish to become a member of the organization. I am above 18 years of age.';

const DECLARATION_2 =
  'I will deposit the annual membership fee of the organization as per ₹10/- (Rupees Ten only) for three membership years for the period from March 2026 to February 2029.';

const MemberStep3 = ({ prevStep, isSubmitting }) => {
  const { values, setFieldValue, setFieldTouched } = useFormikContext();

  const accepted1 = Boolean(values.acceptedDeclaration1);
  const accepted2 = Boolean(values.acceptedDeclaration2);

  const bothAccepted = accepted1 && accepted2;

  const updateDeclaration = (first, second) => {
    setFieldValue('acceptedDeclaration1', first);
    setFieldValue('acceptedDeclaration2', second);

    const declarationText =
      first && second ? `${DECLARATION_1}\n\n${DECLARATION_2}` : '';

    setFieldValue('declarence', declarationText);
    setFieldTouched('declarence', true, false);
  };

  const handleSubmitClick = (event) => {
    if (!bothAccepted) {
      event.preventDefault();
      toast.error('Please accept both declarations.');
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-right duration-300">
      {/* Heading */}
      <div className="mb-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
            <CheckCircle2 size={21} className="text-[#FF7700]" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#631919]">
              Member Declaration
            </h3>

            <p className="text-xs text-gray-500">
              Please read and accept both declarations.
            </p>
          </div>
        </div>

        <div className="mt-5 h-1 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-full rounded-full bg-[#FF7700]" />
        </div>
      </div>

      <div className="space-y-5">
        {/* Declaration 1 */}
        <label
          className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${
            accepted1
              ? 'border-green-300 bg-green-50'
              : 'border-orange-100 bg-orange-50/40 hover:border-orange-300'
          }`}
        >
          <input
            type="checkbox"
            name="acceptedDeclaration1"
            checked={accepted1}
            onChange={(event) =>
              updateDeclaration(event.target.checked, accepted2)
            }
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#631919]"
          />

          <span className="text-sm leading-7 text-gray-700">
            {DECLARATION_1}
          </span>
        </label>

        {/* Declaration 2 */}
        <label
          className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${
            accepted2
              ? 'border-green-300 bg-green-50'
              : 'border-orange-100 bg-orange-50/40 hover:border-orange-300'
          }`}
        >
          <input
            type="checkbox"
            name="acceptedDeclaration2"
            checked={accepted2}
            onChange={(event) =>
              updateDeclaration(accepted1, event.target.checked)
            }
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#631919]"
          />

          <span className="text-sm leading-7 text-gray-700">
            {DECLARATION_2}
          </span>
        </label>
      </div>

      {/* Status */}
      <div className="mt-5 rounded-xl bg-gray-50 p-4">
        <p className="text-sm font-semibold text-gray-700">
          Declaration status
        </p>

        <p
          className={`mt-1 text-sm font-medium ${
            bothAccepted ? 'text-green-600' : 'text-orange-600'
          }`}
        >
          {bothAccepted
            ? 'Both declarations accepted.'
            : 'Please accept both declarations.'}
        </p>
      </div>

      {/* Navigation */}
      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row">
        <button
          type="button"
          onClick={prevStep}
          disabled={isSubmitting}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-4 text-sm font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          type="submit"
          disabled={!bothAccepted || isSubmitting}
          onClick={handleSubmitClick}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition ${
            bothAccepted
              ? 'bg-[#631919] text-white hover:bg-[#4d1313]'
              : 'cursor-not-allowed bg-gray-200 text-gray-400'
          }`}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Submitting...
            </>
          ) : (
            'Submit Membership Application'
          )}
        </button>
      </div>
    </div>
  );
};

export default MemberStep3;
