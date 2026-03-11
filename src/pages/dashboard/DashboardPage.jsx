import React, { useEffect, useState } from 'react';
import DetailsCard from './components/DetailsCard';
import toast from 'react-hot-toast';
import { fetchDashboard } from '../../redux/apis/dashboard';
import { useDispatch } from 'react-redux';
import PieChart from './components/PieChart1';
import PieChart2 from './components/PieChart2';
import PieChart3 from './components/PieChart3';

const Dashboard = () => {
  const [unitDetails, setUnitDetails] = useState([]);
  const [rentDetails, setRentDetails] = useState([]);
  const [unitStatusSummary, setUnitStatusSummary] = useState({});

  const [rentedUnits, setRentedUnits] = useState(0);
  const [vacantUnits, setVacantUnits] = useState(0);
  const [paidBill, setPaidBill] = useState(0);
  const [pendingBill, setPendingBill] = useState(0);

  const dispatch = useDispatch();

  useEffect(() => {
    const payload = {};
    dispatch(fetchDashboard(payload)).then((res) => {
      if (res.success) {
        setUnitDetails(
          res.data.unitSummary || [
            {
              type: 'Total Units',
              count: 7,
              color: 'amber',
              icon: 'fa-solid fa-building',
              breakdown: [
                {
                  propertyType: 'Hotel',
                  count: 4,
                },
                {
                  propertyType: 'Plots',
                  count: 3,
                },
              ],
            },
            {
              type: 'Assigned Units',
              count: 3,
              color: 'blue',
              icon: 'fa-solid fa-building-circle-check',
              breakdown: [
                {
                  propertyType: 'Hotel',
                  count: 2,
                },
                {
                  propertyType: 'Plots',
                  count: 1,
                },
              ],
            },
            {
              type: 'Vacant Units',
              count: 4,
              color: 'red',
              icon: 'fa-solid fa-building-circle-xmark',
              breakdown: [
                {
                  propertyType: 'Hotel',
                  count: 2,
                },
                {
                  propertyType: 'Plots',
                  count: 2,
                },
              ],
            },
          ]
        );
        setRentDetails(
          res.data.billingSummary || [
            {
              type: 'Total Billed Amount',
              totalAmount: 75000,
              icon: 'fa-solid fa-money-bills',
              color: 'violet',
              breakdown: [
                {
                  propertyType: 'Hotel',
                  amount: 50000,
                },
                {
                  propertyType: 'Plots',
                  amount: 25000,
                },
              ],
            },
            {
              type: 'Total Collected Amount',
              totalAmount: 45000,
              icon: 'fa-solid fa-money-check-dollar',
              color: 'green',
              breakdown: [
                {
                  propertyType: 'Hotel',
                  amount: 35000,
                },
                {
                  propertyType: 'Plots',
                  amount: 10000,
                },
              ],
            },
            {
              type: 'Total Pending Amount',
              totalAmount: 30000,
              icon: 'fa-solid fa-road-circle-exclamation',
              color: 'orange',
              breakdown: [
                {
                  propertyType: 'Hotel',
                  amount: 15000,
                },
                {
                  propertyType: 'Plots',
                  amount: 15000,
                },
              ],
            },
          ]
        );
        setUnitStatusSummary(
          res.data.unitStatusSummary || {
            total: 0,
            courtCase: 0,
            defaulter: 0,
            clean: 0,
          }
        );
        setRentedUnits(
          unitDetails.find((unit) => unit.type === 'Assigned Units')?.count || 3
        );
        setVacantUnits(
          unitDetails.find((unit) => unit.type === 'Vacant Units')?.count || 4
        );
        setPaidBill(
          rentDetails.find((rent) => rent.type === 'Total Collected Amount')
            ?.totalAmount || 45000
        );
        setPendingBill(
          rentDetails.find((rent) => rent.type === 'Total Pending Amount')
            ?.totalAmount || 30000
        );
      } else {
        toast.error(res.message);
      }
    });
  }, []);

  return (
    <div className="p-3">
      <div className="flex items-center justify-start gap-3">
        <h1 className="text-2xl font-bold text-gray-800">
          <span className="text-primary">Dash</span>Board
        </h1>
      </div>

      <h2 className="text-md font-semibold text-pink-600 uppercase pt-8 pb-1">
        Property Units - Overview
      </h2>
      <div className="flex flex-wrap gap-6">
        {unitDetails?.map((unit, index) => (
          <div key={index} className="flex-1 min-w-[calc(50%-0.75rem)]">
            <DetailsCard
              icon={unit.icon}
              heading={unit.type}
              total={unit.count}
              array={unit.breakdown.map((item) => ({
                key: item.propertyType,
                value: item.count,
              }))}
              color={unit.color || 'gray'}
              type="value"
            />
          </div>
        ))}
        <div className="flex-1 min-w-[calc(50%-0.75rem)] flex items-center justify-center">
          <PieChart rentedUnits={rentedUnits} vacantUnits={vacantUnits} />
        </div>
      </div>

      <h2 className="text-md font-semibold text-pink-600 uppercase pt-8 pb-1">
        Property Rent - Overview
      </h2>
      <div className="flex flex-wrap gap-6">
        {rentDetails?.map((rent, index) => (
          <div key={index} className="flex-1 min-w-[calc(50%-0.75rem)]">
            <DetailsCard
              type="rupee"
              icon={rent.icon}
              heading={rent.type}
              total={`₹ ${rent.totalAmount}`}
              array={rent.breakdown.map((item) => ({
                key: item.propertyType,
                value: item.amount,
              }))}
              color={rent.color || 'gray'}
            />
          </div>
        ))}
        <div className="flex-1 min-w-[calc(50%-0.75rem)] flex items-center justify-center">
          <PieChart2 paidBill={paidBill} pendingBill={pendingBill} />
        </div>
      </div>

      <h2 className="text-md font-semibold text-pink-600 uppercase pt-8 pb-1">
        Property Unit Status - Overview
      </h2>
      <div className="flex flex-wrap gap-6">
        <div className="flex-1 min-w-[calc(50%-0.75rem)]">
          <DetailsCard
            icon="fa-solid fa-file"
            heading="Total Units"
            total={unitStatusSummary.total}
            array={[
              { key: 'Court Case', value: unitStatusSummary.courtCase },
              { key: 'Defaulter', value: unitStatusSummary.defaulter },
              { key: 'Clean', value: unitStatusSummary.clean },
            ]}
            color="gray"
          />
        </div>
        <div className="flex-1 min-w-[calc(50%-0.75rem)] flex items-center justify-center">
          <PieChart3 data={unitStatusSummary} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
