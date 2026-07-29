import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import AnimatedPage from '../components/AnimatedPage';
import TestimonialCarousel from '../components/TestimonialCarousel';
import EventTypes from '../components/EventTypes';
import './BanquetPage.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const banquetTestimonials = [
  { text: "I recently celebrated My Daughter's 1st birthday function at IDC Party Hall, and it was an excellent experience. The hall was spacious, clean, and well-maintained...", author: "Raja Sekar" },
  { text: "We recently celebrated my daughter's birthday at IDC Grand Restaurant & Party Hall, and it was truly a wonderful experience from start to finish.", author: "Dinesh Kumar" },
  { text: "The arrangements were flawless and the staff was extremely helpful. The AC hall is a big plus in this weather.", author: "Sunitha Rao" }
];

// Menu images are used instead of text arrays

const BanquetPage = () => {
  const [activePackage, setActivePackage] = useState('silver');

  return (
    <AnimatedPage>
      <Helmet>
        <title>Banquet Hall | IDC Grand</title>
        <meta name="description" content="Celebrate your special moments in our premium, fully air-conditioned banquet hall in Sarjapur, Bengaluru." />
        <meta property="og:title" content="Banquet Hall | IDC Grand" />
        <meta property="og:description" content="Celebrate your special moments in our premium, fully air-conditioned banquet hall in Sarjapur, Bengaluru." />
        <meta property="og:image" content="https://idcgrand.in/images/banquet-hall/20260724_162003.jpg" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EventVenue",
          "name": "IDC Grand Banquet Hall",
          "description": "Premium, fully air-conditioned banquet hall in Sarjapur, Bengaluru.",
          "url": "https://idcgrand.in/banquet",
          "telephone": "+918861586335",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Ground Floor, Sub Register Office Building Gate, Sarjapur - Marathahalli Rd",
            "addressLocality": "Bengaluru",
            "addressRegion": "Karnataka",
            "postalCode": "562125",
            "addressCountry": "IN"
          }
        })}</script>
      </Helmet>

      <header className="page-header banquet-bg">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Banquet Hall</h1>
          <p>The perfect venue for your grand celebrations.</p>
        </motion.div>
      </header>

      <section className="content-section">
        <div className="container">

          {/* Top info grid */}
          <div className="details-grid">
            <motion.div
              className="text-block"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>Host Your Events With Us</h2>
              <p className="lead-text">Our spacious, clean, and well-maintained party hall is ideal for hosting birthdays, family gatherings, and corporate events. We provide excellent dining and buffet services tailored to your needs.</p>

              <div className="amenities">
                <h3>Highlights:</h3>
                <ul>
                  <li>Perfect for Every Celebration</li>
                  <li>Wide Range of Delicacies</li>
                  <li>Spacious & Elegant Banquet Hall</li>
                  <li>Unforgettable Experience</li>
                  <li>Air Conditioned Environment</li>
                </ul>
              </div>

              <div className="booking-info" style={{ marginTop: '1.5rem' }}>
                <p><strong>For Bookings:</strong> 8861586335</p>
                <p><strong>Location:</strong> Sompura Gate, Below Sub-Registrar Office, Sarjapura Road, Bengaluru - 562125</p>
              </div>

              <motion.a
                href="https://wa.me/918861586335?text=Hello%20IDC%20Grand,%20I%20would%20like%20to%20book%20the%20Banquet%20Hall."
                target="_blank"
                rel="noreferrer"
                className="btn primary-btn"
                style={{ marginTop: '1.5rem', display: 'inline-flex' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Connect on WhatsApp
              </motion.a>
              
              <motion.a
                href="https://instagram.com/IDC_GRAND_RESTAURANT_PARTYHALL"
                target="_blank"
                rel="noreferrer"
                className="btn outline-btn"
                style={{ marginTop: '1.5rem', marginLeft: '1rem', display: 'inline-flex' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Reference Videos
              </motion.a>
            </motion.div>

            <motion.div
              className="image-placeholder banquet-image"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img src="/images/banquet-hall/20260724_162128.jpg" alt="Banquet Hall Interior" className="content-image" style={{ width: '100%', borderRadius: '15px' }} loading="lazy" />
            </motion.div>
          </div>

          {/* ---- Session Timings ---- */}
          <motion.div
            className="session-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Hall Sessions</h2>
            <div className="session-grid">
              <div className="session-card morning-card">
                <div className="session-icon">🌅</div>
                <h3>Morning Session</h3>
                <p className="session-time">9:00 AM – 3:30 PM</p>
                <p className="session-desc">Ideal for baby showers, engagement ceremonies, and daytime celebrations.</p>
              </div>
              <div className="session-divider">OR</div>
              <div className="session-card evening-card">
                <div className="session-icon">🌆</div>
                <h3>Evening Session</h3>
                <p className="session-time">4:00 PM – 10:30 PM</p>
                <p className="session-desc">Perfect for birthday dinners, wedding receptions, and festive events.</p>
              </div>
            </div>
            <p className="session-note" style={{ fontSize: '1.2rem', textTransform: 'uppercase', marginTop: '2rem', padding: '1rem', border: '2px dashed var(--primary)', borderRadius: '10px' }}>⭐ <strong>IF THE NUMBER OF PAX IS MORE THAN HUNDRED, HALL WILL BE FREE.</strong></p>
          </motion.div>

          {/* ---- Catering Packages ---- */}
          <motion.div
            className="packages-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="section-title">Catering Packages</h2>
            <p className="packages-subtitle">Freshly Prepared · Hygienically Served · Perfect for Every Celebration</p>

            {/* Package Toggle */}
            <div className="package-toggle">
              <button
                className={`pkg-btn silver-btn ${activePackage === 'silver' ? 'active' : ''}`}
                onClick={() => setActivePackage('silver')}
              >
                🥈 Silver Package
              </button>
              <button
                className={`pkg-btn gold-btn ${activePackage === 'gold' ? 'active' : ''}`}
                onClick={() => setActivePackage('gold')}
              >
                🥇 Gold Package
              </button>
              <button
                className={`pkg-btn platinum-btn ${activePackage === 'platinum' ? 'active' : ''}`}
                onClick={() => setActivePackage('platinum')}
              >
                💎 Platinum Package
              </button>
            </div>

            {/* Package Image */}
            <motion.div
              key={activePackage}
              className={`package-image-container`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              style={{ marginTop: '2rem', textAlign: 'center' }}
            >
              {activePackage === 'silver' && (
                <img src="/images/sliver.jpeg" alt="Silver Package Menu" style={{ maxWidth: '100%', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
              )}
              {activePackage === 'gold' && (
                <img src="/images/gold.jpeg" alt="Gold Package Menu" style={{ maxWidth: '100%', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
              )}
              {activePackage === 'platinum' && (
                <img src="/images/platnium.jpeg" alt="Platinum Package Menu" style={{ maxWidth: '100%', borderRadius: '10px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
              )}
            </motion.div>

            <div className="package-cta" style={{ marginTop: '2rem' }}>
              <a
                href="https://wa.me/918861586335?text=Hello%20IDC%20Grand,%20I%20would%20like%20to%20enquire%20about%20the%20Banquet%20catering%20packages."
                target="_blank"
                rel="noreferrer"
                className="btn primary-btn"
              >
                💬 Enquire About Packages
              </a>
              <button
                className="btn print-menu-btn"
                onClick={() => window.print()}
              >
                🖨️ Print Menu
              </button>
            </div>
          </motion.div>

          {/* Event Types */}
          <EventTypes />

          {/* Testimonials */}
          <motion.div
            className="reviews-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">Memorable Events</h2>
            <TestimonialCarousel testimonials={banquetTestimonials} />
          </motion.div>

        </div>
      </section>
    </AnimatedPage>
  );
};

export default BanquetPage;
