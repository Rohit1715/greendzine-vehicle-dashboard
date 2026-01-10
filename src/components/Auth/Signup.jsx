import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../../utils/api';
import { setToken, setUser } from '../../utils/auth';
import './Auth.css';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validation
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    // Validate name
    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters');
      setLoading(false);
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      setLoading(false);
      return;
    }

    // Strong password validation
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError('Password must contain at least one uppercase letter');
      setLoading(false);
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError('Password must contain at least one lowercase letter');
      setLoading(false);
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError('Password must contain at least one number');
      setLoading(false);
      return;
    }

    try {
      const response = await signup(name, email, password);
      const { token, user } = response.data;
      
      setToken(token, rememberMe);
      setUser(user, rememberMe);
      
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Floating Top Navigation */}
      <div className="top-nav">
        <a href="#/dashboard" className="nav-tab">
          <img src="/assets/images/dash.svg" alt="" className="nav-icon" />
          DASHBOARD
        </a>
        <a href="#/profile" className="nav-tab">
          <img src="/assets/images/profile.svg" alt="" className="nav-icon" />
          PROFILE
        </a>
        <a href="#/signup" className="nav-tab active">
          <img src="/assets/images/signup.svg" alt="" className="nav-icon" />
          SIGN UP
        </a>
        <a href="#/login" className="nav-tab">
          <img src="/assets/images/signin.svg" alt="" className="nav-icon" />
          SIGN IN
        </a>
      </div>

      {/* Left Side - Image */}
      <div className="login-left">
        <div className="login-image">
          <div className="login-branding">
            <p className="inspired-text">INSPIRED BY THE FUTURE</p>
            <h1 className="brand-name">MOPTro</h1>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="login-right">
        <div className="signup-wrapper">
          <h2 className="signup-title">Welcome!</h2>
          <p className="signup-subtitle">Use these awesome forms to login or create new account in your project for free.</p>

          <div className="signup-form-container">
            {/* Social Login Section */}
            <div className="social-login">
              <p className="social-login-label">Register with</p>
              <div className="social-buttons">
                <button className="social-btn" type="button">
                  <img src="/assets/images/facebook.svg" alt="Facebook" />
                </button>
                <button className="social-btn" type="button">
                  <img src="/assets/images/IONIcon-L-logo-apple.svg" alt="Apple" />
                </button>
                <button className="social-btn" type="button">
                  <img src="/assets/images/google.svg" alt="Google" />
                </button>
              </div>
            </div>

            <div className="divider">
              <span>or</span>
            </div>

            {error && <div className="error-message signup-error">{error}</div>}

            <form onSubmit={handleSubmit} className="signup-form">
              <div className="form-group signup-form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  disabled={loading}
                  className="signup-input"
                />
              </div>

              <div className="form-group signup-form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  disabled={loading}
                  className="signup-input"
                />
              </div>

              <div className="form-group signup-form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  required
                  disabled={loading}
                  className="signup-input"
                />
              </div>

              <div className="form-options signup-form-options">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                  <span className="toggle-label">Remember me</span>
                </label>
              </div>

              <button type="submit" className="btn-signin signup-btn" disabled={loading}>
                {loading ? 'SIGNING UP...' : 'SIGN UP'}
              </button>
            </form>

            <div className="signup-link">
              Already have an account? <a href="#/login">Sign in</a>
            </div>
          </div>

          {/* Footer */}
          <div className="signup-footer">
            <p>© 2025, Greendzine Technologies Pvt Ltd</p>
            <div className="footer-links">
              <a href="#">Marketplace</a>
              <a href="#">Blog</a>
              <a href="#">License</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
