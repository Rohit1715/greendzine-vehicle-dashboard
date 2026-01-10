import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getVehicles } from '../../utils/api';
import { logout, getUser } from '../../utils/auth';
import DashboardHeader from './DashboardHeader';
import ProfileCard from './ProfileCard';
import MOPTroInfoCard from './MOPTroInfoCard';
import UtilizationCard from './UtilizationCard';
import PlatformSettings from './PlatformSettings';
import ProductsCard from './ProductsCard';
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
          <div className="sidebar-divider"></div>
        </div>

        <nav className="sidebar-nav">
          <a href="#/dashboard" className="nav-item active">
            <div className="nav-icon-container">
              <div className="nav-icon-bg"></div>
              <div className="nav-icon-image">
                <img src="/assets/images/IONIcon-H-home-default.svg" alt="" />
              </div>
            </div>
            <span className="nav-text">Dashboard</span>
          </a>
          <a href="#/tables" className="nav-item">
            <div className="nav-icon-container">
              <div className="nav-icon-bg"></div>
              <div className="nav-icon-image">
                <img src="/assets/images/IONIcon-D-document-default.svg" alt="" />
              </div>
            </div>
            <span className="nav-text">Tables</span>
          </a>
        </nav>

        <div className="sidebar-section">
          <h3 className="section-title">ACCOUNT PAGES</h3>
          <a href="#/profile" className="nav-item">
            <div className="profile-icon-wrapper">
              <div className="profile-icon-bg"></div>
              <div className="profile-icon-fg">
                <img src="/assets/images/Icon-2.svg" alt="" />
              </div>
            </div>
            <span className="nav-text">Profile</span>
          </a>
          <a href="#/login" className="nav-item">
            <div className="nav-icon-container">
              <div className="nav-icon-bg"></div>
              <div className="nav-icon-image">
                <img src="/assets/images/IONIcon-D-document-default.svg" alt="" />
              </div>
            </div>
            <span className="nav-text">Sign In</span>
          </a>
          <a href="#/signup" className="nav-item">
            <div className="nav-icon-container">
              <div className="nav-icon-bg"></div>
              <div className="nav-icon-image">
                <img src="/assets/images/IONIcon-R-rocket-sharp.svg" alt="" />
              </div>
            </div>
            <span className="nav-text">Sign Up</span>
          </a>
        </div>

        <div className="sidebar-footer">
          <p>© 2025, Greendzine Technologies Pvt Ltd</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main">
        <DashboardHeader />
        
        <div className="dashboard-content">
          {/* Row 1: Profile Card - Full Width */}
          <div style={{ marginBottom: '24px' }}>
            <ProfileCard />
          </div>
          
          {/* Row 2: MOPTro Info + Utilization */}
          <div className="content-grid grid-split-50-50">
            <MOPTroInfoCard />
            <UtilizationCard />
          </div>

          {/* Row 3: Platform Settings + Products */}
          <div className="content-grid grid-split-30-70">
            <PlatformSettings />
            <ProductsCard />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
