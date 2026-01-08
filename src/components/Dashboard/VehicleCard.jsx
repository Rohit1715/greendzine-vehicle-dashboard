import React from 'react';
import './Dashboard.css';

const VehicleCard = ({ title, value, icon, color }) => {
  return (
    <div className="vehicle-card" style={{ borderLeftColor: color }}>
      <div className="card-icon" style={{ backgroundColor: `${color}20` }}>
        <span style={{ fontSize: '32px' }}>{icon}</span>
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-value">{value}</p>
      </div>
    </div>
  );
};

export default VehicleCard;
