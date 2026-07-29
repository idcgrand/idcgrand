import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AnimatedPage from '../components/AnimatedPage';
import TestimonialCarousel from '../components/TestimonialCarousel';
import OpenStatus from '../components/OpenStatus';
import StatsSection from '../components/StatsSection';
import MagneticElement from '../components/MagneticElement';
import SplitText from '../components/SplitText';
import GoldParticles from '../components/GoldParticles';
import MarqueeBanner from '../components/MarqueeBanner';
import { landingTestimonials } from '../data/testimonialsData';
import './LandingPage.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const heroSlides = [
  { src: '/images/idc-main-board/20260724_162402.jpg', label: 'IDC Grand' },
  { src: '/images/restaurant-interior/20260724_162649.jpg', label: 'Our Restaurant' },
  { src: '/images/banquet-hall/20260724_162128.jpg', label: 'Our Banquet Hall' },
  { src: '/images/idc-main-board/20260724_162411.jpg', label: 'Welcome' },
];



const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatedPage>
      <Helmet>
        <title>IDC Grand | Premium Dining & Banquets</title>
        <meta name="description" content="Experience the finest vegetarian dining and celebrate your special moments at IDC Grand, Bengaluru." />
        <meta property="og:title" content="IDC Grand | Premium Dining & Banquets" />
        <meta property="og:description" content="Experience the finest vegetarian dining and celebrate your special moments at IDC Grand, Bengaluru." />
        <meta property="og:image" content="https://idcgrand.in/images/idc-main-board/20260724_162411.jpg" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Restaurant", "EventVenue"],
          "name": "IDC Grand",
          "description": "Premium vegetarian restaurant and banquet hall in Sarjapur, Bengaluru.",
          "url": "https://idcgrand.in",
          "telephone": "+918861586335",
          "servesCuisine": ["South Indian", "North Indian", "Chinese"],
          "priceRange": "₹₹",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Ground Floor, Sub Register Office Building Gate, Sarjapur - Marathahalli Rd",
            "addressLocality": "Bengaluru",
            "addressRegion": "Karnataka",
            "postalCode": "562125",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 12.8698,
            "longitude": 77.6957
          },
          "openingHoursSpecification": [{
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
            "opens": "07:00",
            "closes": "22:30"
          }],
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.4",
            "reviewCount": "533"
          },
          "menu": "https://idcgrand.in/restaurant",
          "hasMap": "https://www.google.com/maps/search/?api=1&query=IDC+Grand+Sarjapur+Bengaluru"
        })}</script>
      </Helmet>

      {/* Hero Slideshow Section */}
      <section className="hero">
        {/* 3D Particles Background */}
        <GoldParticles />

        {/* Slides */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.src})` }}
          />
        ))}
        {/* Overlay */}
        <div className="hero-overlay" />

        <motion.div
          className="hero-content"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="hero-logo-wrapper" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
            <img src="/images/logo.png" alt="IDC Grand Logo" style={{ maxWidth: '300px', height: 'auto' }} />
          </motion.div>
          <SplitText text="Welcome to IDC Grand" elementType="h1" />
          <motion.p variants={fadeUp}>
            Experience the finest vegetarian dining and celebrate your special moments in our premium banquet hall.
          </motion.p>
          <motion.div className="hero-cta-row" variants={fadeUp}>
            <MagneticElement><Link to="/restaurant" className="btn primary-btn">Explore Restaurant</Link></MagneticElement>
            <MagneticElement><Link to="/banquet" className="btn secondary-btn">Book Banquet Hall</Link></MagneticElement>
          </motion.div>
        </motion.div>

        {/* Slide dots */}
        <div className="hero-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Infinite Scrolling Marquee */}
      <MarqueeBanner />

      {/* Explore Cards Section */}
      <section className="explore-section">
        <div className="container">
          <motion.div
            className="explore-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="explore-card" variants={fadeUp}>
              <Link to="/restaurant">
                <div className="explore-img-container">
                  <img src="/images/restaurant-interior/20260724_162649.jpg" alt="Restaurant" loading="lazy" />
                  <div className="explore-overlay">
                    <h2>Explore Restaurant</h2>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div className="explore-card" variants={fadeUp}>
              <Link to="/banquet">
                <div className="explore-img-container">
                  <img src="/images/banquet-hall/20260724_162003.jpg" alt="Banquet Hall" loading="lazy" />
                  <div className="explore-overlay">
                    <h2>Discover Banquet</h2>
                  </div>
                </div>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Counter */}
      <StatsSection />

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="container trust-container">
          <div className="trust-badge veg-badge">
            <span className="veg-dot">●</span> 100% Pure Vegetarian
          </div>
          <div className="trust-badge fssai-badge">
            🛡️ FSSAI Certified
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=IDC+Grand+Sarjapur+Bengaluru"
            target="_blank"
            rel="noreferrer"
            className="trust-badge google-badge"
          >
            ⭐ 4.4 on Google · 533 Reviews
          </a>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <SplitText text="About Us" elementType="h2" className="section-title" />
          <div className="about-grid">
            <motion.div
              className="about-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="lead-text">Located in the heart of Bengaluru, IDC Grand offers a delightful culinary experience and the perfect venue for your celebrations.</p>

              <div className="contact-details">
                <p><strong>📍 Address:</strong><br /> Ground Floor, Sub Register Office Building Gate, Sarjapur - Marathahalli Rd, Sree Narayana Nagar, Sompura, Bengaluru, Karnataka 562125</p>
                <p className="sub-text"><em>Located in: Office of the Sub-Registrar and Registrar of Marriages - Sarjapura</em></p>

                <p><strong>📞 Phone:</strong><br /> 088615 86335</p>

                <p><strong>⏰ Hours:</strong></p>
                <ul className="hours-list">
                  <li>Monday - Sunday: 7:00 AM – 10:30 PM</li>
                </ul>
                <div style={{ marginBottom: '1rem' }}>
                  <OpenStatus />
                </div>

                <p><strong>✨ Services:</strong> Dine-in · Takeaway · Delivery</p>
              </div>

              <div className="about-cta-row">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=IDC+Grand+Sarjapur+Bengaluru"
                  target="_blank"
                  rel="noreferrer"
                  className="btn primary-btn"
                  style={{ marginTop: '1.5rem', fontSize: '1rem', padding: '10px 24px' }}
                >
                  ⭐ View on Google Maps
                </a>
                <a
                  href="https://wa.me/918861586335?text=Hi!%20I'd%20like%20to%20know%20more%20about%20IDC%20Grand."
                  target="_blank"
                  rel="noreferrer"
                  className="btn secondary-btn whatsapp-about-btn"
                  style={{ marginTop: '1.5rem', fontSize: '1rem', padding: '10px 24px' }}
                >
                  💬 Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              className="about-image-container"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img src="/images/idc-side-board/20260724_162449.jpg" alt="About IDC Grand" className="vertical-image" loading="lazy" />
            </motion.div>
          </div>

          {/* Map Section */}
          <motion.div
            className="map-section"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="map-title">📍 How to Find Us</h3>
            <div className="map-wrapper">
              <iframe
                src="https://maps.google.com/maps?q=Office%20of%20the%20Sub-Registrar%20and%20Registrar%20of%20Marriages%20-%20Sarjapura&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '20px' }}
                allowFullScreen=""
                loading="lazy"
                title="IDC Grand Location"
              ></iframe>
            </div>
            <div className="map-cta">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=IDC+Grand+Sarjapur+Bengaluru"
                target="_blank"
                rel="noreferrer"
                className="btn primary-btn"
              >
                🗺️ Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section">
        <div className="container">
          <SplitText text="What Our Guests Say" elementType="h2" className="section-title" />

          <motion.div
            className="reviews-wrapper"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <TestimonialCarousel testimonials={landingTestimonials} />
          </motion.div>
        </div>
      </section>
    </AnimatedPage>
  );
};

export default LandingPage;
