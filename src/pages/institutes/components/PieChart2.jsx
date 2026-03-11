import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart2 = ({ paidBill = 0, pendingBill = 0 }) => {
  const total = paidBill + pendingBill;

  const data = {
    labels: ['Collected', 'Pending'],
    datasets: [
      {
        data: [paidBill, pendingBill],
        backgroundColor: ['#10b981', '#f59e0b'], // teal & amber
        hoverBackgroundColor: ['#059669', '#d97706'],
        borderWidth: 3,
        borderColor: '#f9fafb', // soft gray border for separation
        cutout: '75%', // donut effect
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          font: { size: 14, weight: '500' },
          color: '#374151',
        },
      },
      tooltip: {
        backgroundColor: '#1f2937',
        titleColor: '#fff',
        bodyColor: '#e5e7eb',
        callbacks: {
          label: function (tooltipItem) {
            const value = tooltipItem.raw || 0;
            const percentage = total ? ((value / total) * 100).toFixed(1) : 0;
            return ` ${tooltipItem.label}: ₹${value.toLocaleString()} (${percentage}%)`;
          },
        },
      },
    },
    animation: {
      animateScale: true,
      animateRotate: true,
    },
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center w-full max-w-sm">
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Payment Overview
      </h2>
      <div style={{ width: '260px', height: '260px', position: 'relative' }}>
        <Pie data={data} options={options} />

        {/* Center Text */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
          }}
        >
          <p className="text-sm text-gray-500">Total</p>
          <p className="text-xl font-bold text-gray-800">
            ₹{total.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PieChart2;
