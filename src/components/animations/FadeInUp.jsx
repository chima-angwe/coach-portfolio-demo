import React from 'react';
import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/animationVariants';

const FadeInUp = ({ children, delay = 0, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeInUp}
      transition={{ ...fadeInUp.animate.transition, delay }}
    >
      {children}
    </motion.div>
  );
};

export default FadeInUp;