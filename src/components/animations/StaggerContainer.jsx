import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer } from '../../utils/animationVariants';

const StaggerContainer = ({ children, className = '' }) => {
  return (
    <motion.div
      className={className}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
    >
      {children}
    </motion.div>
  );
};

export default StaggerContainer;