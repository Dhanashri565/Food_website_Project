import { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  FaUtensils,
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight
} from 'react-icons/fa';

import './Signup.css';

function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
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

    if (formData.password.length < 6) {
      alert('Password must contain at least 6 characters.');
      return;
    }

    console.log('Signup form:', formData);

    alert('Signup form submitted! Backend connection is coming next.');
  };

  return (
    <div className="auth-page">

      {/* Left Image Panel */}
      <div className="auth-image-panel">
        <div className="auth-image-overlay"></div>

        <Link to="/" className="auth-brand">
          <FaUtensils />
          Dine<span>Hub</span>
        </Link>

        <div className="auth-image-content">
          <h1>Discover food.<br />Create memories.</h1>

          <p>
            Join DineHub and explore delicious food,
            amazing restaurants, and a better food ordering experience.
          </p>
        </div>
      </div>

      {/* Signup Form */}
      <div className="auth-form-panel">

        <div className="auth-form-container">

          <Link to="/" className="auth-mobile-brand">
            <FaUtensils /> Dine<span>Hub</span>
          </Link>

          <span className="auth-tag">JOIN DINEHUB</span>

          <h2>Create an account</h2>

          <p className="auth-subtitle">
            Create your account and start exploring delicious food.
          </p>

          <form onSubmit={handleSubmit}>

            {/* Full Name */}
            <div className="auth-input-group">
              <label>Full Name</label>

              <div className="auth-input-wrapper">
                <FaUser />

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email */}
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

            {/* Password */}
            <div className="auth-input-group">
              <label>Password</label>

              <div className="auth-input-wrapper">
                <FaLock />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  minLength={6}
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

            {/* Terms */}
            <label className="signup-terms">
              <input type="checkbox" required />
              <span>
                I agree to the Terms & Conditions and Privacy Policy.
              </span>
            </label>

            {/* Submit */}
            <button type="submit" className="auth-submit-button">
              Create Account <FaArrowRight />
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>
      </div>

    </div>
  );
}

export default Signup;