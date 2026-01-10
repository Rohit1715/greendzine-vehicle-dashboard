import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement);

const MOPTroInfoCard = () => {
  // Mini chart data for Battery Health
  const batteryChartData = {
    labels: ['', '', '', '', '', ''],
    datasets: [{
      data: [10, 15, 12, 18, 14, 20],
      borderColor: '#00FF88',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
    }]
  };

  // Mini chart data for The Week
  const weekChartData = {
    labels: ['', '', '', '', '', ''],
    datasets: [{
      data: [8, 12, 10, 15, 11, 14],
      borderColor: '#0075FF',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
    }]
  };

  const miniChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  };

  return (
    <div className="moptro-info-card">
      <h3 className="card-title">MOPTro Informations</h3>
      <p className="card-subtitle">Hello, Mark Johnson! Your MOPTro is ready.</p>
      
      <div className="moptro-content">
        {/* Left Section - Circular Progress */}
        <div className="charging-section">
          <div className="circular-progress">
            <svg viewBox="0 0 171 171">
              <circle 
                cx="85.5" 
                cy="85.5" 
                r="79.5" 
                className="progress-circle-bg"
              />
              <circle 
                cx="85.5" 
                cy="85.5" 
                r="79.5" 
                className="progress-circle-fill"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00FF88" />
                  <stop offset="100%" stopColor="#00CC6A" />
                </linearGradient>
              </defs>
            </svg>
            <div className="progress-text">
              <span className="progress-value">68%</span>
              <span className="progress-label">Charging</span>
            </div>
          </div>
          <div className="charging-time">
            <div className="time-value">0h 58 min</div>
            <div className="time-label">Time to full charge</div>
          </div>
        </div>

        {/* Right Section - Stats */}
        <div className="stats-section">
          <div className="stat-row">
            {/* Battery Health Card */}
            <div className="stat-card battery-health">
              <div className="stat-card-header" style={{height: '100%', alignItems: 'center', justifyContent: 'space-between'}}>
                <div className="stat-top-info">
                  <div className="stat-label">Battery Health</div>
                  <div className="stat-main-value">76%</div>
                </div>
                <div className="stat-icon-wrapper blue-bg">
                   <img src="/assets/images/Group.svg" alt="" className="stat-icon-white" /> 
                </div>
              </div>
            </div>

            {/* Efficiency Card */}
            <div className="stat-card efficiency">
              <div className="stat-card-header" style={{marginBottom: '4px', height: 'auto'}}>
                <div className="stat-top-info" style={{gap: '2px'}}>
                  <div className="stat-label">Efficiency</div>
                  <div className="stat-main-value">+20%</div>
                </div>
              </div>
              <div className="mini-chart" style={{height: '34px', width: '100%', marginTop: 'auto'}}>
                  <Line data={batteryChartData} options={miniChartOptions} />
              </div>
            </div>
          </div>

          <div className="stat-row">
            {/* Consumption Card */}
            <div className="stat-card consumption">
              <div className="stat-card-header" style={{width: '100%', height: '100%', alignItems: 'center', justifyContent: 'space-between', display: 'flex'}}>
                <div className="stat-top-info">
                  <div className="stat-label">Consumption</div>
                  <div className="stat-main-value">163W/km</div>
                </div>
                <div className="stat-icon-wrapper blue-bg">
                    <span style={{fontSize: '24px', color: 'white'}}>⚡</span>
                </div>
              </div>
            </div>

            {/* This Week Card */}
            <div className="stat-card week" style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'space-between'}}>
               <div className="stat-card-header" style={{marginBottom: '4px', height: 'auto'}}>
                <div className="stat-top-info" style={{gap: '2px'}}>
                  <div className="stat-label">This Week</div>
                  <div className="stat-main-value">1.342km</div>
                </div>
              </div>
               <div className="mini-chart" style={{height: '34px', width: '100%', marginTop: 'auto'}}>
                  <Line data={weekChartData} options={miniChartOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MOPTroInfoCard;
