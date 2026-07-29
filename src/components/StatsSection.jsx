import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './StatsSection.css';

const stats = [
  { value: 500, suffix: '+', label: 'Events Hosted' },
  { value: 1000, suffix: '+', label: 'Happy Guests' },
  { value: 533, suffix: '+', label: 'Google Reviews' },
  { value: 4.4, suffix: '★', label: 'Avg. Rating', isDecimal: true },
];

const useCountUp = (target, isDecimal, duration = 1800) => {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  const start = () => {
    if (started.current) return;
    started.current = true;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, duration / steps);
  };

  return { count, start };
};

const StatItem = ({ value, suffix, label, isDecimal }) => {
  const { count, start } = useCountUp(value, isDecimal);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) start(); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      className="stat-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="stat-number">
        {isDecimal ? count.toFixed(1) : count}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
};

const StatsSection = () => (
  <section className="stats-section">
    <div className="stats-container">
      {stats.map((s, i) => (
        <StatItem key={i} {...s} />
      ))}
    </div>
  </section>
);

export default StatsSection;
