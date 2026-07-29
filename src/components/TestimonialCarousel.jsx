import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './TestimonialCarousel.css';

const TestimonialCarousel = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000); // Auto-slide every 5 seconds
    
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className="carousel-container">
      <button className="carousel-btn prev-btn" onClick={prevSlide} aria-label="Previous Testimonial">
        <ChevronLeft size={24} />
      </button>

      <div className="carousel-track-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="carousel-slide"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <div className="testimonial-card">
              <div className="testimonial-header">
                <span className="stars">★★★★★</span>
                {testimonials[currentIndex].type && (
                  <span className={`testimonial-type ${testimonials[currentIndex].type.toLowerCase() === 'banquet hall' ? 'banquet-type' : ''}`}>
                    {testimonials[currentIndex].type}
                  </span>
                )}
              </div>
              <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
              <p className="testimonial-author">- {testimonials[currentIndex].author}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button className="carousel-btn next-btn" onClick={nextSlide} aria-label="Next Testimonial">
        <ChevronRight size={24} />
      </button>

      <div className="carousel-indicators">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`indicator-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;
