import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import './Dashboard.css';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const VehicleChart = ({ vehicle }) => {
  // Speed Chart Data
  const speedChartData = {
    labels: vehicle.performanceData.labels,
    datasets: [
      {
        label: 'Speed (km/h)',
        data: vehicle.performanceData.speed,
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // Fuel Chart Data
  const fuelChartData = {
    labels: vehicle.performanceData.labels,
    datasets: [
      {
        label: 'Fuel Level (%)',
        data: vehicle.performanceData.fuel,
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)',
          'rgba(118, 75, 162, 0.8)',
          'rgba(72, 187, 120, 0.8)',
          'rgba(237, 137, 54, 0.8)',
          'rgba(159, 122, 234, 0.8)',
          'rgba(245, 101, 101, 0.8)',
        ],
        borderColor: [
          'rgba(102, 126, 234, 1)',
          'rgba(118, 75, 162, 1)',
          'rgba(72, 187, 120, 1)',
          'rgba(237, 137, 54, 1)',
          'rgba(159, 122, 234, 1)',
          'rgba(245, 101, 101, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Status Distribution (Doughnut)
  const statusData = {
    labels: ['Active', 'Fuel Consumed', 'Remaining'],
    datasets: [
      {
        label: 'Vehicle Status',
        data: [vehicle.fuelLevel, 100 - vehicle.fuelLevel, vehicle.speed],
        backgroundColor: [
          'rgba(72, 187, 120, 0.8)',
          'rgba(245, 101, 101, 0.8)',
          'rgba(102, 126, 234, 0.8)',
        ],
        borderColor: [
          'rgba(72, 187, 120, 1)',
          'rgba(245, 101, 101, 1)',
          'rgba(102, 126, 234, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  };

  return (
    <div className="charts-grid">
      <div className="chart-card">
        <h3>Speed Performance</h3>
        <div className="chart-wrapper">
          <Line data={speedChartData} options={chartOptions} />
        </div>
      </div>

      <div className="chart-card">
        <h3>Fuel Consumption</h3>
        <div className="chart-wrapper">
          <Bar data={fuelChartData} options={chartOptions} />
        </div>
      </div>

      <div className="chart-card">
        <h3>Status Overview</h3>
        <div className="chart-wrapper">
          <Doughnut data={statusData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
};

export default VehicleChart;
