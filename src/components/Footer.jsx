import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const [footerHeight, setFooterHeight] = useState(0);
  const footerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <div style={{ height: footerHeight }} className="footer-spacer" />
      <footer ref={footerRef} className="footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-col brand-col">
            <h2 className="footer-logo">IDC Grand</h2>
            <p className="footer-desc">
              Experience the finest vegetarian dining and celebrate your special moments in our premium banquet hall in the heart of Bengaluru.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook" className="social-icon">FB</a>
              <a href="#" aria-label="Instagram" className="social-icon">IG</a>
            </div>
          </div>

          <div className="footer-col links-col">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/restaurant">Restaurant</Link></li>
              <li><Link to="/banquet">Banquet Hall</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h3>Contact Us</h3>
            <ul className="contact-info">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>Ground Floor, Sub Register Office Building Gate, Sarjapur - Marathahalli Rd, Sree Narayana Nagar, Sompura, Bengaluru 562125</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>088615 86335</span>
              </li>
              <li>
                <Clock size={18} className="contact-icon" />
                <span>Mon - Sun: 7:00 AM – 10:30 PM</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} IDC Grand Restaurant & Banquet Hall. All rights reserved.</p>
          <p style={{ marginTop: '8px', fontSize: '0.8rem' }}>Crafted by Prajwal | Phone: <a href="tel:7411767592" style={{ color: 'inherit', textDecoration: 'none' }}>7411767592</a></p>
        </div>
      </div>
      </footer>
    </>
  );
};

export default Footer;
