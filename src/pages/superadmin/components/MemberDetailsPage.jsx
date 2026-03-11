import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  FileText,
  ShieldCheck,
  Calendar,
  ChevronRight,
} from 'lucide-react'; // npm i lucide-react

import { fetchMemberDetails } from '../../../redux/apis/member';

const MemberDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [member, setMember] = useState(null);

  useEffect(() => {
    dispatch(fetchMemberDetails(id)).then((res) => {
      if (res.success) setMember(res.data);
      else toast.error(res.message || 'Failed to load');
    });
  }, [id, dispatch]);

  if (!member)
    return (
      <div className="p-20 text-center animate-pulse text-gray-400">
        Fetching records...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 lg:p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb / Header */}
        <div className="flex items-center justify-between mb-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-500">
            <Link
              to="/member-list"
              className="hover:text-indigo-600 transition-colors"
            >
              Members
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">Profile View</span>
          </nav>
          <Link
            to="/member-list"
            className="flex items-center px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 transition-all"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN: The Identity Card */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-28 h-28 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center text-4xl font-bold mb-4 ring-8 ring-indigo-50/50">
                  {member.name?.charAt(0)}
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-1">
                  {member.name}
                </h2>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-tighter mb-6">
                  ID: {member.formNumber}
                </span>

                <div className="w-full space-y-3">
                  <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                    <Phone className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="text-gray-700 font-medium">
                      {member.phoneNumber}
                    </span>
                  </div>
                  <div className="flex items-center p-3 bg-gray-50 rounded-xl">
                    <ShieldCheck className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="capitalize text-gray-700 font-medium">
                      {member.status} Status
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: The Data Grid */}
          <div className="lg:col-span-8 space-y-6">
            {/* Section: Core Profile */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <User className="w-5 h-5 mr-2 text-indigo-500" /> Personal
                Profile
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <InfoBlock
                  label="Guardian Name"
                  value={member.fatherOrHusbandName}
                />
                <InfoBlock
                  label="Voter ID Number"
                  value={member.voterId || 'N/A'}
                />
                <InfoBlock label="Current Age" value={`${member.age} Years`} />
                <InfoBlock
                  label="Form Reference"
                  value={`#${member.formNumber}`}
                />
              </div>
            </div>

            {/* Section: Work/Organization */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-indigo-500" />{' '}
                Administrative Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <InfoBlock
                  label="Prakoshth"
                  value={`${member.prakoshth?.nameEn}`}
                  subValue={member.prakoshth?.nameHi}
                />
                <InfoBlock
                  label="Polling Station"
                  value={
                    member.pollingStation?.name ||
                    member.customPollingStation ||
                    'None'
                  }
                />
              </div>
            </div>

            {/* Section: Location */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-indigo-500" /> Location
                Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                <InfoBlock label="District" value={member.district?.name} />
                <InfoBlock label="State" value={member.state?.name} />
              </div>
              <div className="pt-6 border-t border-gray-100">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Registered Address
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {member.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal Component for layout consistency
const InfoBlock = ({ label, value, subValue }) => (
  <div className="group">
    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-indigo-400 transition-colors">
      {label}
    </p>
    <p className="text-gray-900 font-semibold text-lg">{value}</p>
    {subValue && <p className="text-sm text-gray-500 mt-0.5">{subValue}</p>}
  </div>
);

export default MemberDetailsPage;
