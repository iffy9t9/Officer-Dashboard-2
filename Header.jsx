import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Sparkles } from 'lucide-react';

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-6"
    >
      <div className="flex items-center gap-3 mb-1">
        <div className="p-2 bg-blue-500/20 rounded-xl backdrop-blur-sm">
          <BarChart3 className="w-7 h-7 text-blue-600" />
        </div>
        <h1 className="text-3xl font-extrabold text-black tracking-tight">
          Officer Posting Analytics
        </h1>
        <Sparkles className="w-5 h-5 text-amber-500 animate-pulse-soft" />
      </div>
      <p className="text-base font-semibold text-black/70 ml-12">
        Tenure Intelligence Dashboard · Phase-Wise Transition Analysis
      </p>
      <div className="mt-4 h-px bg-black/10 w-full" />
    </motion.header>
  );
};

export default Header;
