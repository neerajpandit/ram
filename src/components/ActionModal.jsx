import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useMemo } from 'react';
import { RxCross1 } from 'react-icons/rx';
import toast from 'react-hot-toast';
import { useConstants } from '../i18n/useConstants';
import { useTranslation } from '../i18n/useTranslation';
import { useDispatch } from 'react-redux';
import { updateStatus } from '../redux/apis/object';

const typeLabelKey = (type) => {
  if (type === 'property type') return 'actionModal.propertyType';
  if (type === 'additional charge') return 'actionModal.additionalCharge';
  if (type === 'one time charge') return 'actionModal.oneTimeCharge';
  return null;
};

const ActionModal = ({
  closeModal,
  type,
  id,
  currentStatus,
  setRecallApi,
  recallApi,
}) => {
  const CONSTANTS = useConstants();
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const validationSchema = useMemo(
    () =>
      Yup.object({
        status: Yup.string()
          .oneOf(['0', '1'], t('validation.invalidStatus'))
          .required(t('validation.actionRequired')),
      }),
    [t]
  );

  const initialValues = {
    status: currentStatus || '1',
  };

  const typeLabel = typeLabelKey(type) ? t(typeLabelKey(type)) : type;

  const handleSubmit = (values, { setSubmitting }) => {
    const payload = {};
    if (type === 'property type') {
      payload.id = id;
      payload.type = 'property-type';
      payload.status = values.status;
    }
    if (type === 'additional charge') {
      payload.id = id;
      payload.type = 'additional-charge';
      payload.status = values.status;
    }
    if (type === 'one time charge') {
      payload.id = id;
      payload.type = 'one-time-charge';
      payload.status = values.status;
    }
    dispatch(updateStatus(payload)).then((res) => {
      if (res.success) {
        toast.success(res.message);
        setRecallApi(!recallApi);
        closeModal();
      } else {
        toast.error(res.message);
      }
      setSubmitting(false);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="m-4 bg-white p-6 rounded-lg shadow-lg w-[300px] sm:w-[350px] md:w-[380px] lg:w-[400px] text-center relative">
        <button
          className="text-gray-500 hover:text-gray-800 absolute top-3 right-3 text-lg"
          onClick={closeModal}
        >
          <RxCross1 />
        </button>
        <h3 className="mt-4 mb-6 text-gray-600 font-semibold uppercase">
          {typeLabel} {CONSTANTS.MODAL_HEADING.ACTION_MODAL}
        </h3>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="mb-5">
                <label
                  htmlFor="status"
                  className="block text-left text-sm font-medium leading-6 text-gray-700"
                >
                  {CONSTANTS.LABEL.CHANGE_STATUS}
                </label>
                <Field
                  as="select"
                  name="status"
                  className="custom-input text-xs uppercase text-gray-500 font-semibold"
                  placeholder={t('actionModal.selectAction')}
                >
                  <option value="0" label={t('status.active')} />
                  <option value="1" label={t('status.inactive')} />
                </Field>
                <ErrorMessage
                  name="status"
                  component="div"
                  className="text-xs text-red-500 text-left mt-1"
                />
              </div>

              <div className="flex gap-5 justify-between w-full">
                <div className="flex-1">
                  <button
                    type="button"
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 w-full"
                    onClick={closeModal}
                  >
                    {CONSTANTS.BUTTON.BACK}
                  </button>
                </div>
                <div className="flex-1">
                  <button
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 w-full"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t('common.saving') : CONSTANTS.BUTTON.SAVE}
                  </button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ActionModal;
