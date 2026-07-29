import { motion } from 'framer-motion';
import './Preloader.css';

const Preloader = () => {
  return (
    <motion.div 
      className="preloader-container"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="preloader-content">
        <motion.div 
          className="preloader-logo-wrapper"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img src="/images/logo.png" alt="IDC Grand Logo" className="preloader-logo" />
        </motion.div>

        <motion.div 
          className="preloader-text-wrapper"
          initial="hidden"
          animate="visible"
        >
          {['I', 'D', 'C', '\u00A0', 'G', 'R', 'A', 'N', 'D'].map((char, index) => (
            <motion.span
              key={index}
              className="preloader-char"
              variants={{
                hidden: { y: '100%', opacity: 0 },
                visible: { 
                  y: 0, 
                  opacity: 1, 
                  transition: { 
                    duration: 0.6, 
                    ease: [0.33, 1, 0.68, 1], 
                    delay: index * 0.08 
                  } 
                }
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
        
        <motion.div 
          className="preloader-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut", delay: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

export default Preloader;
