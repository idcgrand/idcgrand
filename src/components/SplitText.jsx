import { motion } from 'framer-motion';

const SplitText = ({ text, delay = 0, className = "", elementType = "div" }) => {
  const words = text.split(" ");
  const MotionComponent = motion[elementType];

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <MotionComponent
      className={className}
      style={{ overflow: "hidden", display: "flex", flexWrap: "wrap", gap: "0.25em", justifyContent: "center" }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          style={{ display: "inline-block" }}
          key={index}
        >
          {word}
        </motion.span>
      ))}
    </MotionComponent>
  );
};

export default SplitText;
