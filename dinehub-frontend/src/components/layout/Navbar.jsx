import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useState } from 'react';

import {
  FaUtensils,
  FaSearch,
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaUser
} from 'react-icons/fa';

import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const cartItems = useSelector((state) => state.cart.items);

const cartCount = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);

  const navLinks = [
    { name: 'Home', link: '/' },
    { name: 'Restaurants', link: '/restaurants' },
    { name: 'About', link: '/about' },
    { name: 'Contact', link: '/contact' }
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={() => setMenuOpen(false)}
        >
          <span className="logo-icon">
            <FaUtensils />
          </span>

          <span>
            Dine<span className="logo-highlight">Hub</span>
          </span>
        </Link>

        {/* Desktop and Mobile Navigation */}
        <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Navbar Actions */}
        <div className="navbar-actions">

          {/* Search */}
          <button
            className="navbar-icon"
            aria-label="Search"
            onClick={() => window.location.href = '/restaurants'}
          >
            <FaSearch />
          </button>

          {/* Login */}
          <Link
            to="/login"
            className="login-button"
            onClick={() => setMenuOpen(false)}
          >
            <FaUser />
            <span>Login</span>
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="cart-button"
            onClick={() => setMenuOpen(false)}
          >
            <FaShoppingBag />
            <span>Cart</span>
            <span className="cart-count">{cartCount}</span>
          </Link>

          {/* Mobile Menu */}
          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
