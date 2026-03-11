// import { useEffect, useState } from 'react';
// import { Field, useFormikContext } from 'formik';
// import { ArrowRight } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import toast from 'react-hot-toast';
// import {
//   fetchStateList,
//   fetchDistrictList,
// } from '../../../redux/apis/stateDist';

// // ===== MemberStep1 Component =====
// const MemberStep1 = ({ nextStep }) => {
//   const dispatch = useDispatch();
//   const {
//     values,
//     setFieldValue,
//     errors,
//     touched,
//     handleBlur,
//     handleChange,
//     validateForm,
//     setTouched,
//     isValid,
//     dirty,
//   } = useFormikContext();

//   const [stateList, setStateList] = useState([]);
//   const [districtList, setDistrictList] = useState([]);

//   // Fetch States
//   const loadStates = () => {
//     dispatch(fetchStateList({ limit: 100 })).then((res) => {
//       if (res.success) setStateList(res.data || []);
//       else toast.error('Failed to load states');
//     });
//   };

//   // Fetch Districts by State
//   const loadDistricts = (stateId) => {
//     if (!stateId) return;
//     dispatch(fetchDistrictList({ state: stateId, limit: 100 })).then((res) => {
//       if (res.success) setDistrictList(res.data || []);
//       else toast.error('Failed to load districts');
//     });
//   };

//   useEffect(() => loadStates(), []);
//   useEffect(() => {
//     loadDistricts(values.state);
//     setFieldValue('district', '');
//   }, [values.state]);

//   // Touch all fields to show validation errors when needed
//   const touchAllFields = () => {
//     const allTouched = {};
//     Object.keys(values).forEach((field) => {
//       allTouched[field] = true;
//     });
//     setTouched(allTouched, true);
//   };

//   return (
//     <div className="animate-in fade-in slide-in-from-right duration-500">
//       <div className="mb-8">
//         <h3 className="text-2xl font-black text-[#631919]">
//           Personal Identity
//         </h3>
//         <p className="text-gray-400 text-sm">
//           Please provide your details exactly as per your Voter ID.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//         {/* Full Name */}
//         <InputWrapper
//           label="Full Name / पूरा नाम"
//           error={errors.name}
//           touched={touched.name}
//         >
//           <Field
//             name="name"
//             type="text"
//             placeholder="John Doe"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//             onKeyPress={(e) => {
//               if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault();
//             }}
//           />
//         </InputWrapper>

//         {/* Phone Number */}
//         <InputWrapper
//           label="Phone Number / फ़ोन नंबर"
//           error={errors.phoneNumber}
//           touched={touched.phoneNumber}
//         >
//           <Field
//             name="phoneNumber"
//             type="text"
//             placeholder="9988776655"
//             maxLength="10"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//             onKeyPress={(e) => {
//               if (!/[0-9]/.test(e.key)) e.preventDefault();
//             }}
//           />
//         </InputWrapper>

//         {/* Voter ID */}
//         <InputWrapper
//           label="Voter ID / मतदाता पहचान पत्र संख्या"
//           error={errors.voterId}
//           touched={touched.voterId}
//         >
//           <Field
//             name="voterId"
//             type="text"
//             placeholder="ABC1234567"
//             maxLength="15"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//           />
//         </InputWrapper>

//         {/* Guardian Name */}
//         <InputWrapper
//           label="Guardian Name / अभिभावक का नाम"
//           error={errors.fatherOrHusbandName}
//           touched={touched.fatherOrHusbandName}
//         >
//           <Field
//             name="fatherOrHusbandName"
//             type="text"
//             placeholder="Father/Husband Name"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//             onKeyPress={(e) => {
//               if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault();
//             }}
//           />
//         </InputWrapper>

//         {/* State */}
//         <InputWrapper
//           label="State / राज्य"
//           error={errors.state}
//           touched={touched.state}
//         >
//           <Field
//             name="state"
//             as="select"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//           >
//             <option value="">Select State</option>
//             {stateList.map((s) => (
//               <option key={s._id} value={s._id}>
//                 {s.nameEn}/{s.nameHi}
//               </option>
//             ))}
//           </Field>
//         </InputWrapper>

//         {/* District */}
//         <InputWrapper
//           label="District / ज़िला"
//           error={errors.district}
//           touched={touched.district}
//         >
//           <Field
//             name="district"
//             as="select"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//           >
//             <option value="">Select District</option>
//             {districtList.map((d) => (
//               <option key={d._id} value={d._id}>
//                 {d.nameEn}/{d.nameHi}
//               </option>
//             ))}
//           </Field>
//         </InputWrapper>

//         {/* Age */}
//         <InputWrapper
//           label="Age / उम्र"
//           error={errors.age}
//           touched={touched.age}
//         >
//           <Field
//             name="age"
//             type="number"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//           />
//         </InputWrapper>

//         {/* Pin Code */}
//         <InputWrapper
//           label="Pin Code / पिन कोड"
//           error={errors.pinCode}
//           touched={touched.pinCode}
//         >
//           <Field
//             name="pinCode"
//             type="text"
//             maxLength="6"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//             onKeyPress={(e) => {
//               if (!/[0-9]/.test(e.key)) e.preventDefault();
//             }}
//           />
//         </InputWrapper>

//         {/* Constituency */}
//         <InputWrapper
//           label="Constituency / निर्वाचन क्षेत्र"
//           error={errors.constituency}
//           touched={touched.constituency}
//         >
//           <Field
//             name="constituency"
//             type="text"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//           />
//         </InputWrapper>

//         {/* Polling Station */}
//         <InputWrapper
//           label="Polling Station / पूलिंग स्टेशन का नाम"
//           error={errors.pollingStation}
//           touched={touched.pollingStation}
//         >
//           <Field
//             name="pollingStation"
//             type="text"
//             className="custom-input"
//             onChange={handleChange}
//             onBlur={handleBlur}
//           />
//         </InputWrapper>

//         {/* Address */}
//         <div className="md:col-span-2">
//           <InputWrapper
//             label="Full Residential Address / पूरा आवासीय पता"
//             error={errors.address}
//             touched={touched.address}
//           >
//             <Field
//               name="address"
//               as="textarea"
//               rows="2"
//               className="custom-input pt-3"
//               onChange={handleChange}
//               onBlur={handleBlur}
//             />
//           </InputWrapper>
//         </div>
//       </div>

//       {/* ===== Next Button ===== */}
//       <div className="flex justify-end mt-10">
//         <button
//           type="button"
//           onClick={nextStep}
//           disabled={!isValid} // stays disabled until all fields are valid
//           className={`bg-[#631919] text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg transition-all
//     ${!isValid ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#4d1313]'}`}
//         >
//           Proceed to Step 2 <ArrowRight size={20} />
//         </button>
//       </div>
//     </div>
//   );
// };

// // ===== InputWrapper Component =====
// const InputWrapper = ({ label, children, error, touched }) => (
//   <div className="space-y-1">
//     <label className="text-[10px] uppercase font-black text-gray-400 tracking-widest ml-1">
//       {label}
//     </label>
//     <div className="relative">{children}</div>
//     {error && touched && (
//       <div className="text-red-500 text-xs ml-1 mt-1">{error}</div>
//     )}
//   </div>
// );

// export default MemberStep1;

import { useEffect, useState } from 'react';
import { Field, useFormikContext } from 'formik';
import { ArrowRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
  fetchStateList,
  fetchDistrictList,
} from '../../../redux/apis/stateDist';

const MemberStep1 = ({ nextStep }) => {
  const dispatch = useDispatch();

  const {
    values,
    setFieldValue,
    errors,
    touched,
    handleBlur,
    handleChange,
    isValid,
  } = useFormikContext();

  const [stateList, setStateList] = useState([]);
  const [districtList, setDistrictList] = useState([]);

  // ===== Required Fields for Step 1 =====
  const requiredFields = [
    'name',
    'phoneNumber',
    'voterId',
    'fatherOrHusbandName',
    'state',
    'district',
    'age',
    'pinCode',
    'constituency',
    'pollingStation',
    'address',
  ];

  const isStep1Complete =
    requiredFields.every((field) => values[field] && values[field] !== '') &&
    isValid;

  // ===== Fetch States =====
  const loadStates = () => {
    dispatch(fetchStateList({ limit: 100 })).then((res) => {
      if (res.success) setStateList(res.data || []);
      else toast.error('Failed to load states');
    });
  };

  // ===== Fetch Districts =====
  const loadDistricts = (stateId) => {
    if (!stateId) return;

    dispatch(fetchDistrictList({ state: stateId, limit: 100 })).then((res) => {
      if (res.success) setDistrictList(res.data || []);
      else toast.error('Failed to load districts');
    });
  };

  useEffect(() => {
    loadStates();
  }, []);

  useEffect(() => {
    if (values.state) {
      loadDistricts(values.state);
      setFieldValue('district', '');
    }
  }, [values.state]);

  return (
    <div className="animate-in fade-in slide-in-from-right duration-500">
      <div className="mb-8">
        <h3 className="text-2xl font-black text-[#631919]">
          Personal Identity
        </h3>
        <p className="text-gray-400 text-sm">
          Please provide your details exactly as per your Voter ID.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Full Name */}
        <InputWrapper
          label="Full Name / पूरा नाम"
          error={errors.name}
          touched={touched.name}
        >
          <Field
            name="name"
            type="text"
            placeholder="John Doe"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* Phone */}
        <InputWrapper
          label="Phone Number / फ़ोन नंबर"
          error={errors.phoneNumber}
          touched={touched.phoneNumber}
        >
          <Field
            name="phoneNumber"
            type="text"
            placeholder="9988776655"
            maxLength="10"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* Voter ID */}
        <InputWrapper
          label="Voter ID / मतदाता पहचान पत्र संख्या"
          error={errors.voterId}
          touched={touched.voterId}
        >
          <Field
            name="voterId"
            type="text"
            placeholder="ABC1234567"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* Guardian */}
        <InputWrapper
          label="Guardian Name / अभिभावक का नाम"
          error={errors.fatherOrHusbandName}
          touched={touched.fatherOrHusbandName}
        >
          <Field
            name="fatherOrHusbandName"
            type="text"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* State */}
        <InputWrapper
          label="State / राज्य"
          error={errors.state}
          touched={touched.state}
        >
          <Field
            name="state"
            as="select"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select State</option>
            {stateList.map((s) => (
              <option key={s._id} value={s._id}>
                {s.nameEn}/{s.nameHi}
              </option>
            ))}
          </Field>
        </InputWrapper>

        {/* District */}
        <InputWrapper
          label="District / ज़िला"
          error={errors.district}
          touched={touched.district}
        >
          <Field
            name="district"
            as="select"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">Select District</option>
            {districtList.map((d) => (
              <option key={d._id} value={d._id}>
                {d.nameEn}/{d.nameHi}
              </option>
            ))}
          </Field>
        </InputWrapper>

        {/* Age */}
        <InputWrapper
          label="Age / उम्र"
          error={errors.age}
          touched={touched.age}
        >
          <Field
            name="age"
            type="number"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* PinCode */}
        <InputWrapper
          label="Pin Code / पिन कोड"
          error={errors.pinCode}
          touched={touched.pinCode}
        >
          <Field
            name="pinCode"
            type="text"
            maxLength="6"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* Constituency */}
        <InputWrapper
          label="Constituency / निर्वाचन क्षेत्र"
          error={errors.constituency}
          touched={touched.constituency}
        >
          <Field
            name="constituency"
            type="text"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* Polling Station */}
        <InputWrapper
          label="Polling Station / पूलिंग स्टेशन"
          error={errors.pollingStation}
          touched={touched.pollingStation}
        >
          <Field
            name="pollingStation"
            type="text"
            className="custom-input"
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </InputWrapper>

        {/* Address */}
        <div className="md:col-span-2">
          <InputWrapper
            label="Full Address / पूरा आवासीय पता"
            error={errors.address}
            touched={touched.address}
          >
            <Field
              name="address"
              as="textarea"
              rows="2"
              className="custom-input pt-3"
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </InputWrapper>
        </div>
      </div>

      {/* ===== Next Button ===== */}
      <div className="flex justify-end mt-10">
        <button
          type="button"
          onClick={nextStep}
          disabled={!isStep1Complete}
          className={`bg-[#631919] text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg transition-all
          ${
            !isStep1Complete
              ? 'opacity-50 cursor-not-allowed'
              : 'hover:bg-[#4d1313]'
          }`}
        >
          Proceed to Step 2 <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

// ===== Input Wrapper =====
const InputWrapper = ({ label, children, error, touched }) => (
  <div className="space-y-1">
    <label className="text-[10px] uppercase font-black text-gray-400 tracking-widest ml-1">
      {label}
    </label>

    <div className="relative">{children}</div>

    {error && touched && (
      <div className="text-red-500 text-xs ml-1 mt-1">{error}</div>
    )}
  </div>
);

export default MemberStep1;