import React, { useState } from 'react';

const PlatformSettings = () => {
  const [settings, setSettings] = useState({
    emailFollows: true,
    emailDisplays: true,
    emailMessages: false,
    newLaunches: false,
    monthlyUpdates: false,
    newsletter: true,
    weeklyNotify: true,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="platform-settings-card">
      <h3 className="card-title">Platform Settings</h3>
      
      <div className="settings-section">
        <h4 className="section-title">ACCOUNT</h4>
        <div className="setting-item">
          <label className="setting-label">Email me when someone follows me</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.emailFollows}
              onChange={() => toggleSetting('emailFollows')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <label className="setting-label">Email me when someone answers to...</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.emailDisplays}
              onChange={() => toggleSetting('emailDisplays')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <label className="setting-label">Email me when someone mentions me</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.emailMessages}
              onChange={() => toggleSetting('emailMessages')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h4 className="section-title">APPLICATION</h4>
        <div className="setting-item">
          <label className="setting-label">New launches</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.newLaunches}
              onChange={() => toggleSetting('newLaunches')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <label className="setting-label">Monthly product updates</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.monthlyUpdates}
              onChange={() => toggleSetting('monthlyUpdates')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <label className="setting-label">Subscribe to newsletter</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.newsletter}
              onChange={() => toggleSetting('newsletter')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
        <div className="setting-item">
          <label className="setting-label">Receive mails weekly</label>
          <label className="toggle-switch">
            <input 
              type="checkbox" 
              checked={settings.weeklyNotify}
              onChange={() => toggleSetting('weeklyNotify')}
            />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default PlatformSettings;
