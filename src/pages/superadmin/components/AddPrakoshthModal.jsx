import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { RxCross1 } from 'react-icons/rx';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { useConstants } from '../../../i18n/useConstants';
import { addPrakoshth, updatePrakoshth } from '../../../redux/apis/prakoshth';

const AddPrakoshthModal = ({
  prakoshthId = undefined,
  closeModal,
  setRecallApi,
  recallApi,
}) => {
  const CONSTANTS = useConstants();
  const dispatch = useDispatch();

  const initialValues = {
    nameEn: '',
    nameHi: '',
    description: '',
  };

  const validationSchema = Yup.object({
    nameEn: Yup.string()
      .min(3, 'Must be at least 3 characters')
      .max(100, 'Cannot exceed 100 characters')
      .required('English Name is required'),
    nameHi: Yup.string()
      .min(3, 'Must be at least 3 characters')
      .max(100, 'Cannot exceed 100 characters')
      .required('Hindi Name is required'),
    description: Yup.string().max(
      250,
      'Description cannot exceed 250 characters'
    ),
  });

  const handleSubmit = (values, { setSubmitting }) => {
    const payload = {
      nameEn: values.nameEn.trim(),
      nameHi: values.nameHi.trim(),
      description: values.description ? values.description.trim() : '',
    };

    if (prakoshthId) {
      payload.prakoshthId = prakoshthId;
    }

    const action = prakoshthId ? updatePrakoshth : addPrakoshth;

    dispatch(action(payload)).then((res) => {
      if (res.success) {
        toast.success(res.message);
        setRecallApi((prev) => !prev);
        closeModal();
      } else {
        toast.error(res.message);
      }
      setSubmitting(false);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="m-4 bg-white p-6 rounded-lg shadow-lg w-[300px] sm:w-[400px] md:w-[500px] relative">
        <button
          className="text-gray-500 hover:text-gray-800 absolute top-3 right-3 text-lg"
          onClick={closeModal}
        >
          <RxCross1 />
        </button>

        <h3 className="mt-4 mb-6 text-gray-600 font-semibold text-center uppercase">
          {prakoshthId ? 'EDIT PRAKOSHTH' : 'ADD PRAKOSHTH'}
        </h3>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          enableReinitialize
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form>
              <div className="overflow-y-auto custom-scrollbar max-h-[40vh] py-2">
                <div className="font-semibold text-blue-500 text-xs pb-2 uppercase">
                  Prakoshth Details
                </div>

                {/* English Name */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700">
                    <span style={{ color: 'red' }}>* </span>Name (English)
                  </label>

                  <Field
                    name="nameEn"
                    className="custom-input"
                    placeholder="Enter English name"
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, ' ')
                        .trimStart();
                    }}
                  />

                  <ErrorMessage
                    name="nameEn"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </div>

                {/* Hindi Name */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700">
                    <span style={{ color: 'red' }}>* </span>Name (Hindi)
                  </label>

                  <Field
                    name="nameHi"
                    className="custom-input"
                    placeholder="Enter Hindi name"
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, ' ')
                        .trimStart();
                    }}
                  />

                  <ErrorMessage
                    name="nameHi"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </div>

                {/* Description */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700">
                    Description
                  </label>

                  <Field
                    as="textarea"
                    name="description"
                    rows="3"
                    className="custom-input"
                    placeholder="Enter description"
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/\s+/g, ' ')
                        .trimStart();
                    }}
                  />

                  <ErrorMessage
                    name="description"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </div>
              </div>

              <div className="flex gap-5 justify-center w-full pt-2">
                <button
                  className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 w-1/4"
                  onClick={closeModal}
                  type="button"
                >
                  {CONSTANTS.BUTTON.BACK}
                </button>

                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 w-1/4"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Saving...' : CONSTANTS.BUTTON.SAVE}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddPrakoshthModal;
