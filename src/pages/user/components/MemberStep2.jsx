// import { Field } from 'formik';
// import { useEffect, useState } from 'react';
// import { useDispatch } from 'react-redux';
// import toast from 'react-hot-toast';
// import { fetchPrakoshthList } from '../../../redux/apis/prakoshth';
// import { ChevronLeft, Check, Search } from 'lucide-react';

// const MemberStep2 = ({ prevStep, isSubmitting }) => {
//   const dispatch = useDispatch();
//   const [prakoshthList, setPrakoshthList] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');

//   useEffect(() => {
//     dispatch(fetchPrakoshthList({ page: 1, limit: 100 })).then((res) => {
//       if (res.success) {
//         setPrakoshthList(res.data.prakoshths.filter((p) => p.status));
//       } else {
//         toast.error('Failed to fetch Prakoshth');
//       }
//     });
//   }, [dispatch]);

//   // Filter list based on search
//   const filteredList = prakoshthList.filter(
//     (p) =>
//       p.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.nameHi.includes(searchTerm)
//   );

//   return (
//     <div className="animate-in fade-in slide-in-from-right duration-500 flex flex-col h-full">
//       <div className="mb-6">
//         <h3 className="text-2xl font-black text-[#631919]">
//           Select Your Prakoshth
//         </h3>
//         <p className="text-gray-400 text-sm">
//           Which wing of RAM would you like to join?
//         </p>
//       </div>

//       {/* Search Bar for better UX on long lists */}
//       <div className="relative mb-4">
//         <Search
//           className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           size={18}
//         />
//         <input
//           type="text"
//           placeholder="Search Prakoshth (e.g. Youth, IT, Mahila)..."
//           className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F49D1A] outline-none text-sm"
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       {/* RESPONSIVE SCROLLABLE GRID */}
//       <div className="max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
//         <Field name="prakoshth">
//           {({ field, form }) => (
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//               {filteredList.map((p) => (
//                 <button
//                   key={p._id}
//                   type="button"
//                   onClick={() => form.setFieldValue('prakoshth', p._id)}
//                   className={`p-4 rounded-2xl border-2 text-left transition-all flex items-start justify-between group ${
//                     field.value === p._id
//                       ? 'border-[#F49D1A] bg-orange-50 ring-1 ring-[#F49D1A]'
//                       : 'border-gray-100 bg-white hover:border-orange-200'
//                   }`}
//                 >
//                   <div className="flex-1 pr-2">
//                     <p
//                       className={`font-bold leading-tight ${field.value === p._id ? 'text-[#631919]' : 'text-gray-700'}`}
//                     >
//                       {p.nameEn}
//                     </p>
//                     <p className="text-xs text-gray-500 mt-1 font-medium">
//                       {p.nameHi}
//                     </p>
//                   </div>

//                   <div
//                     className={`shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
//                       field.value === p._id
//                         ? 'bg-[#F49D1A] border-[#F49D1A]'
//                         : 'border-gray-200'
//                     }`}
//                   >
//                     {field.value === p._id && (
//                       <Check size={12} className="text-white font-bold" />
//                     )}
//                   </div>
//                 </button>
//               ))}

//               {filteredList.length === 0 && (
//                 <div className="col-span-full py-10 text-center text-gray-400 italic">
//                   No Prakoshth found matching your search.
//                 </div>
//               )}
//             </div>
//           )}
//         </Field>
//       </div>

//       {/* STICKY FOOTER BUTTONS */}
//       <div className="flex flex-col sm:flex-row items-center justify-between mt-8 pt-6 border-t border-gray-100 gap-4">
//         <button
//           type="button"
//           onClick={prevStep}
//           className="w-full sm:w-auto flex items-center justify-center gap-2 text-gray-500 font-bold hover:text-[#631919] px-4 py-2 transition-colors"
//         >
//           <ChevronLeft size={20} /> Edit Personal Info
//         </button>

//         <button
//           type="submit"
//           disabled={isSubmitting || !searchTerm} // Ensure a choice is made
//           className="w-full sm:w-auto bg-[#F49D1A] text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-[#e08e15] shadow-lg shadow-orange-100 active:scale-95 disabled:opacity-50 disabled:grayscale transition-all"
//         >
//           {isSubmitting ? (
//             <span className="flex items-center gap-2 italic">
//               Processing...
//             </span>
//           ) : (
//             'SUBMIT MEMBERSHIP'
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default MemberStep2;

import { Field } from 'formik';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchPrakoshthList } from '../../../redux/apis/prakoshth';
import { ChevronLeft, Check, Search } from 'lucide-react';

const MemberStep2 = ({ prevStep, isSubmitting }) => {
  const dispatch = useDispatch();
  const [prakoshthList, setPrakoshthList] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchPrakoshthList({ page: 1, limit: 100 })).then((res) => {
      if (res.success)
        setPrakoshthList(res.data.prakoshths.filter((p) => p.status));
    });
  }, [dispatch]);

  const filtered = prakoshthList.filter((p) =>
    p.nameEn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in fade-in slide-in-from-right duration-500">
      <div className="mb-6">
        <h3 className="text-2xl font-black text-[#631919]">Select Category</h3>
        <p className="text-gray-400 text-sm">
          Choose the wing you want to contribute to.
        </p>
      </div>

      <div className="relative mb-6">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          placeholder="Search wings..."
          className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl outline-none focus:ring-2 focus:ring-orange-400"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
        <Field name="prakoshth">
          {({ field, form }) => (
            <>
              {filtered.map((p) => (
                <button
                  key={p._id}
                  type="button"
                  onClick={() => form.setFieldValue('prakoshth', p._id)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${field.value === p._id ? 'border-[#FF7700] bg-orange-50' : 'border-gray-50 bg-white hover:border-orange-200'}`}
                >
                  <div>
                    <p
                      className={`font-bold text-sm ${field.value === p._id ? 'text-[#631919]' : 'text-gray-700'}`}
                    >
                      {p.nameEn}
                    </p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">
                      {p.nameHi}
                    </p>
                  </div>
                  {field.value === p._id && (
                    <div className="bg-[#FF7700] p-1 rounded-full text-white">
                      <Check size={12} />
                    </div>
                  )}
                </button>
              ))}
            </>
          )}
        </Field>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between mt-10 gap-4 border-t pt-6">
        <button
          type="button"
          onClick={prevStep}
          className="flex items-center gap-2 font-bold text-gray-400"
        >
          <ChevronLeft /> BACK
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto bg-[#FF7700] text-white px-10 py-4 rounded-2xl font-black text-lg shadow-xl shadow-orange-100 disabled:opacity-50"
        >
          {isSubmitting ? 'PROCESSING...' : 'JOIN RAM PARTY'}
        </button>
      </div>
    </div>
  );
};

export default MemberStep2;
