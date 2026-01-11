import React from 'react';
import { motion } from 'framer-motion';
import { useCounter } from '../../hooks/useCounter';

const AnimatedCounter = ({ 
  end, 
  duration = 2000, 
  prefix = '', 
  suffix = '',
  decimals = 0 
}) => {
  const { count, ref } = useCounter(end, duration);

  const formatNumber = (num) => {
    return num.toLocaleString('en-NG', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  };

  return (
    <motion.span
      ref={ref}
      className="text-5xl md:text-6xl font-bold"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {prefix}{formatNumber(count)}{suffix}
    </motion.span>
  );
};

export default AnimatedCounter;