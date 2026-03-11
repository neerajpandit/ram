import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart2 = ({ paidBill = 0, pendingBill = 0 }) => {
  const total = paidBill + pendingBill;

  const data = {
    labels: ['Collected Amount', 'Pending Amount'],
    datasets: [
      {
        data: [paidBill, pendingBill],
        backgroundColor: ['#4ade80', '#fb923c'], // green, orange
        hoverBackgroundColor: ['#22c55e', '#f97316'],
        borderWidth: 2,
        borderColor: '#fff',
        cutout: '70%', // donut effect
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
          font: { size: 14 },
        },
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const value = tooltipItem.raw || 0;
            const percentage = total ? ((value / total) * 100).toFixed(1) : 0;
            return `${tooltipItem.label}: ${value} (${percentage}%)`;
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
    <div className="flex flex-col items-center">
      <div style={{ width: '250px', height: '250px', position: 'relative' }}>
        <Pie data={data} options={options} />
        {/* Center Text */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '18px',
            fontWeight: '600',
            color: '#374151',
            textAlign: 'center',
          }}
        >
          {total > 0 ? `₹${total}` : 'No Data'}
        </div>
      </div>
    </div>
  );
};

export default PieChart2;
