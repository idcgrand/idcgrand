import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/918861586335?text=Hello%20IDC%20Grand,%20I%20have%20an%20inquiry."
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <MessageCircle size={32} />
      <span className="tooltip">Chat with us!</span>
    </motion.a>
  );
};

export default FloatingWhatsApp;
