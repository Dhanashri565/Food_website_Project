
import { useState } from 'react';
import {
  FaSearch,
  FaArrowRight,
  FaMotorcycle,
  FaStar,
  FaClock
} from 'react-icons/fa';

import './Hero.css';

function Hero() {
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();

    const restaurantSection = document.getElementById('restaurants');

    if (restaurantSection) {
      restaurantSection.scrollIntoView({ behavior: 'smooth' });
    }

    // The search value will be connected to the backend later.
    console.log('Restaurant search:', search);
  };

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-container">
        <div className="hero-content">

          <div className="hero-tag">
            <FaStar />
            <span>FOOD MADE WITH LOVE</span>
          </div>

          <h1>
            Discover the
            <br />
            Taste of <span>Happiness.</span>
          </h1>

          <p className="hero-description">
            From delicious meals to your favorite restaurants,
            discover amazing food and get it delivered right
            to your doorstep.
          </p>

          {/* Search bar */}
          <form className="hero-search" onSubmit={handleSearch}>
            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search restaurants or cuisines..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button type="submit">
              Search
              <FaArrowRight />
            </button>
          </form>

          {/* Delivery highlights */}
          <div className="hero-highlights">

            <div className="hero-highlight">
              <span className="highlight-icon">
                <FaMotorcycle />
              </span>
              <div>
                <strong>Fast Delivery</strong>
                <small>Right to your door</small>
              </div>
            </div>

            <div className="hero-highlight">
              <span className="highlight-icon">
                <FaStar />
              </span>
              <div>
                <strong>Quality Food</strong>
                <small>Fresh and delicious</small>
              </div>
            </div>

            <div className="hero-highlight">
              <span className="highlight-icon">
                <FaClock />
              </span>
              <div>
                <strong>Easy Ordering</strong>
                <small>Simple and convenient</small>
              </div>
            </div>

          </div>
        </div>

        <div className="hero-bottom">
          <a href="#restaurants">
            Explore Restaurants <FaArrowRight />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;
