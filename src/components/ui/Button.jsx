import React from 'react';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  icon = false,
  onClick,
  href,
  className = '',
  ...props 
}) => {
  
  const baseStyles = "font-semibold rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-accent hover:bg-accent/90 text-dark shadow-lg hover:shadow-xl",
    secondary: "bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-dark",
    ghost: "bg-transparent text-primary hover:bg-primary/10"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const ButtonContent = () => (
    <>
      {children}
      {icon && <ArrowForwardIcon className="w-5 h-5" />}
    </>
  );

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        {...props}
      >
        <ButtonContent />
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      <ButtonContent />
    </motion.button>
  );
};

export default Button;