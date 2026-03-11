import React, { useEffect, useState } from 'react';
import DetailsCard from './components/DetailsCard'; // fixed path
import toast from 'react-hot-toast';
import { fetchDashboard } from '../../redux/apis/dashboard';
import { useDispatch } from 'react-redux';
import PieChart2 from './components/PieChart2'; // fixed path
import LineChart2 from './components/LineChart2'; // new chart

const mockData = {
  institutes: 12,
  instituteLimit: 20,
  students: 1500,
  collectedAmount: 450000,
  pendingAmount: 120000,
  monthlyTrends: [50000, 75000, 60000, 80000, 90000, 70000], // mock for line chart
};

const EntityDashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(mockData);
  const dispatch = useDispatch();

  useEffect(() => {
    const payload = {};
    dispatch(fetchDashboard(payload)).then((res) => {
      if (res.success && res.data) {
        setDashboardData({
          institutes: res.data.institutes ?? mockData.institutes,
          instituteLimit: res.data.instituteLimit ?? mockData.instituteLimit,
          students: res.data.students ?? mockData.students,
          collectedAmount: res.data.collectedAmount ?? mockData.collectedAmount,
          pendingAmount: res.data.pendingAmount ?? mockData.pendingAmount,
          monthlyTrends: res.data.monthlyTrends ?? mockData.monthlyTrends,
        });
      } else {
        toast.error(res.message || 'Failed to load dashboard data');
        setDashboardData(mockData); // fallback
      }
    });
  }, [dispatch]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          <span className="text-primary">Entity</span> Dashboard
        </h1>
      </div>

      {/* Top Cards */}
      <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        <DetailsCard
          icon="fa-solid fa-school"
          heading="Total Institutes"
          total={dashboardData.institutes}
          array={[]}
          color="blue"
          type="value"
        />
        <DetailsCard
          icon="fa-solid fa-layer-group"
          heading="Institute Limit"
          total={dashboardData.instituteLimit}
          array={[]}
          color="amber"
          type="value"
        />
        <DetailsCard
          icon="fa-solid fa-money-check-dollar"
          heading="Collected Payment"
          total={`₹ ${dashboardData.collectedAmount.toLocaleString()}`}
          array={[]}
          color="violet"
          type="rupee"
        />
        <DetailsCard
          icon="fa-solid fa-road-circle-exclamation"
          heading="Pending Payment"
          total={`₹ ${dashboardData.pendingAmount.toLocaleString()}`}
          array={[]}
          color="orange"
          type="rupee"
        />
        <DetailsCard
          icon="fa-solid fa-user-graduate"
          heading="Total Students"
          total={dashboardData.students}
          array={[]}
          color="green"
          type="value"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex items-center justify-center">
          <PieChart2
            paidBill={dashboardData.collectedAmount}
            pendingBill={dashboardData.pendingAmount}
          />
        </div>

        {/* Line Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <LineChart2 data={dashboardData.monthlyTrends} />
        </div>
      </div>
    </div>
  );
};

export default EntityDashboardPage;
