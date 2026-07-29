import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose, type = 'Banquet Event' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    guests: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setFormData({ name: '', phone: '', date: '', guests: '', message: '' });
      }, 2000);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div 
          className="modal-container"
          initial={{ y: 50, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
          
          <div className="modal-header">
            <h2>{type === 'Banquet Event' ? 'Book Your Event' : 'Reserve a Table'}</h2>
            <p>Fill out the form below and we will get back to you to confirm your booking.</p>
          </div>

          {submitted ? (
            <div className="success-message">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="success-icon"
              >
                ✓
              </motion.div>
              <h3>Request Sent Successfully!</h3>
              <p>We will contact you shortly to confirm details.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" name="date" required value={formData.date} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label>Number of Guests</label>
                <input type="number" name="guests" min="1" required value={formData.guests} onChange={handleChange} placeholder="E.g., 50" />
              </div>
              <div className="form-group">
                <label>Special Requirements (Optional)</label>
                <textarea name="message" rows="3" value={formData.message} onChange={handleChange} placeholder="Any specific arrangements..."></textarea>
              </div>
              <button type="submit" className="submit-btn primary-btn">
                Send Request
              </button>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BookingModal;
