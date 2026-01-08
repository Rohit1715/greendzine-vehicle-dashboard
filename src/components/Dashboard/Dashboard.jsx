import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getVehicles } from '../../utils/api';
import { logout, getUser } from '../../utils/auth';
import './Dashboard.css';

const Dashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const response = await getVehicles();
      setVehicles(response.data.vehicles);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch vehicles');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-header">
          <h1 className="sidebar-logo">MOPTro</h1>
        </div>

        <nav className="sidebar-nav">
          <a href="#/dashboard" className="nav-item active">
            <span className="nav-icon"></span>
            <span className="nav-text">Dashboard</span>
          </a>
          <a href="#/tables" className="nav-item">
            <span className="nav-icon"></span>
            <span className="nav-text">Tables</span>
          </a>
        </nav>

        <div className="sidebar-section">
          <h3 className="section-title">ACCOUNT PAGES</h3>
          <a href="#/profile" className="nav-item">
            <span className="nav-icon"></span>
            <span className="nav-text">Profile</span>
          </a>
          <a href="#/login" className="nav-item">
            <span className="nav-icon"></span>
            <span className="nav-text">Sign In</span>
          </a>
          <a href="#/signup" className="nav-item">
            <span className="nav-icon"></span>
            <span className="nav-text">Sign Up</span>
          </a>
        </div>

        <div className="sidebar-footer">
          <p> 2025, Greendzine Technologies Pvt Ltd</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <p>Dashboard content coming soon...</p>
      </main>
    </div>
  );
};

export default Dashboard;
