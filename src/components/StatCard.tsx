import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  icon: string;
  increase: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, increase, color }) => {
  return (
    <motion.div
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl shadow-md overflow-hidden"
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-500">{title}</span>
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
            style={{ backgroundColor: `${color}20`, color: color }}
          >
            {icon}
          </div>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
            <div className="flex items-center mt-1">
              <svg 
                className="w-4 h-4 mr-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
                style={{ color: '#4CAF50' }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              <span className="text-xs font-medium" style={{ color: '#4CAF50' }}>{increase}</span>
              <span className="text-xs text-gray-500 ml-1">depuis le mois dernier</span>
            </div>
          </div>
          
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div 
              className="h-12 w-12 rounded-full"
              style={{ 
                background: `conic-gradient(${color} ${Math.random() * 50 + 40}%, transparent 0)` 
              }}
            ></div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
