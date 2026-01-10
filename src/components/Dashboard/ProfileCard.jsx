import React from 'react';
import { getUser } from '../../utils/auth';

const ProfileCard = () => {
  const user = getUser();
  
  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="profile-avatar-wrapper">
          <img src="/assets/images/Image.png" alt="Profile" className="profile-avatar-image" />
          <span className="profile-edit-icon">✏️</span>
        </div>
        <div className="profile-info">
          <h3 className="profile-name">Mark Johnson</h3>
          <p className="profile-email">{user?.email || 'mark@gatinnovate.com'}</p>
        </div>
      </div>
      <div className="profile-actions">
        <button className="btn-profile-action primary">
          <img src="/assets/images/Icon-5.svg" alt="" className="action-icon" />
          OVERVIEW
        </button>
        <button className="btn-profile-action">
          <img src="/assets/images/Icon-4.svg" alt="" className="action-icon" />
          TEAMS
        </button>
        <button className="btn-profile-action">
          <img src="/assets/images/Icon-3.svg" alt="" className="action-icon" />
          PROJECTS
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
