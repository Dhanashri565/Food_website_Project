import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUtensils,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight
} from 'react-icons/fa';

import './Login.css';

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Login form:', formData);

    alert('Login form submitted! Backend connection is coming next.');
  };

  return (
    <div className="auth-page">

      <div className="auth-image-panel">
        <div className="auth-image-overlay"></div>

        <Link to="/" className="auth-brand">
          <FaUtensils />
          Dine<span>Hub</span>
        </Link>

        <div className="auth-image-content">
          <h1>Good food.<br />Good mood.</h1>
          <p>
            Your favorite meals are just a few clicks away.
            Discover delicious food with DineHub.
          </p>
        </div>
      </div>

      <div className="auth-form-panel">

        <div className="auth-form-container">

          <Link to="/" className="auth-mobile-brand">
            <FaUtensils /> Dine<span>Hub</span>
          </Link>

          <span className="auth-tag">WELCOME BACK</span>

          <h2>Login to your account</h2>

          <p className="auth-subtitle">
            Welcome back! Please enter your details.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="auth-input-group">
              <label>Email Address</label>

              <div className="auth-input-wrapper">
                <FaEnvelope />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="auth-input-group">
              <label>Password</label>

              <div className="auth-input-wrapper">
                <FaLock />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div className="auth-options">
              <label className="remember-option">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#forgot-password">Forgot password?</a>
            </div>

            <button type="submit" className="auth-submit-button">
              Login <FaArrowRight />
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/signup"> Sign up</Link>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;