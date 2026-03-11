import React, { useEffect, useState } from 'react';
import DetailsCard from './components/DetailsCard';
import toast from 'react-hot-toast';
import { fetchDashboard } from '../../redux/apis/dashboard';
import { useDispatch } from 'react-redux';
import PieChart2 from './components/PieChart2';
import LineChart from './components/LineChart'; // 👉 new component you’ll add

const InstituteDashboardPage = () => {
  const [categories, setCategories] = useState(0);
  const [students, setStudents] = useState(0);
  const [pendingPayment, setPendingPayment] = useState(0);
  const [collectedPayment, setCollectedPayment] = useState(0);

  const dispatch = useDispatch();

  useEffect(() => {
    const payload = {};
    dispatch(fetchDashboard(payload)).then((res) => {
      if (res.success) {
        const data = res.data || {};

        setCategories(data.categories || 5); // fallback mock data
        setStudents(data.students || 120);
        setPendingPayment(data.pendingPayment || 45000);
        setCollectedPayment(data.collectedPayment || 80000);
      } else {
        toast.error(res.message || 'Failed to load dashboard');
        // fallback mock data
        setCategories(5);
        setStudents(120);
        setPendingPayment(45000);
        setCollectedPayment(80000);
      }
    });
  }, [dispatch]);

  return (
    <div className="p-3">
      {/* Title */}
      <div className="flex items-center justify-start gap-3">
        <h1 className="text-2xl font-bold text-gray-800">
          <span className="text-primary">Institute</span> Dashboard
        </h1>
      </div>

      {/* Overview Cards */}
      <h2 className="text-md font-semibold text-pink-600 uppercase pt-8 pb-1">
        Overview
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <DetailsCard
          icon="fa-solid fa-layer-group"
          heading="No of Categories"
          total={categories}
          array={[]}
          color="blue"
          type="value"
        />
        <DetailsCard
          icon="fa-solid fa-users"
          heading="No of Students"
          total={students}
          array={[]}
          color="green"
          type="value"
        />
        <DetailsCard
          icon="fa-solid fa-money-bill-wave"
          heading="Pending Payment"
          total={`₹ ${pendingPayment}`}
          array={[]}
          color="red"
          type="rupee"
        />
        <DetailsCard
          icon="fa-solid fa-money-check-dollar"
          heading="Collected Payment"
          total={`₹ ${collectedPayment}`}
          array={[]}
          color="amber"
          type="rupee"
        />
      </div>

      {/* Charts Section */}
      <h2 className="text-md font-semibold text-pink-600 uppercase pt-8 pb-1">
        Analytics
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Payment Split Pie */}
        <div className="bg-white rounded-xl shadow-md p-4 flex justify-center">
          <PieChart2 paidBill={collectedPayment} pendingBill={pendingPayment} />
        </div>

        {/* Students Growth Line Chart */}
        <div className="bg-white rounded-xl shadow-md p-4">
          <LineChart />
        </div>
      </div>
    </div>
  );
};

export default InstituteDashboardPage;
