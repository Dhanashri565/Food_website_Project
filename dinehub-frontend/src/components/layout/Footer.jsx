import {
  FaUtensils,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa';

import './Footer.css';

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">

            <a href="#home" className="footer-logo">
              <FaUtensils />
              <span>Dine<span>Hub</span></span>
            </a>

            <p>
              Discover delicious food, explore amazing restaurants,
              and enjoy your favorite meals delivered right to your doorstep.
            </p>

            <div className="footer-socials">
              <a href="https://www.facebook.com/" aria-label="Facebook">
                <FaFacebookF />
              </a>

              <a href="https://www.instagram.com/" aria-label="Instagram">
                <FaInstagram />
              </a>

              <a href="https://twitter.com/" aria-label="Twitter">
                <FaTwitter />
              </a>

              <a href="https://www.linkedin.com/" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
            </div>

          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#categories">Categories</a>
            <a href="#restaurants">Restaurants</a>
            <a href="#popular-foods">Popular Foods</a>
            <a href="#about">About Us</a>
          </div>

          {/* Customer Support */}
          <div className="footer-column">
            <h3>Customer Support</h3>

            <a href="#contact">Help Center</a>
            <a href="#contact">FAQs</a>
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms & Conditions</a>
            <a href="#contact">Contact Us</a>
          </div>

          {/* Contact */}
          <div className="footer-column footer-contact">
            <h3>Get In Touch</h3>

            <p>
              <FaMapMarkerAlt />
              <span>India</span>
            </p>

            <p>
              <FaPhoneAlt />
              <span>Contact details coming soon</span>
            </p>

            <p>
              <FaEnvelope />
              <span>support@dinehub.com</span>
            </p>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} DineHub. All rights reserved.
          </p>

          <p>
            Made with <span>♥</span> for food lovers.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;