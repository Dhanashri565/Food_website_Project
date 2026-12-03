
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import {
  FaUtensils,
  FaShippingFast,
  FaHeart,
  FaStar
} from 'react-icons/fa';

import './About.css';

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">

        {/* Hero */}
        <section className="about-hero">
          <div className="container">
            <span className="about-tag">ABOUT DINEHUB</span>

            <h1>
              Bringing Good Food<br />
              <span>Closer to You.</span>
            </h1>

            <p>
              We connect food lovers with amazing restaurants.
              Discover delicious meals and enjoy every bite with DineHub.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="about-story container">
          <div className="about-story-image">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85"
              alt="Restaurant dining experience"
            />
          </div>

          <div className="about-story-content">
            <span className="about-tag">OUR STORY</span>

            <h2>Food brings people together.</h2>

            <p>
              DineHub is a food ordering platform designed to make
              discovering and ordering delicious food simple and enjoyable.
            </p>

            <p>
              From your favourite local restaurants to exciting new cuisines,
              we help you explore more food options in one place.
            </p>

            <Link to="/restaurants" className="about-button">
              Explore Restaurants
            </Link>
          </div>
        </section>

        {/* Our Values */}
        <section className="about-values">
          <div className="container">
            <div className="about-section-heading">
              <span className="about-tag">WHY DINEHUB</span>
              <h2>What Makes Us Special?</h2>
            </div>

            <div className="about-values-grid">

              <div className="about-value-card">
                <FaUtensils />
                <h3>Quality Food</h3>
                <p>Discover delicious meals from different restaurants.</p>
              </div>

              <div className="about-value-card">
                <FaShippingFast />
                <h3>Fast Delivery</h3>
                <p>Enjoy a convenient food ordering experience.</p>
              </div>

              <div className="about-value-card">
                <FaHeart />
                <h3>Customer First</h3>
                <p>Your satisfaction is at the heart of our platform.</p>
              </div>

              <div className="about-value-card">
                <FaStar />
                <h3>Great Experience</h3>
                <p>Explore new flavours and discover favourite dishes.</p>
              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default About;
