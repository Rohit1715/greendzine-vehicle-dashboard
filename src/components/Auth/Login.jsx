import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../utils/api';
import { setToken, setUser } from '../../utils/auth';
import './Auth.css';

const Login = () => {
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
    if (!email || !password) {
      setError('Please fill in all fields');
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

    try {
      const response = await login(email, password);
      const { token, user } = response.data;
      
      setToken(token, rememberMe);
      setUser(user, rememberMe);
      
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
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
        <a href="#/signup" className="nav-tab">
          <img src="/assets/images/signup.svg" alt="" className="nav-icon" />
          SIGN UP
        </a>
        <a href="#/login" className="nav-tab active">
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
        <div className="login-form-wrapper">
          <h2 className="login-title">Nice to see you!</h2>
          <p className="login-subtitle">Enter your email and password to sign in</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                required
                disabled={loading}
              />
            </div>

            <div className="form-options">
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

            <button type="submit" className="btn-signin" disabled={loading}>
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </button>
          </form>

          <div className="signup-link">
            Don't have an account? <a href="#/signup">Sign up</a>
          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <p>© 2025, Greendzine Technologies Pvt Ltd</p>
          <div className="footer-links">
            <a href="#">Marketplace</a>
            <a href="#">Blog</a>
            <a href="#">License</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
