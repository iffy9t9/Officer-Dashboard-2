import React from 'react';
import { motion } from 'framer-motion';

const ChartContainer = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={`chart-container ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default ChartContainer;
