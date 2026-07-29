import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import AnimatedPage from '../components/AnimatedPage';
import TestimonialCarousel from '../components/TestimonialCarousel';
import OpenStatus from '../components/OpenStatus';
import { menuData } from '../data/menuData';
import { restaurantTestimonials } from '../data/testimonialsData';
import './RestaurantPage.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};



const RestaurantPage = () => {
  const [activeTab, setActiveTab] = useState('South Indian');

  return (
    <AnimatedPage>
      <Helmet>
        <title>Restaurant | IDC Grand</title>
        <meta name="description" content="A culinary journey of exquisite vegetarian flavors. Experience authentic Multi-Cuisine offerings at IDC Grand Restaurant." />
        <meta property="og:title" content="Restaurant | IDC Grand" />
        <meta property="og:description" content="A culinary journey of exquisite vegetarian flavors. Experience authentic Multi-Cuisine offerings at IDC Grand Restaurant." />
        <meta property="og:image" content="https://idcgrand.in/images/restaurant-interior/20260724_162649.jpg" />
        <meta property="og:type" content="restaurant" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": "IDC Grand Restaurant",
          "description": "A culinary journey of exquisite vegetarian flavors. Experience authentic Multi-Cuisine offerings.",
          "url": "https://idcgrand.in/restaurant",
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
          }
        })}</script>
      </Helmet>

      <header className="page-header restaurant-bg">
        <motion.div 
          className="header-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Our Restaurant</h1>
          <p>A culinary journey of exquisite vegetarian flavors. Experience our authentic Multi-Cuisine offerings.</p>
        </motion.div>
      </header>

      <section className="content-section">
        <div className="container">
          


          <motion.div 
            className="features-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="feature-card" variants={fadeUp}>
              <h3>Highlights</h3>
              <ul>
                <li>Dine-in, Takeaway & Delivery</li>
                <li>Pure Vegetarian</li>
                <li>A/C Service Hall</li>
                <li>North & South Indian Delicacies</li>
              </ul>
            </motion.div>
            <motion.div className="feature-card" variants={fadeUp}>
              <h3>Popular Items</h3>
              <div className="tags">
                <span className="tag">Masala Dosa</span>
                <span className="tag">Paneer Tikka</span>
                <span className="tag">Idli</span>
                <span className="tag">Mangalore Buns</span>
                <span className="tag">Carrot Halwa</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="order-online-banner"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="order-content">
              <h2>Craving our flavors at home?</h2>
              <p>Order online and enjoy the authentic taste of IDC Grand delivered straight to your doorstep.</p>
              <div className="order-buttons">
                <a href="https://www.swiggy.com/city/bangalore/i-d-c-grand-bellandur-sarjapur-sompura-gate-rest1031407" target="_blank" rel="noreferrer" className="order-btn swiggy-btn">
                  Order on Swiggy
                </a>
                <a href="https://www.zomato.com/bangalore/idc-grand-sarjapur-road-bangalore" target="_blank" rel="noreferrer" className="order-btn zomato-btn">
                  Order on Zomato
                </a>
                <a href="https://wa.me/918861586335?text=Hi!%20I'd%20like%20to%20enquire%20about%20IDC%20Grand%20Restaurant." target="_blank" rel="noreferrer" className="order-btn whatsapp-btn">
                  💬 WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>

          {/* Trust Badges */}
          <div className="restaurant-trust-row">
            <span className="trust-pill veg-pill"><span className="veg-dot-r">●</span> 100% Pure Veg</span>
            <span className="trust-pill fssai-pill">🛡️ FSSAI Certified</span>
            <span className="trust-pill hours-pill"><OpenStatus /></span>
          </div>

          <div className="menu-container">
            <motion.h2 
              className="menu-main-title section-title"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Our Multi-Cuisine Menu
            </motion.h2>

            <div className="menu-tabs">
              {['South Indian', 'North Indian', 'Chinese'].map((tab) => (
                <button 
                  key={tab}
                  className={`menu-tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div className="menu-content-wrapper">
              <AnimatePresence mode="wait">
                {Object.keys(menuData).map((cuisineKey) => (
                  activeTab === cuisineKey && (
                    <motion.div 
                      key={cuisineKey}
                      className="cuisine-section"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="cuisine-title">{cuisineKey === 'South Indian' ? 'South Indian Delicacies' : cuisineKey === 'North Indian' ? 'North Indian Flavors' : 'Chinese Corner'}</h3>
                      <div className="menu-grid">
                        {menuData[cuisineKey].map((category, idx) => (
                          <div className="menu-category" key={idx}>
                            <h4>{category.category}</h4>
                            <ul className="menu-items">
                              {category.items.map((item, itemIdx) => (
                                <li key={itemIdx}><span>{item.name}</span> <span className="price">{item.price}</span></li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )
                ))}
              </AnimatePresence>
            </div>
          </div>

          <motion.div 
            className="reviews-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">What Our Guests Say</h2>
            <TestimonialCarousel testimonials={restaurantTestimonials} />
          </motion.div>

        </div>
      </section>
    </AnimatedPage>
  );
};

export default RestaurantPage;
