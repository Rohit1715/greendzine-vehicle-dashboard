import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../utils/auth';

const DashboardHeader = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-header">
      <div className="header-left">
        <div className="breadcrumb">
          <span className="breadcrumb-item">Pages</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-item active">Dashboard</span>
        </div>
        <p className="header-subtitle">Profile</p>
      </div>
      
      <div className="header-actions">
        <div className="search-bar">
          <input type="text" placeholder="Type here..." />
        </div>
        <button className="btn-header btn-signin">
          <span className="icon">👤</span>
          Sign In
        </button>
        <button className="btn-header btn-icon">
          <span className="icon">⚙️</span>
        </button>
        <button className="btn-header btn-icon">
          <span className="icon">🔔</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
