
import { useState } from 'react';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane
} from 'react-icons/fa';

import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Contact form:', formData);

    alert('Thank you for contacting DineHub!');

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">

        {/* Contact Hero */}
        <section className="contact-hero">
          <div className="container">
            <span className="contact-tag">GET IN TOUCH</span>

            <h1>
              We'd Love to <span>Hear From You.</span>
            </h1>

            <p>
              Have a question, suggestion, or need help?
              Our team would love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Content */}
        <section className="contact-section container">

          {/* Contact Information */}
          <div className="contact-info">

            <span className="contact-tag">CONTACT INFORMATION</span>

            <h2>Let's start a conversation.</h2>

            <p className="contact-info-description">
              Get in touch with us for any questions or feedback
              about your DineHub experience.
            </p>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FaEnvelope />
              </div>

              <div>
                <h3>Email Us</h3>
                <p>support@dinehub.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FaPhoneAlt />
              </div>

              <div>
                <h3>Call Us</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h3>Our Location</h3>
                <p>Nagpur, Maharashtra, India</p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="contact-form-container">

            <h2>Send us a message</h2>

            <p>Fill out the form below and we'll get back to you.</p>

            <form onSubmit={handleSubmit}>

              <div className="contact-form-row">

                <div className="contact-field">
                  <label>Your Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label>Email Address</label>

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

              <div className="contact-field">
                <label>Subject</label>

                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label>Your Message</label>

                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message <FaPaperPlane />
              </button>

            </form>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Contact;
