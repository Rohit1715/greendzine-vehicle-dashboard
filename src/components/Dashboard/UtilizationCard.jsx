import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement);

const UtilizationCard = () => {
  const chartData = {
    labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{
      data: [60, 40, 30, 50, 80, 70, 90, 60, 40],
      backgroundColor: '#FFFFFF',
      borderRadius: 20,
      barThickness: 6,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    },
    scales: {
      x: { 
        display: false,
        grid: { display: false }
      },
      y: { 
        display: true,
        grid: { display: false },
        ticks: {
          color: '#FFFFFF',
          font: { size: 10 },
          stepSize: 20,
          callback: (value) => value + '%'
        },
        border: { display: false },
      }
    },
    layout: {
      padding: 0
    }
  };

  return (
    <div className="utilization-card">
      <div className="utilization-chart-container" style={{height: '200px', marginBottom: '12px'}}>
        <Bar data={chartData} options={chartOptions} />
      </div>

      <div className="utilization-info" style={{marginBottom: '16px'}}>
        <h3 className="utilization-title">Utilization</h3>
        <p className="utilization-trend"><span>(+23%)</span> than last week</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-item">
          <div className="metric-icon wallet">
            <img src="/assets/images/IONIcon-W-wallet-default.svg" alt="" style={{width: '20px', height: '20px', filter: 'brightness(0) invert(1)'}} />
          </div>
          <div className="metric-info">
            <div className="metric-label">Wallet</div>
            <div className="metric-value">$ 32,984</div>
            <div className="metric-bar" style={{width: '100%', height: '2px', background: '#2D3748', marginTop: '4px', position: 'relative'}}>
                 <div style={{width: '60%', height: '100%', background: '#0075FF', position: 'absolute', top: 0, left: 0}}></div>
            </div>
          </div>
        </div>

        <div className="metric-item">
          <div className="metric-icon range">
            <img src="/assets/images/IONIcon-R-rocket-sharp.svg" alt="" style={{width: '20px', height: '20px', filter: 'brightness(0) invert(1)'}} />
          </div>
          <div className="metric-info">
            <div className="metric-label">Average Range</div>
            <div className="metric-value">35 Km</div>
             <div className="metric-bar" style={{width: '100%', height: '2px', background: '#2D3748', marginTop: '4px', position: 'relative'}}>
                 <div style={{width: '40%', height: '100%', background: '#0075FF', position: 'absolute', top: 0, left: 0}}></div>
            </div>
          </div>
        </div>

        <div className="metric-item">
          <div className="metric-icon cost">
            <img src="/assets/images/IONIcon-C-cart-default.svg" alt="" style={{width: '20px', height: '20px', filter: 'brightness(0) invert(1)'}} />
          </div>
          <div className="metric-info">
            <div className="metric-label">Consumables Cost</div>
            <div className="metric-value">$ 2,400</div>
             <div className="metric-bar" style={{width: '100%', height: '2px', background: '#2D3748', marginTop: '4px', position: 'relative'}}>
                 <div style={{width: '20%', height: '100%', background: '#0075FF', position: 'absolute', top: 0, left: 0}}></div>
            </div>
          </div>
        </div>

        <div className="metric-item">
          <div className="metric-icon maintenance">
            <span style={{color: '#fff', fontSize: '16px'}}>🔧</span>
          </div>
          <div className="metric-info">
            <div className="metric-label">Maintenance cost</div>
            <div className="metric-value">$ 5000</div>
             <div className="metric-bar" style={{width: '100%', height: '2px', background: '#2D3748', marginTop: '4px', position: 'relative'}}>
                 <div style={{width: '10%', height: '100%', background: '#FD3C97', position: 'absolute', top: 0, left: 0}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UtilizationCard;
