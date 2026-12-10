// import React, { useEffect, useState } from 'react';
// import {
//   Building2,
//   School,
//   GraduationCap,
//   CircleDollarSign,
//   AlertCircle,
// } from 'lucide-react';
// import PieChart from './components/PieChart1';
// import PieChart2 from './components/PieChart2';
// import toast from 'react-hot-toast';

// // ✅ Simple Card Components
// const Card = ({ children, className = '' }) => (
//   <div
//     className={`bg-white rounded-2xl border shadow-sm p-6 transition hover:shadow-lg hover:-translate-y-1 ${className}`}
//   >
//     {children}
//   </div>
// );

// const CardHeader = ({ title, icon }) => (
//   <div className="flex items-center justify-between mb-3">
//     <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
//     {icon && <div className="text-gray-500">{icon}</div>}
//   </div>
// );

// const CardContent = ({ children }) => (
//   <div className="text-gray-800">{children}</div>
// );

// const SuperAdminDashboard = () => {
//   const [dashboardData, setDashboardData] = useState({
//     entities: 12,
//     institutes: 25,
//     students: 1200,
//     collectedAmount: 450000,
//     pendingAmount: 150000,
//   });

//   useEffect(() => {
//     try {
//       // Mock API Data
//       setDashboardData({
//         entities: 12,
//         institutes: 25,
//         students: 1200,
//         collectedAmount: 450000,
//         pendingAmount: 150000,
//       });
//     } catch (err) {
//       toast.error('Failed to load dashboard data');
//     }
//   }, []);

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       {/* Header */}
//       <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-lg p-8 text-white mb-10">
//         <h1 className="text-4xl font-bold">Innobles Smart Technology</h1>
//         <p className="mt-2 text-lg opacity-90">
//           Quick insights into entities, institutes, students & finance
//         </p>
//       </div>

//       {/* Top Stats */}
//       <section>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <Card>
//             <CardHeader
//               title="Total Cell/ कुल  प्रकोष्ठ"
//               icon={<Building2 className="h-6 w-6 text-amber-500" />}
//             />
//             <CardContent>
//               <p className="text-3xl font-bold">{dashboardData.entities}</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader
//               title="Total Members Apply"
//               icon={<School className="h-6 w-6 text-blue-500" />}
//             />
//             <CardContent>
//               <p className="text-3xl font-bold">{dashboardData.institutes}</p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader
//               title="Total Students"
//               icon={<GraduationCap className="h-6 w-6 text-green-500" />}
//             />
//             <CardContent>
//               <p className="text-3xl font-bold">{dashboardData.students}</p>
//             </CardContent>
//           </Card>
//         </div>
//       </section>

//       {/* Finance Overview */}
//       <section className="mt-12">
//         <h2 className="text-3xl font-semibold text-red-500 mb-6">
//           Finance Overview
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <Card>
//             <CardHeader
//               title="Collected Amount"
//               icon={<CircleDollarSign className="h-6 w-6 text-violet-500" />}
//             />
//             <CardContent>
//               <p className="text-2xl font-bold">
//                 ₹ {dashboardData.collectedAmount.toLocaleString()}
//               </p>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader
//               title="Pending Amount"
//               icon={<AlertCircle className="h-6 w-6 text-orange-500" />}
//             />
//             <CardContent>
//               <p className="text-2xl font-bold">
//                 ₹ {dashboardData.pendingAmount.toLocaleString()}
//               </p>
//             </CardContent>
//           </Card>

//           <Card className="flex items-center justify-center">
//             <CardContent>
//               <PieChart2
//                 paidBill={dashboardData.collectedAmount}
//                 pendingBill={dashboardData.pendingAmount}
//               />
//             </CardContent>
//           </Card>
//         </div>
//       </section>

//       {/* Distribution */}
//       <section className="mt-12">
//         <h2 className="text-3xl font-semibold text-red-500 mb-6">
//           Distribution
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <Card className="flex items-center justify-center">
//             <CardContent>
//               <PieChart
//                 rentedUnits={dashboardData.institutes}
//                 vacantUnits={dashboardData.entities}
//               />
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader title="Quick Stats" />
//             <CardContent>
//               <ul className="space-y-2 text-base text-gray-600">
//                 <li>🏢 Entities: {dashboardData.entities}</li>
//                 <li>🏫 Institutes: {dashboardData.institutes}</li>
//                 <li>🎓 Students: {dashboardData.students}</li>
//                 <li>
//                   💰 Collected: ₹{' '}
//                   {dashboardData.collectedAmount.toLocaleString()}
//                 </li>
//                 <li>
//                   ⚠️ Pending: ₹ {dashboardData.pendingAmount.toLocaleString()}
//                 </li>
//               </ul>
//             </CardContent>
//           </Card>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default SuperAdminDashboard;

import React, { useEffect, useState } from 'react';
import {
  Users,
  Flag,
  MapPinned,
  HandHeart,
  Wallet,
  AlertCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import PieChart from './components/PieChart1';
import PieChart2 from './components/PieChart2';

/* ---------- Reusable Cards ---------- */

const Card = ({ children, className = '' }) => (
  <div
    className={`bg-white rounded-2xl border shadow-sm p-6 hover:shadow-lg transition ${className}`}
  >
    {children}
  </div>
);

const CardHeader = ({ title, icon }) => (
  <div className="flex items-center justify-between mb-3">
    <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
    {icon}
  </div>
);

const CardContent = ({ children }) => (
  <div className="text-gray-800">{children}</div>
);

/* ---------- Dashboard ---------- */

const SuperAdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalMembers: 5200,
    prakoshth: 38,
    districts: 42,
    volunteers: 1200,
    donations: 850000,
    pendingMembers: 150,
  });

  useEffect(() => {
    try {
      /* API Call Future */
      setDashboardData({
        totalMembers: 5200,
        prakoshth: 38,
        districts: 42,
        volunteers: 1200,
        donations: 850000,
        pendingMembers: 150,
      });
    } catch (err) {
      toast.error('Failed to load dashboard');
    }
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}

      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-2xl shadow-lg p-8 text-white mb-10">
        <h1 className="text-4xl font-bold">Political Party Dashboard</h1>
        <p className="mt-2 text-lg opacity-90">
          Monitor members, organization structure & campaign data
        </p>
      </div>

      {/* Top Stats */}

      <section>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <Card>
            <CardHeader
              title="Total Members"
              icon={<Users className="text-blue-500" />}
            />
            <CardContent>
              <p className="text-3xl font-bold">{dashboardData.totalMembers}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader
              title="Total Prakoshth"
              icon={<Flag className="text-orange-500" />}
            />
            <CardContent>
              <p className="text-3xl font-bold">{dashboardData.prakoshth}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader
              title="Districts Covered"
              icon={<MapPinned className="text-green-500" />}
            />
            <CardContent>
              <p className="text-3xl font-bold">{dashboardData.districts}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader
              title="Active Volunteers"
              icon={<HandHeart className="text-purple-500" />}
            />
            <CardContent>
              <p className="text-3xl font-bold">{dashboardData.volunteers}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader
              title="Total Donations"
              icon={<Wallet className="text-pink-500" />}
            />
            <CardContent>
              <p className="text-2xl font-bold">
                ₹ {dashboardData.donations.toLocaleString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader
              title="Pending Applications"
              icon={<AlertCircle className="text-red-500" />}
            />
            <CardContent>
              <p className="text-3xl font-bold">
                {dashboardData.pendingMembers}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Donation Overview */}

      <section className="mt-12">
        <h2 className="text-3xl font-semibold text-red-500 mb-6">
          Donation Overview
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader title="Collected Donations" />
            <CardContent>
              ₹ {dashboardData.donations.toLocaleString()}
            </CardContent>
          </Card>

          <Card>
            <CardHeader title="Pending Donations" />
            <CardContent>₹ 150,000</CardContent>
          </Card>

          <Card className="flex items-center justify-center">
            <PieChart2
              paidBill={dashboardData.donations}
              pendingBill={150000}
            />
          </Card>
        </div>
      </section>

      {/* Organization Distribution */}

      <section className="mt-12">
        <h2 className="text-3xl font-semibold text-red-500 mb-6">
          Organization Distribution
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="flex items-center justify-center">
            <PieChart
              rentedUnits={dashboardData.prakoshth}
              vacantUnits={dashboardData.districts}
            />
          </Card>

          <Card>
            <CardHeader title="Quick Summary" />

            <CardContent>
              <ul className="space-y-2 text-gray-600">
                <li>👥 Members: {dashboardData.totalMembers}</li>

                <li>🏳️ Prakoshth: {dashboardData.prakoshth}</li>

                <li>📍 Districts: {dashboardData.districts}</li>

                <li>🤝 Volunteers: {dashboardData.volunteers}</li>

                <li>
                  💰 Donations: ₹ {dashboardData.donations.toLocaleString()}
                </li>

                <li>⚠️ Pending Members: {dashboardData.pendingMembers}</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default SuperAdminDashboard;
