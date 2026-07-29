import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -10 }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5
};

const curtainVariants = {
  initial: { x: '-100%', skewX: 10 },
  animate: { x: '100%', skewX: 0, transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } },
  exit: { x: ['100%', '0%'], skewX: -10, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }
};

const AnimatedPage = ({ children }) => {
  return (
    <>
      <motion.div
        className="curtain"
        variants={curtainVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'var(--gold-primary)',
          zIndex: 9999,
          pointerEvents: 'none'
        }}
      />
      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        {children}
      </motion.div>
    </>
  );
};

export default AnimatedPage;
