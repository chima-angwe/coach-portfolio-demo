import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '',
  hoverable = true,
  ...props 
}) => {
  
  const baseStyles = "bg-light rounded-xl shadow-md p-6";
  const hoverStyles = hoverable ? "hover:shadow-xl hover:-translate-y-2" : "";
  
  return (
    <motion.div
      className={`${baseStyles} ${hoverStyles} transition-all duration-300 ${className}`}
      whileHover={hoverable ? { y: -8, transition: { duration: 0.3 } } : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;